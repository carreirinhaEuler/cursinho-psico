// server/routes/user.js
import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import User from '../models/users.js';
import { calcularPontuacao } from '../utils/pontuacao.js';
import { enviarEmail } from '../config/mailer.js';

const router = express.Router();

// ─────────────────────────────────────────────────────────────
// CONFIG
// ─────────────────────────────────────────────────────────────
const JWT_SECRET = process.env.JWT_SECRET || process.env.SECRET;
if (!JWT_SECRET) {
  console.error('❌ JWT_SECRET/SECRET ausente no .env — abortando.');
  process.exit(1);
}
if (JWT_SECRET.length < 16) {
  console.warn('⚠️  SECRET curta (< 16 chars). Troque por uma string aleatória longa.');
}

const SALT_ROUNDS = 12;

// ─────────────────────────────────────────────────────────────
// STATUS QUE PERMITEM LOGIN
// ─────────────────────────────────────────────────────────────
const STATUS_LOGIN = ['aprovado', 'matriculado', 'ativo'];

const MENSAGEM_STATUS = {
  pendente:  'Seu cadastro está em análise. Aguarde a aprovação.',
  rejeitado: 'Seu cadastro não foi aprovado. Entre em contato com a coordenação.',
  inativo:   'Sua conta está inativa.',
};

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function respostaErro(res, status, message) {
  return res.status(status).json({ message });
}

function statusDe(usuario) {
  if (!usuario) return null;
  if (usuario.tipo === 'aluno') return usuario.statusListaEspera || usuario.status;
  if (usuario.tipo === 'professor') return usuario.statusProfessor || usuario.status;
  if (usuario.tipo === 'administrador') return 'aprovado';
  return null;
}

function gerarToken(usuario) {
  return jwt.sign(
    {
      id: usuario._id,
      nome: usuario.nome,
      email: usuario.email,
      tipo: usuario.tipo,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// ─────────────────────────────────────────────────────────────
// MIDDLEWARE: autenticar
// ─────────────────────────────────────────────────────────────
async function autenticar(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return respostaErro(res, 401, 'Token não enviado.');

  let payload;
  try {
    payload = jwt.verify(token, JWT_SECRET);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return respostaErro(res, 401, 'Sessão expirada. Faça login novamente.');
    }
    return respostaErro(res, 401, 'Token inválido ou expirado.');
  }

  const usuario = await User.findById(payload.id).select('-senha');
  if (!usuario) {
    return respostaErro(res, 401, 'Usuário não encontrado.');
  }

  if (usuario.tipo !== 'administrador' && !STATUS_LOGIN.includes(statusDe(usuario))) {
    return respostaErro(
      res,
      403,
      MENSAGEM_STATUS[statusDe(usuario)] || 'Seu acesso não está liberado.'
    );
  }

  req.user = usuario.toObject ? usuario.toObject() : usuario;
  req.userId = usuario._id.toString();
  next();
}

function ehAdmin(req) {
  return req.user?.tipo === 'administrador';
}

// ─────────────────────────────────────────────────────────────
// LOGIN
// ─────────────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, senha } = req.body || {};

    if (!email || !emailValido(email)) return respostaErro(res, 400, 'Email inválido.');
    if (!senha) return respostaErro(res, 400, 'Informe a senha.');

    const usuario = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (!usuario) return respostaErro(res, 401, 'Email ou senha incorretos.');

    const senhaOk = await bcrypt.compare(String(senha), usuario.senha);
    if (!senhaOk) return respostaErro(res, 401, 'Email ou senha incorretos.');

    const status = statusDe(usuario);
    if (usuario.tipo !== 'administrador' && !STATUS_LOGIN.includes(status)) {
      return respostaErro(
        res,
        403,
        MENSAGEM_STATUS[status] || 'Seu cadastro ainda não foi liberado.'
      );
    }

    const token = gerarToken(usuario);

    return res.json({
      message: 'Login realizado com sucesso.',
      token,
      usuario: {
        id: usuario._id,
        nome: usuario.nome,
        sobrenome: usuario.sobrenome,
        email: usuario.email,
        tipo: usuario.tipo,
        statusListaEspera: usuario.statusListaEspera,
        statusProfessor: usuario.statusProfessor,
        materiaProf: usuario.materiaProf,
        anoInteresse: usuario.anoInteresse,
      },
    });
  } catch (err) {
    console.error('Erro no login:', err);
    return respostaErro(res, 500, 'Erro interno ao fazer login.');
  }
});

