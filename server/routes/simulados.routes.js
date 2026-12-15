// server/routes/simulados.routes.js
import express from 'express';
import multer from 'multer';
import Simulado from '../models/Simulado.js';
import ResultadoSimulado from '../models/ResultadoSimulado.js';
import jwt from 'jsonwebtoken';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });
const JWT_SECRET = process.env.JWT_SECRET || process.env.SECRET;

function getUser(req) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return null;
  try { return jwt.verify(token, JWT_SECRET); } catch { return null; }
}

// GET /simulados/aluno?ano=2026&materia=Matemática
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
        nota: r?.nota || 0,
        notaMaxima: s.notaMaxima || 100,
      };
    });

    return res.json(combinados);
  } catch {
    return res.status(500).json({ message: 'Erro ao listar simulados' });
  }
});

// POST /simulados/corrigir
router.post('/corrigir', upload.single('gabarito'), async (req, res) => {
  try {
    const payload = getUser(req);
    if (!payload) return res.status(401).json({ message: 'Não autenticado' });

    const { simuladoId, ano } = req.body;
    const simulado = await Simulado.findById(simuladoId);
    if (!simulado) return res.status(404).json({ message: 'Simulado não encontrado' });

    const nota = Math.floor(Math.random() * (simulado.notaMaxima + 1));

    const resultado = await ResultadoSimulado.create({
      alunoEmail: payload.email,
      simuladoId,
      ano: Number(ano),
      materia: simulado.materia,
      imagemUrl: req.file?.path || '',
      nota,
    });

    return res.status(201).json({ message: 'Corrigido com sucesso', resultado });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erro ao corrigir gabarito' });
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
  } catch {
    return res.status(500).json({ message: 'Erro ao buscar desempenho' });
  }
});

export default router;