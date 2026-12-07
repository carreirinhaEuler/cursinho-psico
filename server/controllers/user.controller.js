import User from '../models/user.models.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

// ─────────────────────────────────────────────────────────────
// STATUS PERMITIDOS PARA LOGIN
// ─────────────────────────────────────────────────────────────
const STATUS_LOGIN_PERMITIDO = ['matriculado', 'ativo'];

const MENSAGENS_STATUS = {
  'lista-espera': 'Seu cadastro está em análise. Aguarde o contato da coordenação.',
  'rejeitado':    'Seu cadastro não foi aprovado. Entre em contato com a coordenação.',
  'inativo':      'Sua conta está inativa.',
};

// ─────────────────────────────────────────────────────────────
// MIDDLEWARES DE AUTENTICAÇÃO/AUTORIZAÇÃO
// ─────────────────────────────────────────────────────────────

/**
 * Verifica token JWT E consulta o banco pra garantir que:
 *  - o usuário ainda existe
 *  - o status ainda permite acesso (evita token "zumbi")
 *  - injeta req.user para os próximos middlewares/controllers
 */
export async function checkToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token || token === 'null') {
    return res.status(401).json({ message: 'Acesso negado' });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET);

    // 🔒 Busca o usuário atual (status pode ter mudado depois do login)
    const user = await User.findById(decoded.id).select('-senha');
    if (!user) {
      return res.status(401).json({ message: 'Usuário não encontrado' });
    }

    // 🔒 Bloqueia token de usuário que deixou de estar aprovado
    if (user.tipo !== 'admin' && !STATUS_LOGIN_PERMITIDO.includes(user.status)) {
      return res.status(403).json({
        message: MENSAGENS_STATUS[user.status] || 'Acesso não autorizado.',
        status: user.status,
      });
    }

    req.user = user; // disponível em todas as rotas protegidas
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Sessão expirada. Faça login novamente.' });
    }
    return res.status(401).json({ message: 'Token inválido' });
  }
}

/**
 * Exige que req.user.tipo esteja na lista.
 * Uso: router.delete('/all', checkToken, checkRole('admin'), deleteAllUsers)
 */
export function checkRole(...tiposPermitidos) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Não autenticado' });
    }
    if (!tiposPermitidos.includes(req.user.tipo)) {
      return res.status(403).json({ message: 'Sem permissão para esta ação' });
    }
    next();
  };
}

// ─────────────────────────────────────────────────────────────
// REGISTRO (admin cria usuário já ativo)
// ─────────────────────────────────────────────────────────────
export async function signupUser(req, res) {
  try {
    const { email, senha, senhaConfirmada, nome, sobrenome, tipo, materiaProf } = req.body;

    if (senha !== senhaConfirmada) {
      return res.status(422).json({ message: 'As senhas não conferem' });
    }
    if (!['aluno', 'professor', 'admin'].includes(tipo)) {
      return res.status(422).json({ message: 'Tipo de usuário inválido' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(422).json({ message: 'Email já utilizado' });
    }

    const salt = await bcrypt.genSalt(12);
    const senhaHash = await bcrypt.hash(senha, salt);

    const userNovo = new User({
      email,
      senha: senhaHash,
      nome,
      sobrenome,
      tipo,
      materiaProf: tipo === 'professor' ? materiaProf : undefined,
      status: 'matriculado',
    });

    await userNovo.save();

    return res.status(201).json({ message: 'Usuário cadastrado com sucesso' });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: 'Erro de validação', errors: messages });
    }
    return res.status(500).json({ message: error.message });
  }
}

// ─────────────────────────────────────────────────────────────
// MATRÍCULA PÚBLICA (candidato → lista de espera)
// ─────────────────────────────────────────────────────────────
export async function matriculaUser(req, res) {
  try {
    const { email, senha, senhaConfirmada, nome, sobrenome, matricula } = req.body;

    if (!senha || !senhaConfirmada) {
      return res.status(422).json({ message: 'Senha é obrigatória' });
    }
    if (senha !== senhaConfirmada) {
      return res.status(422).json({ message: 'As senhas não conferem' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(422).json({ message: 'Email já utilizado' });
    }

    const salt = await bcrypt.genSalt(12);
    const senhaHash = await bcrypt.hash(senha, salt);

    const userNovo = new User({
      email,
      senha: senhaHash,
      nome,
      sobrenome,
      tipo: 'aluno',
      status: 'lista-espera',
      matricula: matricula || {},
    });

    await userNovo.save();

    return res.status(201).json({
      message: 'Matrícula enviada! Aguarde o contato da coordenação.',
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: 'Erro de validação', errors: messages });
    }
    return res.status(500).json({ message: error.message });
  }
}

// ─────────────────────────────────────────────────────────────
// LOGIN — agora bloqueia TODOS os tipos com status inválido
// ─────────────────────────────────────────────────────────────
export async function signinUser(req, res) {
  try {
    const { email, senha } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      // Não revela se o email existe (mitiga enumeração)
      return res.status(401).json({ message: 'Email ou senha incorretos' });
    }

    const checkSenha = await bcrypt.compare(senha, user.senha);
    if (!checkSenha) {
      return res.status(401).json({ message: 'Email ou senha incorretos' });
    }

    // 🔒 REGRA UNIFICADA: bloqueia qualquer tipo com status inválido
    if (user.tipo !== 'admin' && !STATUS_LOGIN_PERMITIDO.includes(user.status)) {
      return res.status(403).json({
        message: MENSAGENS_STATUS[user.status] || 'Seu cadastro ainda não foi liberado.',
        status: user.status,
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        tipoUsuario: user.tipo,
        nome: user.nome,
        sobrenome: user.sobrenome,
        materiaProf: user.materiaProf,
      },
      process.env.SECRET,
      { expiresIn: '7d' } // 🔒 sem isso, o token nunca expira
    );

    return res.status(200).json({
      message: 'Autenticação realizada com sucesso',
      token,
      user: {
        id: user._id,
        nome: user.nome,
        sobrenome: user.sobrenome,
        email: user.email,
        tipo: user.tipo,
        status: user.status,
        materiaProf: user.materiaProf,
      },
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: 'Erro de validação', errors: messages });
    }
    return res.status(500).json({ message: error.message });
  }
}