// ─────────────────────────────────────────────────────────────
// CADASTRO ALUNO (público)
// ─────────────────────────────────────────────────────────────
router.post('/register/aluno', async (req, res) => {
  try {
    const {
      nome, sobrenome = '', email, senha, senhaConfirmada,
      nomeSocial = '', celular = '', respostasQuestionario = {}, anoInteresse,
    } = req.body || {};

    if (!nome || !String(nome).trim()) return respostaErro(res, 400, 'Nome é obrigatório.');
    if (!email || !emailValido(email)) return respostaErro(res, 400, 'Email inválido.');
    if (!senha || String(senha).length < 6) return respostaErro(res, 400, 'A senha deve ter ao menos 6 caracteres.');
    if (senha !== senhaConfirmada) return respostaErro(res, 400, 'As senhas não coincidem.');

    const existe = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (existe) return respostaErro(res, 409, 'Email já cadastrado.');

    const { total, detalhes } = calcularPontuacao(respostasQuestionario);
    const senhaHash = await bcrypt.hash(String(senha), SALT_ROUNDS);

    const aluno = await User.create({
      nome: String(nome).trim(),
      sobrenome: String(sobrenome || '').trim(),
      email: String(email).toLowerCase().trim(),
      senha: senhaHash,
      tipo: 'aluno',
      nomeSocial: String(nomeSocial || '').trim(),
      celular: String(celular || '').trim(),
      respostasQuestionario,
      pontuacao: total,
      detalhesPontuacao: detalhes,
      statusListaEspera: 'pendente',
      anoInteresse: Number(anoInteresse) || new Date().getFullYear(),
    });

    return res.status(201).json({
      message: 'Cadastro realizado! Você entrou na lista de espera.',
      aluno: { id: aluno._id, nome: aluno.nome, email: aluno.email, pontuacao: aluno.pontuacao },
    });
  } catch (err) {
    console.error('Erro no cadastro de aluno:', err);
    if (err?.code === 11000) return respostaErro(res, 409, 'Email já cadastrado.');
    if (err?.name === 'ValidationError') {
      const primeiro = Object.values(err.errors)[0];
      return respostaErro(res, 400, primeiro?.message || 'Dados inválidos.');
    }
    return respostaErro(res, 500, 'Erro interno ao cadastrar aluno.');
  }
});

// ─────────────────────────────────────────────────────────────
// CADASTRO PROFESSOR (público)
// ─────────────────────────────────────────────────────────────
router.post('/register/professor', async (req, res) => {
  try {
    const { nome, sobrenome = '', email, senha, senhaConfirmada, materiaProf, anoInteresse } = req.body || {};

    if (!nome || !String(nome).trim()) return respostaErro(res, 400, 'Nome é obrigatório.');
    if (!email || !emailValido(email)) return respostaErro(res, 400, 'Email inválido.');
    if (!senha || String(senha).length < 6) return respostaErro(res, 400, 'A senha deve ter ao menos 6 caracteres.');
    if (senha !== senhaConfirmada) return respostaErro(res, 400, 'As senhas não coincidem.');
    if (!materiaProf || !String(materiaProf).trim()) return respostaErro(res, 400, 'Selecione a matéria que leciona.');

    const existe = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (existe) return respostaErro(res, 409, 'Email já cadastrado.');

    const senhaHash = await bcrypt.hash(String(senha), SALT_ROUNDS);

    const professor = await User.create({
      nome: String(nome).trim(),
      sobrenome: String(sobrenome || '').trim(),
      email: String(email).toLowerCase().trim(),
      senha: senhaHash,
      tipo: 'professor',
      materiaProf: String(materiaProf).trim(),
      statusProfessor: 'pendente',
      anoInteresse: Number(anoInteresse) || new Date().getFullYear(),
    });

    return res.status(201).json({
      message: 'Cadastro enviado! Aguarde a aprovação do administrador.',
      professor: { id: professor._id, nome: professor.nome, email: professor.email },
    });
  } catch (err) {
    console.error('Erro no cadastro de professor:', err);
    if (err?.code === 11000) return respostaErro(res, 409, 'Email já cadastrado.');
    if (err?.name === 'ValidationError') {
      const primeiro = Object.values(err.errors)[0];
      return respostaErro(res, 400, primeiro?.message || 'Dados inválidos.');
    }
    return respostaErro(res, 500, 'Erro interno ao cadastrar professor.');
  }
});

