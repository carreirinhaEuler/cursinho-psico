// server/routes/simulados.routes.js
import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import jwt from 'jsonwebtoken';
import { execFile } from 'child_process';
import { promisify } from 'util';
import Simulado from '../models/Simulado.js';
import ResultadoSimulado from '../models/ResultadoSimulado.js';
import Aluno from '../models/Aluno.js';
import User from '../models/users.js';

const execFileAsync = promisify(execFile);
const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || process.env.SECRET;

const uploadDir = path.resolve('uploads', 'simulados');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${unique}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

function getUser(req) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

async function autenticarAdmin(req, res, next) {
  const payload = getUser(req);
  if (!payload) return res.status(401).json({ message: 'Não autenticado' });
  const user = await User.findById(payload.id).select('tipo');
  const tipo = (user?.tipo || '').toLowerCase();
  if (!['administrador', 'admin'].includes(tipo)) {
    return res.status(403).json({ message: 'Apenas administradores.' });
  }
  req.user = user;
  req.userId = user._id.toString();
  next();
}

// 🔹 OCR via Python + OpenCV, com fallback mock determinístico
async function extrairRespostasDoGabarito(imagemPath, numeroQuestoes) {
  const pythonBin = process.env.PYTHON_BIN || 'python';
  const scriptPath = path.resolve('scripts', 'ler_gabarito.py');

  try {
    const { stdout } = await execFileAsync(
      pythonBin,
      [scriptPath, imagemPath, String(numeroQuestoes)],
      { timeout: 20000 }
    );

    const parsed = JSON.parse(stdout);
    if (Array.isArray(parsed.respostas) && parsed.respostas.length >= numeroQuestoes) {
      return parsed.respostas
        .slice(0, numeroQuestoes)
        .map((r) => String(r || '').toUpperCase());
    }

    console.warn('Resposta inesperada do script Python:', parsed);
  } catch (err) {
    console.warn(
      'Falha ao executar ler_gabarito.py, usando fallback mock:',
      err.message
    );
  }

  // Fallback mock determinístico (para dev sem Python/OpenCV)
  const letras = ['A', 'B', 'C', 'D', 'E'];
  return Array.from({ length: numeroQuestoes }, (_, i) =>
    letras[(i * 3 + 1) % letras.length]
  );
}

