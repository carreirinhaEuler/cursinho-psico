import { Router } from 'express';
import {
  checkToken,
  checkRole,
  signupUser,
  signinUser,
  matriculaUser,
  updateStatusUser,
  listUsers,
  listUsersByTipo,
  listUserById,
  listUserByEmail,
  updateUser,
  updateMe,
  deleteUser,
  deleteAllUsers,
} from '../controllers/user.controller.js';

const router = Router();

// ═══════════════════════════════════════════════════════════
// ROTAS PÚBLICAS (sem autenticação)
// ═══════════════════════════════════════════════════════════

// Matrícula pública (candidato → lista de espera)
router.post('/matricula', matriculaUser);

// Login
router.post('/login', signinUser);

// Cadastro público "legado" — ⚠️ CUIDADO!
// Hoje isso permite qualquer um criar usuário com tipo:'admin'.
// Recomendação: remover OU restringir a tipo:'aluno' no controller.
router.post('/register', signupUser);

// ═══════════════════════════════════════════════════════════
// ROTAS DO PRÓPRIO USUÁRIO (qualquer autenticado)
// ═══════════════════════════════════════════════════════════

// Perfil do usuário logado (frontend usa para restaurar sessão)
router.get('/me', checkToken, (req, res) => res.status(200).json(req.user));

// Editar próprio perfil (nome, telefone, escola, trocar senha...)
router.patch('/me', checkToken, updateMe);
router.put('/me', checkToken, updateMe);

// ═══════════════════════════════════════════════════════════
// ROTAS DE LISTAGEM (admin; professor pode listar colegas)
// ═══════════════════════════════════════════════════════════

// Todos os usuários
router.get('/list', checkToken, checkRole('admin'), listUsers);

// Filtrar por tipo (?tipo=aluno | professor | admin)
router.get(
  '/listByTipo',
  checkToken,
  checkRole('admin', 'professor'),
  listUsersByTipo
);

// Buscar por email (?email=...)
router.get('/listByEmail', checkToken, checkRole('admin'), listUserByEmail);

// Buscar por ID (vem por último entre os "list*" — não conflita)
router.get('/list/:idUser', checkToken, checkRole('admin'), listUserById);

// ═══════════════════════════════════════════════════════════
// ROTAS ADMIN — CADASTRO E MODERAÇÃO
// ═══════════════════════════════════════════════════════════

// Cadastro de usuário por admin (já ativo)
router.post('/signup', checkToken, checkRole('admin'), signupUser);

// Aprovar / rejeitar / inativar candidato
router.patch(
  '/status/:idUser',
  checkToken,
  checkRole('admin'),
  updateStatusUser
);

// Editar qualquer usuário
router.patch(
  '/update/:idUser',
  checkToken,
  checkRole('admin'),
  updateUser
);

// ═══════════════════════════════════════════════════════════
// ROTAS ADMIN — DELEÇÃO
// ═══════════════════════════════════════════════════════════

// ⚠️ deleteAll PRECISA vir ANTES de /delete/:idUser,
// senão "deleteAll" é interpretado como idUser="deleteAll".
router.delete('/deleteAll', checkToken, checkRole('admin'), deleteAllUsers);

// Deletar um usuário específico
router.delete(
  '/delete/:idUser',
  checkToken,
  checkRole('admin'),
  deleteUser
);

export default router;