// ─────────────────────────────────────────────────────────────
// LISTAR POR TIPO (admin)
// ─────────────────────────────────────────────────────────────
router.get('/listByTipo', autenticar, async (req, res) => {
  try {
    if (!ehAdmin(req)) return respostaErro(res, 403, 'Acesso restrito ao administrador.');

    const tipo = req.query.tipoUsuario || req.query.tipo;
    if (!['aluno', 'professor', 'administrador'].includes(tipo)) {
      return respostaErro(res, 400, 'Tipo inválido.');
    }

    const usuarios = await User.find({ tipo })
      .select('-senha -resetToken -resetTokenExpira')
      .sort({ nome: 1 })
      .lean();

    return res.json(usuarios);
  } catch (err) {
    console.error('Erro no listByTipo:', err);
    return respostaErro(res, 500, 'Erro ao listar usuários.');
  }
});

// ─────────────────────────────────────────────────────────────
// BUSCAR USUÁRIO POR ID (admin)
// ─────────────────────────────────────────────────────────────
router.get('/usuario/:id', autenticar, async (req, res) => {
  try {
    if (!ehAdmin(req)) return respostaErro(res, 403, 'Acesso restrito ao administrador.');

    const usuario = await User.findById(req.params.id)
      .select('-senha -resetToken -resetTokenExpira')
      .lean();

    if (!usuario) return respostaErro(res, 404, 'Usuário não encontrado.');
    return res.json(usuario);
  } catch (err) {
    console.error('Erro no /usuario/:id:', err);
    return respostaErro(res, 500, 'Erro ao buscar usuário.');
  }
});

// ─────────────────────────────────────────────────────────────
// APROVAR / REJEITAR PROFESSOR (admin)
// ─────────────────────────────────────────────────────────────
router.patch('/aprovarProfessor/:id', autenticar, async (req, res) => {
  try {
    if (!ehAdmin(req)) return respostaErro(res, 403, 'Acesso restrito ao administrador.');

    const { status } = req.body || {};
    if (!['pendente', 'aprovado', 'rejeitado'].includes(status)) {
      return respostaErro(res, 400, 'Status inválido.');
    }

    const professor = await User.findOneAndUpdate(
      { _id: req.params.id, tipo: 'professor' },
      { statusProfessor: status, status },
      { new: true }
    ).select('-senha');

    if (!professor) return respostaErro(res, 404, 'Professor não encontrado.');

    return res.json({ message: 'Status atualizado.', professor });
  } catch (err) {
    console.error('Erro ao aprovar professor:', err);
    return respostaErro(res, 500, 'Erro ao atualizar status.');
  }
});