// ─────────────────────────────────────────────────────────────
// APROVAR / REJEITAR CANDIDATO (somente admin)
// ─────────────────────────────────────────────────────────────
export async function updateStatusUser(req, res) {
  try {
    const { status } = req.body;
    const statusValidos = ['lista-espera', 'matriculado', 'rejeitado', 'inativo'];

    if (!statusValidos.includes(status)) {
      return res.status(400).json({ message: 'Status inválido' });
    }

    // 🔒 não permite o admin alterar o próprio status nem o de outro admin
    if (req.params.idUser === String(req.user._id)) {
      return res.status(400).json({ message: 'Você não pode alterar seu próprio status' });
    }

    const alvo = await User.findById(req.params.idUser);
    if (!alvo) return res.status(404).json({ message: 'Usuário não encontrado' });
    if (alvo.tipo === 'admin') {
      return res.status(403).json({ message: 'Não é possível alterar status de admin' });
    }

    alvo.status = status;
    await alvo.save();

    const safe = alvo.toObject();
    delete safe.senha;

    return res.status(200).json({ message: 'Status atualizado', user: safe });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

// ─────────────────────────────────────────────────────────────
// LISTAGEM
// ─────────────────────────────────────────────────────────────

export async function listUsers(req, res) {
  try {
    // 🔒 nunca retorna senha
    const users = await User.find({}).select('-senha');
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function listUsersByTipo(req, res) {
  try {
    const tipo = req.query.tipo || req.query.tipoUsuario;
    if (!tipo) return res.status(400).json({ message: 'Parâmetro "tipo" é obrigatório' });

    const users = await User.find({ tipo }).select('-senha');
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function listUserById(req, res) {
  try {
    const user = await User.findById(req.params.idUser).select('-senha');
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function listUserByEmail(req, res) {
  try {
    const user = await User.findOne({ email: req.query.email }).select('-senha');
    if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

// ─────────────────────────────────────────────────────────────
// UPDATE — protege senha e evita escalada de privilégio
// ─────────────────────────────────────────────────────────────

/** Qualquer usuário autenticado edita o próprio perfil. */
export async function updateMe(req, res) {
  try {
    const permitidos = ['nome', 'sobrenome', 'telefone', 'escola', 'matricula'];
    const dados = {};
    for (const k of permitidos) {
      if (req.body[k] !== undefined) dados[k] = req.body[k];
    }

    // Troca de senha (exige senha atual)
    if (req.body.novaSenha) {
      if (!req.body.senhaAtual) {
        return res.status(422).json({ message: 'Informe a senha atual' });
      }
      const userFull = await User.findById(req.user._id);
      const ok = await bcrypt.compare(req.body.senhaAtual, userFull.senha);
      if (!ok) return res.status(401).json({ message: 'Senha atual incorreta' });

      if (req.body.novaSenha.length < 6) {
        return res.status(422).json({ message: 'Nova senha deve ter 6+ caracteres' });
      }
      dados.senha = await bcrypt.hash(req.body.novaSenha, await bcrypt.genSalt(12));
    }

    const atualizado = await User.findByIdAndUpdate(req.user._id, dados, {
      new: true,
      runValidators: true,
    }).select('-senha');

    return res.status(200).json({ message: 'Perfil atualizado', user: atualizado });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: 'Erro de validação', errors: messages });
    }
    return res.status(500).json({ message: error.message });
  }
}

/** Admin edita qualquer usuário (sem poder mudar senha por aqui). */
export async function updateUser(req, res) {
  try {
    const { senha, password, tipo, ...dados } = req.body; // 🔒 descarta campos perigosos

    const atualizado = await User.findByIdAndUpdate(req.params.idUser, dados, {
      new: true,
      runValidators: true,
    }).select('-senha');

    if (!atualizado) return res.status(404).json({ message: 'Usuário não encontrado' });

    return res.status(200).json({ message: 'Usuário modificado', user: atualizado });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: 'Erro de validação', errors: messages });
    }
    return res.status(500).json({ message: error.message });
  }
}

// ─────────────────────────────────────────────────────────────
// DELEÇÃO (somente admin — garanta checkRole na rota)
// ─────────────────────────────────────────────────────────────
export async function deleteUser(req, res) {
  try {
    if (req.params.idUser === String(req.user._id)) {
      return res.status(400).json({ message: 'Você não pode excluir sua própria conta' });
    }
    await User.findByIdAndDelete(req.params.idUser);
    return res.status(200).json({ message: 'Usuário deletado com sucesso' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function deleteAllUsers(req, res) {
  try {
    await User.deleteMany({});
    return res.status(200).json({ message: 'Todos os usuários deletados' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}