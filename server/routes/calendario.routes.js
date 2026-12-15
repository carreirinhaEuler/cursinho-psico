// server/routes/calendario.routes.js
import express from 'express';
import Evento from '../models/Evento.js';

const router = express.Router();

// GET /calendario — lista todos os eventos (público)
router.get('/', async (_req, res) => {
  try {
    const eventos = await Evento.find().sort({ dataInicio: 1 });
    return res.json(eventos);
  } catch (err) {
    console.error('Erro ao listar eventos:', err);
    return res.status(500).json({ message: 'Erro ao buscar eventos' });
  }
});

// POST /calendario — cria evento (admin)
router.post('/', async (req, res) => {
  try {
    const { titulo, tipo, dataInicio, dataFim, descricao } = req.body;

    if (!titulo || !tipo || !dataInicio) {
      return res.status(400).json({ message: 'Título, tipo e data de início são obrigatórios' });
    }

    const novo = await Evento.create({
      titulo,
      tipo,
      dataInicio,
      dataFim: dataFim || null,
      descricao: descricao || '',
    });

    return res.status(201).json(novo);
  } catch (err) {
    console.error('Erro ao criar evento:', err);
    return res.status(500).json({ message: 'Erro ao criar evento' });
  }
});

// DELETE /calendario/:id — remove evento (admin)
router.delete('/:id', async (req, res) => {
  try {
    const removido = await Evento.findByIdAndDelete(req.params.id);
    if (!removido) {
      return res.status(404).json({ message: 'Evento não encontrado' });
    }
    return res.json({ message: 'Evento removido' });
  } catch (err) {
    console.error('Erro ao remover evento:', err);
    return res.status(500).json({ message: 'Erro ao remover evento' });
  }
});

export default router;