// ─────────────────────────────────────────────────────────────
// APROVAR / REJEITAR ALUNO (admin)
// ─────────────────────────────────────────────────────────────
router.patch('/aprovarAluno/:id', autenticar, async (req, res) => {
  try {
    if (!ehAdmin(req)) return respostaErro(res, 403, 'Acesso restrito ao administrador.');

    const { status } = req.body || {};
    if (!['pendente', 'aprovado', 'matriculado', 'rejeitado'].includes(status)) {
      return respostaErro(res, 400, 'Status inválido.');
    }

    const aluno = await User.findOneAndUpdate(
      { _id: req.params.id, tipo: 'aluno' },
      { statusListaEspera: status, status },
      { new: true }
    ).select('-senha');

    if (!aluno) return respostaErro(res, 404, 'Aluno não encontrado.');

    return res.json({ message: 'Status atualizado.', aluno });
  } catch (err) {
    console.error('Erro ao aprovar aluno:', err);
    return respostaErro(res, 500, 'Erro ao atualizar status.');
  }
});

// ─────────────────────────────────────────────────────────────
// DELETAR USUÁRIO (admin)
// ─────────────────────────────────────────────────────────────
router.delete('/delete/:id', autenticar, async (req, res) => {
  try {
    if (!ehAdmin(req)) return respostaErro(res, 403, 'Acesso restrito ao administrador.');
    if (req.params.id === req.userId) {
      return respostaErro(res, 400, 'Você não pode excluir sua própria conta.');
    }

    const removido = await User.findByIdAndDelete(req.params.id).select('-senha');
    if (!removido) return respostaErro(res, 404, 'Usuário não encontrado.');

    return res.json({ message: 'Usuário removido.', usuario: removido });
  } catch (err) {
    console.error('Erro ao deletar usuário:', err);
    return respostaErro(res, 500, 'Erro ao remover usuário.');
  }
});

// ─────────────────────────────────────────────────────────────
// PERFIL DO USUÁRIO LOGADO
// ─────────────────────────────────────────────────────────────
router.get('/me', autenticar, async (req, res) => {
  try {
    const usuario = await User.findById(req.userId)
      .select('-senha -resetToken -resetTokenExpira')
      .lean();
    if (!usuario) return respostaErro(res, 404, 'Usuário não encontrado.');
    return res.json({ usuario });
  } catch (err) {
    console.error('Erro no /user/me:', err);
    return respostaErro(res, 500, 'Erro interno.');
  }
});

router.put('/me', autenticar, async (req, res) => {
  try {
    const permitidos = ['nome', 'sobrenome', 'nomeSocial', 'celular', 'bio'];
    const dados = {};
    for (const k of permitidos) {
      if (req.body[k] !== undefined) dados[k] = String(req.body[k]).trim();
    }

    if (req.body.novaSenha) {
      if (!req.body.senhaAtual) return respostaErro(res, 400, 'Informe a senha atual.');
      const atual = await User.findById(req.userId);
      const ok = await bcrypt.compare(String(req.body.senhaAtual), atual.senha);
      if (!ok) return respostaErro(res, 401, 'Senha atual incorreta.');
      if (String(req.body.novaSenha).length < 6) {
        return respostaErro(res, 400, 'Nova senha deve ter pelo menos 6 caracteres.');
      }
      dados.senha = await bcrypt.hash(String(req.body.novaSenha), SALT_ROUNDS);
    }

    const atualizado = await User.findByIdAndUpdate(req.userId, dados, {
      new: true,
      runValidators: true,
    }).select('-senha -resetToken -resetTokenExpira');

    return res.json({ message: 'Perfil atualizado.', usuario: atualizado });
  } catch (err) {
    console.error('Erro no PUT /user/me:', err);
    if (err?.name === 'ValidationError') {
      const primeiro = Object.values(err.errors)[0];
      return respostaErro(res, 400, primeiro?.message || 'Dados inválidos.');
    }
    return respostaErro(res, 500, 'Erro ao atualizar perfil.');
  }
});

