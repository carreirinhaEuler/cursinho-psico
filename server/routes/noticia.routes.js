// server/routes/noticia.routes.js
import { Router } from 'express';
import jwt from 'jsonwebtoken';
import {
  createnoticiaPost,
  listnoticiaPosts,
  listnoticiaPostById,
  updatenoticiaPost,
  deletenoticiaPost,
} from '../controllers/noticiaPost.controller.js';
import User from '../models/users.js';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || process.env.SECRET;

async function autenticarAdminNoticia(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Token não enviado.' });

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.id).select('-senha');
    if (!user) return res.status(401).json({ message: 'Usuário não encontrado.' });

    const tipo = (user.tipo || '').toLowerCase();
    if (!['administrador', 'admin'].includes(tipo)) {
      return res.status(403).json({ message: 'Apenas administradores podem gerenciar notícias.' });
    }

    req.user = user;
    req.userId = user._id.toString();
    next();
  } catch {
    return res.status(401).json({ message: 'Token inválido ou expirado.' });
  }
}

router.post('/post', autenticarAdminNoticia, createnoticiaPost);
router.get('/list', listnoticiaPosts);
router.get('/list/:idnoticiaPost', listnoticiaPostById);
router.patch('/update/:idnoticiaPost', autenticarAdminNoticia, updatenoticiaPost);
router.delete('/delete/:idnoticiaPost', autenticarAdminNoticia, deletenoticiaPost);

export default router;