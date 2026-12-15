// server/routes/ges.routes.js
import express from 'express';
import GE from '../models/GE.js';
import User from '../models/users.js';
import jwt from 'jsonwebtoken';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || process.env.SECRET;

function getUser(req) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return null;
  try { return jwt.verify(token, JWT_SECRET); } catch { return null; }
}

// GET /ges/list?ano=2026
router.get('/list', async (req, res) => {
  try {
    const ano = Number(req.query.ano);
    const filtro = ano ? { ano } : {};
    const ges = await GE.find(filtro).sort({ createdAt: -1 });
    return res.json(ges);
  } catch {
    return res.status(500).json({ message: 'Erro ao listar GEs' });
  }
});

// POST /ges/create (admin)
router.post('/create', async (req, res) => {
  try {
    const { titulo, link, materia, ano } = req.body;
    const ge = await GE.create({ titulo, link, materia, ano: Number(ano) });
    return res.status(201).json(ge);
  } catch {
    return res.status(500).json({ message: 'Erro ao criar GE' });
  }
});

// GET /ges/professor?ano=2026
router.get('/professor', async (req, res) => {
  try {
    const payload = getUser(req);
    if (!payload) return res.status(401).json({ message: 'Não autenticado' });

    const prof = await User.findById(payload.id).select('gesIds');
    const ids = prof?.gesIds || [];
    const ano = Number(req.query.ano);
    const filtro = { _id: { $in: ids } };
    if (ano) filtro.ano = ano;

    const ges = await GE.find(filtro);
    return res.json(ges);
  } catch {
    return res.status(500).json({ message: 'Erro ao listar GEs do professor' });
  }
});

// PUT /ges/professor
router.put('/professor', async (req, res) => {
  try {
    const payload = getUser(req);
    if (!payload) return res.status(401).json({ message: 'Não autenticado' });

    await User.findByIdAndUpdate(payload.id, { gesIds: req.body.gesIds || [] });
    return res.json({ message: 'GEs atualizados' });
  } catch {
    return res.status(500).json({ message: 'Erro ao salvar GEs' });
  }
});

export default router;