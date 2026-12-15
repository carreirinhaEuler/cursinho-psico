// client/src/pages/PaginaLogin.js
import InputComponent from "../components/Login/InputComponent/InputComponent";
import styled from 'styled-components';
import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3003';

const ContainerPag = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #FAFAF5;
`;

const LoginContainer = styled.form`
  display: flex;
  background-color: #fff;
  border-top: 8px solid #68A84C;
  border-radius: 12px;
  width: ${({ $isMobile }) => ($isMobile ? '85%' : '500px')};
  flex-direction: column;
  align-items: center;
  margin: 70px 0 50px 0;
  padding: 24px 0 10px 0;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  box-sizing: border-box;
`;

const LoginTitulo = styled.h1`
  color: #2E6B6B;
  font-family: "Crete Round", serif;
  font-size: 36px;
  margin: 0 0 20px 0;
`;

const MensagemErro = styled.p`
  color: #c82333;
  font-size: 14px;
  margin: 10px 0 0 0;
  text-align: center;
  max-width: 90%;
  font-weight: 600;
`;

const Submit = styled.button`
  width: 50%;
  border: none;
  border-radius: 8px;
  background-color: ${({ disabled }) => (disabled ? '#a0b0b0' : '#2E6B6B')};
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  height: 44px;
  margin: 10px 0 20px 0;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15);
  transition: background-color 0.3s ease, transform 0.2s ease;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};

  &:hover {
    background-color: ${({ disabled }) => (disabled ? '#a0b0b0' : '#68A84C')};
    transform: ${({ disabled }) => (disabled ? 'none' : 'translateY(-1px)')};
  }
`;

const LinkAcao = styled.p`
  color: #666;
  font-size: 14px;
  margin: 6px 0;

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

const RodapeLinks = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;
`;

function PaginaLogin(props) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [feedbackErro, setFeedbackErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFeedbackErro('');

    if (!email || !senha) {
      setFeedbackErro('Preencha email e senha.');
      return;
    }

    setCarregando(true);

    try {
      const response = await axios.post(
        `${API_URL}/user/login`,
        { email, senha },
        { headers: { 'Content-Type': 'application/json' } }
      );

      const { token, usuario } = response.data;

      if (!token || !usuario) {
        setFeedbackErro('Resposta inválida do servidor.');
        return;
      }

      setEmail('');
      setSenha('');

      localStorage.setItem('token', token);
      localStorage.setItem('usuario', JSON.stringify(usuario));
      if (usuario.materiaProf) {
        localStorage.setItem('materiaProf', usuario.materiaProf);
      } else {
        localStorage.removeItem('materiaProf');
      }

      window.dispatchEvent(new Event('storage'));

      switch (usuario.tipo) {
        case 'aluno':
          navigate('/pagina-aluno');
          break;
        case 'administrador':
          navigate('/pagina-administrador');
          break;
        case 'professor':
          navigate('/pagina-professor');
          break;
        default:
          console.error('Tipo de usuário desconhecido:', usuario.tipo);
          setFeedbackErro('Tipo de usuário não reconhecido. Contate o suporte.');
      }
    } catch (error) {
      console.error('Erro no login:', error);

      const status = error.response?.status;
      const msgServidor = error.response?.data?.message;

      if (status === 403) {
        setFeedbackErro(msgServidor || 'Seu cadastro ainda não foi liberado.');
      } else if (status === 401) {
        setFeedbackErro('Email ou senha incorretos.');
      } else if (status === 400) {
        setFeedbackErro(msgServidor || 'Dados inválidos.');
      } else if (msgServidor) {
        setFeedbackErro(msgServidor);
      } else {
        setFeedbackErro('Não foi possível conectar ao servidor.');
      }
    } finally {
      setCarregando(false);
    }
  };

  return (
    <ContainerPag>
      <LoginContainer $isMobile={props.isMobile} onSubmit={handleSubmit}>
        <LoginTitulo>Entrar</LoginTitulo>

        <InputComponent
          label="Email"
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />

        <InputComponent
          label="Senha"
          type="password"
          id="senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
          autoComplete="current-password"
        />

        {feedbackErro && <MensagemErro role="alert">{feedbackErro}</MensagemErro>}

        <Submit type="submit" disabled={carregando}>
          {carregando ? 'Entrando...' : 'Confirmar'}
        </Submit>

        <RodapeLinks>
          <LinkAcao>
            <Link to="/esqueci-senha">Esqueci minha senha</Link>
          </LinkAcao>
          <LinkAcao>
            Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
          </LinkAcao>
        </RodapeLinks>
      </LoginContainer>
    </ContainerPag>
  );
}

export default PaginaLogin;