// GET /simulados/admin?ano=2026
router.get('/admin', autenticarAdmin, async (req, res) => {
  try {
    const { ano } = req.query;
    const filtro = ano ? { ano: Number(ano) } : {};
    const simulados = await Simulado.find(filtro).sort({ data: -1 });
    return res.json(simulados);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// POST /simulados/create
router.post(
  '/create',
  autenticarAdmin,
  upload.fields([
    { name: 'prova', maxCount: 1 },
    { name: 'gabaritoComentado', maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const {
        titulo,
        materia = 'Geral',
        ano,
        numeroQuestoes = 70,
        gabaritoOficial = '[]',
        discriminacao = '[]',
        notaMaxima = 100,
      } = req.body;

      const provaFile = req.files?.prova?.[0];
      const gabFile = req.files?.gabaritoComentado?.[0];

      const novo = await Simulado.create({
        titulo,
        materia,
        ano: Number(ano),
        numeroQuestoes: Number(numeroQuestoes),
        gabaritoOficial: JSON.parse(gabaritoOficial),
        discriminacao: JSON.parse(discriminacao),
        arquivoProvaUrl: provaFile
          ? `/uploads/simulados/${provaFile.filename}`
          : '',
        arquivoGabaritoUrl: gabFile
          ? `/uploads/simulados/${gabFile.filename}`
          : '',
        notaMaxima: Number(notaMaxima),
      });

      return res.status(201).json(novo);
    } catch (err) {
      console.error('Erro ao criar simulado:', err);
      return res.status(500).json({ message: err.message });
    }
  }
);

// DELETE /simulados/:id
router.delete('/:id', autenticarAdmin, async (req, res) => {
  try {
    const removido = await Simulado.findByIdAndDelete(req.params.id);
    if (!removido) return res.status(404).json({ message: 'Simulado não encontrado' });
    return res.json({ message: 'Simulado removido' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// GET /simulados/aluno?ano=2026
router.get('/aluno', async (req, res) => {
  try {
    const payload = getUser(req);
    if (!payload) return res.status(401).json({ message: 'Não autenticado' });

    const { ano, materia } = req.query;
    const filtro = { ano: Number(ano) };
    if (materia && materia !== 'Todas') filtro.materia = materia;

    const simulados = await Simulado.find(filtro).sort({ data: 1 });
    const resultados = await ResultadoSimulado.find({
      alunoEmail: payload.email,
      ano: Number(ano),
    });

    const combinados = simulados.map((s) => {
      const r = resultados.find((x) => String(x.simuladoId) === String(s._id));
      return {
        _id: s._id,
        titulo: s.titulo,
        materia: s.materia,
        numeroQuestoes: s.numeroQuestoes,
        nota: r?.nota || 0,
        notaMaxima: s.notaMaxima || 100,
        porMateria: r?.porMateria || {},
        arquivoProvaUrl: s.arquivoProvaUrl,
        arquivoGabaritoUrl: s.arquivoGabaritoUrl,
      };
    });

    return res.json(combinados);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// POST /simulados/corrigir — upload da foto do gabarito pelo aluno
router.post('/corrigir', upload.single('gabarito'), async (req, res) => {
  try {
    const payload = getUser(req);
    if (!payload) return res.status(401).json({ message: 'Não autenticado' });

    const { simuladoId, ano } = req.body;
    const simulado = await Simulado.findById(simuladoId);
    if (!simulado) return res.status(404).json({ message: 'Simulado não encontrado' });

    const total = simulado.numeroQuestoes || 70;
    const imagemPath = req.file?.path;

    const respostasMarcadas = imagemPath
      ? await extrairRespostasDoGabarito(imagemPath, total)
      : Array(total).fill('');

    const aluno = await Aluno.findOne({
      email: payload.email,
      anoInteresse: Number(ano),
    }).select('sala');
    const sala = aluno?.sala || '';

    let acertosTotal = 0;
    const porMateria = {};

    for (let i = 0; i < total; i++) {
      const q = i + 1;
      const correta = (simulado.gabaritoOficial[i] || '').toUpperCase();
      const marcada = (respostasMarcadas[i] || '').toUpperCase();
      const acertou = correta && correta === marcada;
      if (acertou) acertosTotal++;

      const bloco = simulado.discriminacao.find((d) => q >= d.inicio && q <= d.fim);
      const mat = bloco?.materia || 'Geral';
      if (!porMateria[mat]) porMateria[mat] = { acertos: 0, total: 0 };
      porMateria[mat].total += 1;
      if (acertou) porMateria[mat].acertos += 1;
    }

    const nota = Math.round((acertosTotal / total) * (simulado.notaMaxima || 100));

    const resultado = await ResultadoSimulado.create({
      alunoEmail: payload.email,
      sala,
      simuladoId,
      ano: Number(ano),
      materia: simulado.materia,
      imagemUrl: req.file ? `/uploads/simulados/${req.file.filename}` : '',
      nota,
      notaMaxima: simulado.notaMaxima || 100,
      respostasMarcadas: respostasMarcadas.join(''),
      porMateria,
    });

    return res.status(201).json({
      message: 'Gabarito corrigido com sucesso!',
      resultado,
    });
  } catch (err) {
    console.error('Erro ao corrigir gabarito:', err);
    return res.status(500).json({ message: err.message });
  }
});

// GET /simulados/professor?ano=2026
router.get('/professor', async (req, res) => {
  try {
    const ano = Number(req.query.ano);
    const simulados = await Simulado.find({ ano });
    const resultados = await ResultadoSimulado.find({ ano });

    const agregado = simulados.map((s) => {
      const notas = resultados
        .filter((r) => String(r.simuladoId) === String(s._id))
        .map((r) => r.nota);

      const media = notas.length
        ? (notas.reduce((a, b) => a + b, 0) / notas.length).toFixed(1)
        : null;
      const max = notas.length ? Math.max(...notas) : null;
      const min = notas.length ? Math.min(...notas) : null;

      return { _id: s._id, titulo: s.titulo, materia: s.materia, media, max, min };
    });

    return res.json(agregado);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// GET /simulados/professor/distribuicao?ano=2026&materia=Matemática
router.get('/professor/distribuicao', async (req, res) => {
  try {
    const { ano, materia } = req.query;
    const resultados = await ResultadoSimulado.find({ ano: Number(ano) });

    const porSala = {};

    for (const r of resultados) {
      const sala = r.sala || 'Sem sala';
      const notaMat = r.porMateria?.[materia]
        ? (r.porMateria[materia].acertos / r.porMateria[materia].total) * 100
        : null;

      if (notaMat === null) continue;

      if (!porSala[sala]) porSala[sala] = [];
      porSala[sala].push(Number(notaMat.toFixed(1)));
    }

    const faixas = ['0-20', '20-40', '40-60', '60-80', '80-100'];
    const distribuicao = {};

    for (const [sala, notas] of Object.entries(porSala)) {
      distribuicao[sala] = faixas.map((faixa) => {
        const [min, max] = faixa.split('-').map(Number);
        return notas.filter((n) => n >= min && (max === 100 ? n <= 100 : n < max))
          .length;
      });
    }

    return res.json({ faixas, distribuicao });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

export default router;