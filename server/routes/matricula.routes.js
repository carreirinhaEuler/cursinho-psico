// server/routes/matricula.routes.js
import express from 'express';
import Aluno from '../models/Aluno.js';
import MatriculaConfig from '../models/MatriculaConfig.js';
import User from '../models/users.js';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || process.env.SECRET;

function getUserFromToken(req) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return null;
  try { return jwt.verify(token, JWT_SECRET); } catch { return null; }
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

async function enviarEmailConfirmacao(aluno, tipo) {
  const assunto = tipo === 'inscricao'
    ? `Inscrição confirmada — Cursinho ${aluno.anoInteresse}`
    : `Você está na lista de espera — Cursinho ${aluno.anoInteresse}`;
  const texto = tipo === 'inscricao'
    ? `Olá ${aluno.nome}, sua inscrição para ${aluno.anoInteresse} foi recebida e pontuada!`
    : `Olá ${aluno.nome}, as inscrições encerraram. Você entrou na lista de espera para ${aluno.anoInteresse}.`;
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

router.get('/config/:ano', async (req, res) => {
  try {
    const config = await MatriculaConfig.findOne({ ano: Number(req.params.ano) });
    return res.json(config || { ano: Number(req.params.ano), inscricoesAbertas: false });
  } catch {
    return res.status(500).json({ message: 'Erro ao buscar configuração' });
  }
});

router.put('/config/:ano', async (req, res) => {
  try {
    const ano = Number(req.params.ano);
    const { inscricoesAbertas, dataAbertura, dataEncerramento, modoPosEncerramento } = req.body;
    const config = await MatriculaConfig.findOneAndUpdate(
      { ano },
      {
        inscricoesAbertas,
        dataAbertura: dataAbertura || new Date(),
        dataEncerramento,
        modoPosEncerramento: modoPosEncerramento || 'lista_espera',
      },
      { upsert: true, new: true }
    );
    return res.json(config);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erro ao salvar configuração' });
  }
});

router.post('/inscricao', async (req, res) => {
  try {
    const { nome, email, telefone, anoInteresse, respostas } = req.body;
    const config = await MatriculaConfig.findOne({ ano: anoInteresse });
    const agora = new Date();
    const dentroDoPrazo = config && config.inscricoesAbertas &&
      agora >= new Date(config.dataAbertura || 0) &&
      agora <= new Date(config.dataEncerramento);

    const pontuacao = Array.isArray(respostas)
      ? respostas.reduce((acc, r) => acc + (Number(r) || 0), 0)
      : 0;

    const totalNoAno = await Aluno.countDocuments({ anoInteresse });

    const novo = await Aluno.create({
      nome, email, telefone, anoInteresse,
      pontuacao: dentroDoPrazo ? pontuacao : 0,
      ordemEnvio: totalNoAno + 1,
      status: dentroDoPrazo ? 'inscrito' : 'em_espera',
      respostas: respostas || [],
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

router.get('/alunos/:ano', async (req, res) => {
  try {
    const ano = Number(req.params.ano);
    const { status } = req.query;
    const filtro = { anoInteresse: ano };
    if (status) filtro.status = status;
    const alunos = await Aluno.find(filtro).sort({ pontuacao: -1, ordemEnvio: 1 });
    return res.json(alunos);
  } catch {
    return res.status(500).json({ message: 'Erro ao listar alunos' });
  }
});

router.post('/chamar/:id', async (req, res) => {
  try {
    const aluno = await Aluno.findByIdAndUpdate(
      req.params.id, { status: 'chamado' }, { new: true }
    );
    if (!aluno) return res.status(404).json({ message: 'Aluno não encontrado' });
    console.log(`[WhatsApp] Chamando ${aluno.nome} (${aluno.telefone})`);
    return res.json({ message: 'Aluno chamado para matrícula', aluno });
  } catch {
    return res.status(500).json({ message: 'Erro ao chamar aluno' });
  }
});

router.put('/confirmar/:id', async (req, res) => {
  try {
    const aluno = await Aluno.findByIdAndUpdate(
      req.params.id,
      { status: 'matriculado', comprovanteUrl: req.body.comprovanteUrl || '' },
      { new: true }
    );
    return res.json({ message: 'Matrícula confirmada', aluno });
  } catch {
    return res.status(500).json({ message: 'Erro ao confirmar matrícula' });
  }
});

router.get('/meu-ano', async (req, res) => {
  try {
    const payload = getUserFromToken(req);
    if (!payload) return res.status(401).json({ message: 'Não autenticado' });

    const user = await User.findById(payload.id).select('anoInteresse tipo');
    return res.json({
      anoInteresse: user?.anoInteresse || new Date().getFullYear(),
      tipo: user?.tipo,
    });
  } catch {
    return res.status(500).json({ message: 'Erro ao buscar ano' });
  }
});

router.get('/perfil/:ano', async (req, res) => {
  try {
    const payload = getUserFromToken(req);
    if (!payload) return res.status(401).json({ message: 'Não autenticado' });

    const user = await User.findById(payload.id).select('-senha').lean();
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

    const config = await MatriculaConfig.findOne({ ano: Number(req.params.ano) });
    const editavel = !!(
      config && config.inscricoesAbertas &&
      new Date() >= new Date(config.dataAbertura || 0) &&
      new Date() <= new Date(config.dataEncerramento)
    );

    return res.json({
      aluno: {
        nome: `${user.nome} ${user.sobrenome || ''}`.trim(),
        email: user.email,
        anoInteresse: user.anoInteresse || Number(req.params.ano),
      },
      respostas: user.respostasQuestionario || {},
      editavel,
    });
  } catch {
    return res.status(500).json({ message: 'Erro ao buscar perfil' });
  }
});

router.put('/perfil/:ano', async (req, res) => {
  try {
    const payload = getUserFromToken(req);
    if (!payload) return res.status(401).json({ message: 'Não autenticado' });

    const config = await MatriculaConfig.findOne({ ano: Number(req.params.ano) });
    if (!config || !config.inscricoesAbertas ||
        new Date() > new Date(config.dataEncerramento)) {
      return res.status(403).json({ message: 'Período de edição encerrado' });
    }

    await User.findByIdAndUpdate(payload.id, {
      respostasQuestionario: req.body.respostas || {},
    });

    return res.json({ message: 'Respostas atualizadas' });
  } catch {
    return res.status(500).json({ message: 'Erro ao salvar respostas' });
  }
});

// PUT /matricula/aluno/:id/sala
router.put('/aluno/:id/sala', async (req, res) => {
  try {
    const { sala } = req.body;
    const aluno = await Aluno.findByIdAndUpdate(
      req.params.id,
      { sala: sala || '' },
      { new: true }
    );
    if (!aluno) return res.status(404).json({ message: 'Aluno não encontrado' });
    return res.json({ message: 'Sala atualizada', aluno });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

export default router;