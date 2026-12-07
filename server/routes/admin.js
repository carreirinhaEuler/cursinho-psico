// server/routes/admin.js
import express from 'express';
import User from '../models/users.js';
import { apenasAdmin } from '../middlewares/auth.js';

const router = express.Router();

// ─────────────────────────────────────────────────────────────
// ALUNOS
// ─────────────────────────────────────────────────────────────

// GET /admin/alunos — lista todos os alunos (com pontuação e status)
router.get('/alunos', apenasAdmin, async (req, res) => {
  try {
    const alunos = await User.find({ tipo: 'aluno' })
      .select('-senha')
      .sort({ pontuacao: -1, createdAt: 1 })
      .lean();
    return res.json({ alunos });
  } catch (err) {
    console.error('Erro ao listar alunos:', err);
    return res.status(500).json({ message: 'Erro ao listar alunos.' });
  }
});

// GET /admin/alunos/pendentes — lista só alunos com statusListaEspera = 'pendente'
// (espelha o que a tela de aprovação precisa)
router.get('/alunos/pendentes', apenasAdmin, async (req, res) => {
  try {
    const alunos = await User.find({
      tipo: 'aluno',
      statusListaEspera: 'pendente',
    })
      .select('-senha')
      .sort({ createdAt: 1 })
      .lean();
    return res.json({ alunos });
  } catch (err) {
    console.error('Erro ao listar alunos pendentes:', err);
    return res.status(500).json({ message: 'Erro ao listar alunos pendentes.' });
  }
});

// PATCH /admin/alunos/:id/status — aprovar / matricular / rejeitar aluno
router.patch('/alunos/:id/status', apenasAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['pendente', 'aprovado', 'matriculado', 'rejeitado'].includes(status)) {
      return res.status(400).json({ message: 'Status inválido.' });
    }
    const aluno = await User.findOneAndUpdate(
      { _id: req.params.id, tipo: 'aluno' },
      { statusListaEspera: status },
      { new: true }
    ).select('-senha');
    if (!aluno) return res.status(404).json({ message: 'Aluno não encontrado.' });
    return res.json({ message: 'Status atualizado.', aluno });
  } catch (err) {
    console.error('Erro ao atualizar status do aluno:', err);
    return res.status(500).json({ message: 'Erro ao atualizar status.' });
  }
});

// ─────────────────────────────────────────────────────────────
// PROFESSORES
// ─────────────────────────────────────────────────────────────

// GET /admin/professores — lista todos os professores (com status)
router.get('/professores', apenasAdmin, async (req, res) => {
  try {
    const professores = await User.find({ tipo: 'professor' })
      .select('-senha')
      .sort({ statusProfessor: 1, createdAt: -1 }) // pendentes primeiro
      .lean();
    return res.json({ professores });
  } catch (err) {
    console.error('Erro ao listar professores:', err);
    return res.status(500).json({ message: 'Erro ao listar professores.' });
  }
});

// PATCH /admin/professores/:id/aprovar — aprovar / rejeitar professor
router.patch('/professores/:id/aprovar', apenasAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['pendente', 'aprovado', 'rejeitado'].includes(status)) {
      return res.status(400).json({ message: 'Status inválido.' });
    }
    const professor = await User.findOneAndUpdate(
      { _id: req.params.id, tipo: 'professor' },
      { statusProfessor: status },
      { new: true }
    ).select('-senha');
    if (!professor) return res.status(404).json({ message: 'Professor não encontrado.' });
    return res.json({ message: 'Status atualizado.', professor });
  } catch (err) {
    console.error('Erro ao atualizar status do professor:', err);
    return res.status(500).json({ message: 'Erro ao atualizar status.' });
  }
});

export default router;