// server/routes/matricula.routes.js
import express from 'express';
import Aluno from '../models/Aluno.js';
import MatriculaConfig from '../models/MatriculaConfig.js';
import nodemailer from 'nodemailer';

const router = express.Router();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function enviarEmailConfirmacao(aluno, tipo) {
  const assunto =
    tipo === 'inscricao'
      ? `Inscrição confirmada — Cursinho ${aluno.anoInteresse}`
      : `Você está na lista de espera — Cursinho ${aluno.anoInteresse}`;

  const texto =
    tipo === 'inscricao'
      ? `Olá ${aluno.nome}, sua inscrição para ${aluno.anoInteresse} foi recebida e pontuada!`
      : `Olá ${aluno.nome}, as inscrições encerraram. Você entrou na lista de espera por ordem de envio para ${aluno.anoInteresse}.`;

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'Cursinho da Psico <no-reply@cursinho.com>',
      to: aluno.email,
      subject: assunto,
      text: texto,
    });
  } catch (err) {
    console.error('Erro ao enviar e-mail:', err.message);
  }
}

// GET /matricula/config/:ano
router.get('/config/:ano', async (req, res) => {
  try {
    const config = await MatriculaConfig.findOne({ ano: Number(req.params.ano) });
    return res.json(config || { ano: Number(req.params.ano), inscricoesAbertas: false });
  } catch (err) {
    return res.status(500).json({ message: 'Erro ao buscar configuração' });
  }
});

// PUT /matricula/config/:ano
router.put('/config/:ano', async (req, res) => {
  try {
    const ano = Number(req.params.ano);
    const { inscricoesAbertas, dataEncerramento, modoPosEncerramento } = req.body;
    const config = await MatriculaConfig.findOneAndUpdate(
      { ano },
      { inscricoesAbertas, dataEncerramento, modoPosEncerramento },
      { upsert: true, new: true }
    );
    return res.json(config);
  } catch (err) {
    return res.status(500).json({ message: 'Erro ao salvar configuração' });
  }
});

// POST /matricula/inscricao
router.post('/inscricao', async (req, res) => {
  try {
    const { nome, email, telefone, anoInteresse, respostas } = req.body;
    const config = await MatriculaConfig.findOne({ ano: anoInteresse });

    const agora = new Date();
    const dentroDoPrazo =
      config &&
      config.inscricoesAbertas &&
      agora <= new Date(config.dataEncerramento);

    const pontuacao = Array.isArray(respostas)
      ? respostas.reduce((acc, r) => acc + (Number(r) || 0), 0)
      : 0;

    const totalNoAno = await Aluno.countDocuments({ anoInteresse });

    const novo = await Aluno.create({
      nome,
      email,
      telefone,
      anoInteresse,
      pontuacao: dentroDoPrazo ? pontuacao : 0,
      ordemEnvio: totalNoAno + 1,
      status: dentroDoPrazo ? 'inscrito' : 'em_espera',
    });

    await enviarEmailConfirmacao(novo, dentroDoPrazo ? 'inscricao' : 'espera');

    return res.status(201).json({
      message: dentroDoPrazo
        ? 'Inscrição realizada e pontuada!'
        : 'Inscrições encerradas: você entrou na lista de espera.',
      aluno: novo,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erro ao realizar inscrição' });
  }
});

// GET /matricula/alunos/:ano
router.get('/alunos/:ano', async (req, res) => {
  try {
    const ano = Number(req.params.ano);
    const { status } = req.query;
    const filtro = { anoInteresse: ano };
    if (status) filtro.status = status;
    const alunos = await Aluno.find(filtro).sort({ pontuacao: -1, ordemEnvio: 1 });
    return res.json(alunos);
  } catch (err) {
    return res.status(500).json({ message: 'Erro ao listar alunos' });
  }
});

// POST /matricula/chamar/:id
router.post('/chamar/:id', async (req, res) => {
  try {
    const aluno = await Aluno.findByIdAndUpdate(
      req.params.id,
      { status: 'chamado' },
      { new: true }
    );
    if (!aluno) return res.status(404).json({ message: 'Aluno não encontrado' });

    console.log(`[WhatsApp] Chamando ${aluno.nome} (${aluno.telefone}) para matrícula.`);

    return res.json({ message: 'Aluno chamado para matrícula', aluno });
  } catch (err) {
    return res.status(500).json({ message: 'Erro ao chamar aluno' });
  }
});

// PUT /matricula/confirmar/:id
router.put('/confirmar/:id', async (req, res) => {
  try {
    const aluno = await Aluno.findByIdAndUpdate(
      req.params.id,
      { status: 'matriculado', comprovanteUrl: req.body.comprovanteUrl || '' },
      { new: true }
    );
    return res.json({ message: 'Matrícula confirmada', aluno });
  } catch (err) {
    return res.status(500).json({ message: 'Erro ao confirmar matrícula' });
  }
});

export default router;