// ─────────────────────────────────────────────────────────────
// PERFIL DO PROFESSOR (disciplinas, frentes, bio)
// ─────────────────────────────────────────────────────────────
router.get('/perfil-professor', autenticar, async (req, res) => {
  try {
    const prof = await User.findById(req.userId)
      .select('-senha -resetToken -resetTokenExpira')
      .lean();
    if (!prof) return respostaErro(res, 404, 'Professor não encontrado.');
    return res.json({
      bio: prof.bio || '',
      disciplinas: prof.disciplinas || [],
      anoInteresse: prof.anoInteresse || new Date().getFullYear(),
    });
  } catch (err) {
    console.error('Erro no GET perfil-professor:', err);
    return respostaErro(res, 500, 'Erro ao buscar perfil.');
  }
});

router.put('/perfil-professor', autenticar, async (req, res) => {
  try {
    const { bio, disciplinas, anoInteresse } = req.body || {};
    const atualizado = await User.findByIdAndUpdate(
      req.userId,
      {
        bio: bio ?? '',
        disciplinas: Array.isArray(disciplinas) ? disciplinas : [],
        anoInteresse: Number(anoInteresse) || new Date().getFullYear(),
      },
      { new: true }
    ).select('-senha');

    return res.json({
      message: 'Perfil atualizado.',
      bio: atualizado.bio,
      disciplinas: atualizado.disciplinas,
      anoInteresse: atualizado.anoInteresse,
    });
  } catch (err) {
    console.error('Erro no PUT perfil-professor:', err);
    return respostaErro(res, 500, 'Erro ao atualizar perfil.');
  }
});

// ─────────────────────────────────────────────────────────────
// RECUPERAÇÃO DE SENHA
// ─────────────────────────────────────────────────────────────
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email || !emailValido(email)) return respostaErro(res, 400, 'Email inválido.');

    const usuario = await User.findOne({ email: String(email).toLowerCase().trim() });

    const respostaPadrao = {
      message: 'Se o email existir, enviaremos instruções para redefinir a senha.',
    };

    if (!usuario) return res.json(respostaPadrao);

    const token = crypto.randomBytes(32).toString('hex');
    usuario.resetToken = crypto.createHash('sha256').update(token).digest('hex');
    usuario.resetTokenExpira = new Date(Date.now() + 60 * 60 * 1000);
    await usuario.save();

    const link = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-senha?token=${token}`;

    if (!process.env.SMTP_HOST) {
      console.log('\n══════════════════════════════════════════════');
      console.log('🔑 LINK DE RESET (modo dev)');
      console.log(`   ${email}`);
      console.log(`   ${link}`);
      console.log('══════════════════════════════════════════════\n');
      return res.json({ ...respostaPadrao, _devLink: link });
    }

    return res.json(respostaPadrao);
  } catch (err) {
    console.error('Erro no forgot-password:', err);
    return respostaErro(res, 500, 'Erro interno.');
  }
});

router.post('/reset-password', async (req, res) => {
  try {
    const { token, novaSenha, senhaConfirmada } = req.body || {};

    if (!token) return respostaErro(res, 400, 'Token ausente.');
    if (!novaSenha || String(novaSenha).length < 6) {
      return respostaErro(res, 400, 'Nova senha deve ter pelo menos 6 caracteres.');
    }
    if (novaSenha !== senhaConfirmada) return respostaErro(res, 400, 'As senhas não coincidem.');

    const hash = crypto.createHash('sha256').update(String(token)).digest('hex');
    const usuario = await User.findOne({
      resetToken: hash,
      resetTokenExpira: { $gt: new Date() },
    });

    if (!usuario) return respostaErro(res, 400, 'Token inválido ou expirado.');

    usuario.senha = await bcrypt.hash(String(novaSenha), SALT_ROUNDS);
    usuario.resetToken = null;
    usuario.resetTokenExpira = null;
    await usuario.save();

    return res.json({ message: 'Senha redefinida com sucesso. Faça login novamente.' });
  } catch (err) {
    console.error('Erro no reset-password:', err);
    return respostaErro(res, 500, 'Erro interno.');
  }
});

export default router;