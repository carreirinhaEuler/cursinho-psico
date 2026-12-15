// client/src/pages/Cadastro/CadastroProfessor.jsx
import { useEffect, useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Campo, Label, Input, Select, MensagemErro } from '../../components/Questionario/estilos';
import { API_URL } from '../../services/api';

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-height: 100vh;
  width: 100%;
  padding: ${({ $isMobile }) => ($isMobile ? '1rem' : '2rem')};
  box-sizing: border-box;
  background-color: #FAFAF5;
`;

const Card = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: ${({ $isMobile }) => ($isMobile ? '100%' : '520px')};
  max-width: 100%;
  background-color: #fff;
  border-top: 8px solid #68A84C;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  padding: ${({ $isMobile }) => ($isMobile ? '1.25rem' : '2rem')};
  box-sizing: border-box;
`;

const Titulo = styled.h1`
  color: #2E6B6B;
  font-size: ${({ $isMobile }) => ($isMobile ? '1.4rem' : '1.8rem')};
  margin: 0;
  font-family: 'Crete Round', serif;
`;

const Subtitulo = styled.p`
  color: #666;
  font-size: ${({ $isMobile }) => ($isMobile ? '0.85rem' : '0.95rem')};
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
`;

const Botao = styled.button`
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 8px;
  background-color: #2E6B6B;
  color: #fff;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, opacity 0.2s ease;

  &:hover:not(:disabled) {
    background-color: #68A84C;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const LinkLogin = styled.p`
  color: #666;
  font-size: 0.9rem;
  text-align: center;
  margin: 0;

  a {
    color: #2E6B6B;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      color: #68A84C;
      text-decoration: underline;
    }
  }
`;

const Mensagem = styled.p`
  color: ${({ $erro }) => ($erro ? '#c82333' : '#2E6B6B')};
  background-color: ${({ $erro }) => ($erro ? '#fdecea' : '#F2E8D5')};
  border-radius: 8px;
  padding: 0.6rem;
  font-size: 0.9rem;
  font-weight: 600;
  text-align: center;
  margin: 0;
`;

function CadastroProfessor({ isMobile }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome: '',
    sobrenome: '',
    email: '',
    materiaProf: '',
    senha: '',
    confirmarSenha: '',
  });

  const [materias, setMaterias] = useState([]);
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState({ texto: '', erro: false });
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    axios
      .get(`${API_URL}/materias/listMat`)
      .then((response) => setMaterias(response.data || []))
      .catch((err) => {
        console.error('Erro ao buscar matérias:', err.message);
      });
  }, []);

  const atualizar = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setErros((prev) => {
      if (!prev[campo]) return prev;
      const copia = { ...prev };
      delete copia[campo];
      return copia;
    });
  };

  const validar = () => {
    const e = {};
    if (!form.nome.trim()) e.nome = 'Informe seu nome.';
    if (!form.email.trim()) e.email = 'Informe seu email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email inválido.';
    if (!form.materiaProf) e.materiaProf = 'Selecione a matéria que leciona.';
    if (form.senha.length < 6) e.senha = 'A senha deve ter ao menos 6 caracteres.';
    if (form.senha !== form.confirmarSenha) e.confirmarSenha = 'As senhas não coincidem.';
    return e;
  };

  const enviar = async (e) => {
    e.preventDefault();
    setMensagem({ texto: '', erro: false });

    const errosValidacao = validar();
    if (Object.keys(errosValidacao).length) {
      setErros(errosValidacao);
      return;
    }

    setEnviando(true);
    try {
      await axios.post(
        `${API_URL}/user/register/professor`,
        {
          nome: form.nome.trim(),
          sobrenome: form.sobrenome.trim(),
          email: form.email.trim().toLowerCase(),
          senha: form.senha,
          senhaConfirmada: form.confirmarSenha,
          materiaProf: form.materiaProf,
        },
        { headers: { 'Content-Type': 'application/json' } }
      );

      setMensagem({
        texto: 'Cadastro enviado! Aguarde a aprovação do administrador. Redirecionando para o login...',
        erro: false,
      });

      setTimeout(() => navigate('/login'), 2000);
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        'Não foi possível concluir o cadastro. Verifique se o servidor está rodando.';
      setMensagem({ texto: msg, erro: true });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <PageContainer $isMobile={isMobile}>
      <Card $isMobile={isMobile} onSubmit={enviar}>
        <Titulo $isMobile={isMobile}>Cadastro de professor</Titulo>
        <Subtitulo $isMobile={isMobile}>
          Após o cadastro, sua conta ficará pendente até a aprovação do administrador.
          Só então você poderá gerenciar a matéria escolhida.
        </Subtitulo>

        <Campo>
          <Label $isMobile={isMobile}>Nome *</Label>
          <Input
            $isMobile={isMobile}
            type="text"
            value={form.nome}
            onChange={(e) => atualizar('nome', e.target.value)}
            placeholder="Seu nome"
          />
          {erros.nome && <MensagemErro>{erros.nome}</MensagemErro>}
        </Campo>

        <Campo>
          <Label $isMobile={isMobile}>Sobrenome</Label>
          <Input
            $isMobile={isMobile}
            type="text"
            value={form.sobrenome}
            onChange={(e) => atualizar('sobrenome', e.target.value)}
            placeholder="Seu sobrenome"
          />
        </Campo>

        <Campo>
          <Label $isMobile={isMobile}>Email *</Label>
          <Input
            $isMobile={isMobile}
            type="email"
            inputMode="email"
            value={form.email}
            onChange={(e) => atualizar('email', e.target.value)}
            placeholder="seuemail@exemplo.com"
          />
          {erros.email && <MensagemErro>{erros.email}</MensagemErro>}
        </Campo>

        <Campo>
          <Label $isMobile={isMobile}>Matéria que leciona *</Label>
          <Select
            $isMobile={isMobile}
            value={form.materiaProf}
            onChange={(e) => atualizar('materiaProf', e.target.value)}
          >
            <option value="">Selecione</option>
            {materias.map((mat) => (
              <option key={mat._id || mat.nome} value={mat.nome}>
                {mat.nome}
              </option>
            ))}
          </Select>
          {erros.materiaProf && <MensagemErro>{erros.materiaProf}</MensagemErro>}
        </Campo>

        <Campo>
          <Label $isMobile={isMobile}>Senha *</Label>
          <Input
            $isMobile={isMobile}
            type="password"
            value={form.senha}
            onChange={(e) => atualizar('senha', e.target.value)}
            placeholder="Mínimo 6 caracteres"
          />
          {erros.senha && <MensagemErro>{erros.senha}</MensagemErro>}
        </Campo>

        <Campo>
          <Label $isMobile={isMobile}>Confirmar senha *</Label>
          <Input
            $isMobile={isMobile}
            type="password"
            value={form.confirmarSenha}
            onChange={(e) => atualizar('confirmarSenha', e.target.value)}
            placeholder="Repita a senha"
          />
          {erros.confirmarSenha && <MensagemErro>{erros.confirmarSenha}</MensagemErro>}
        </Campo>

        <Botao type="submit" disabled={enviando}>
          {enviando ? 'Enviando...' : 'Enviar cadastro'}
        </Botao>

        {mensagem.texto && (
          <Mensagem $erro={mensagem.erro}>{mensagem.texto}</Mensagem>
        )}

        <LinkLogin>
          Já tem conta? <Link to="/login">Fazer login</Link>
        </LinkLogin>
      </Card>
    </PageContainer>
  );
}

export default CadastroProfessor;