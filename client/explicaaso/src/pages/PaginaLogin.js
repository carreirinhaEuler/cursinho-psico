import InputComponent from "../components/Login/InputComponent/InputComponent";
import styled from 'styled-components';
import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from 'react-router-dom';

// ⚠️ Centralize aqui (ou importe de services/api.js se existir)
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3003';

// ═══════════════════════════════════════════════════════════
// ESTILOS
// ═══════════════════════════════════════════════════════════

const ContainerPag = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const LoginContainer = styled.form`
  display: flex;
  background-color: #003466;
  width: ${({ $isMobile }) => ($isMobile ? '80%' : '500px')};
  border-radius: 8px;
  flex-direction: column;
  align-items: center;
  margin: 70px 0 50px 0;
`;

const LoginTitulo = styled.h1`
  color: white;
  font-size: 36px;
`;

const MensagemErro = styled.p`
  color: #ffcc00;
  font-size: 14px;
  margin-top: 10px;
  text-align: center;
  max-width: 90%;
`;

const Submit = styled.button`
  width: 30%;
  border: none;
  border-radius: 8px;
  background-color: ${({ disabled }) => (disabled ? '#8899aa' : '#FFCC00')};
  font-size: 20px;
  font-weight: 600;
  color: #003466;
  height: 40px;
  margin: 0 0 20px 0;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);
  transition: box-shadow 0.3s ease;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};

  &:hover {
    box-shadow: ${({ disabled }) =>
      disabled ? '0px 4px 8px rgba(0, 0, 0, 0.2)' : '0px 8px 16px rgba(0, 0, 0, 0.2)'};
    color: ${({ disabled }) => (disabled ? '#003466' : '#FFEFD5')};
  }
`;

const LinkAcao = styled.p`
  color: white;
  font-size: 14px;
  margin: 6px 0;

  a {
    color: #ffcc00;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const RodapeLinks = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
`;

// ═══════════════════════════════════════════════════════════
// COMPONENTE
// ═══════════════════════════════════════════════════════════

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

      // Só chega aqui se status for 2xx
      const { token, usuario } = response.data;

      if (!token || !usuario) {
        setFeedbackErro('Resposta inválida do servidor.');
        return;
      }

      // Limpa o form
      setEmail('');
      setSenha('');

      // Salva sessão
      localStorage.setItem('token', token);
      localStorage.setItem('usuario', JSON.stringify(usuario));
      if (usuario.materiaProf) {
        localStorage.setItem('materiaProf', usuario.materiaProf);
      } else {
        localStorage.removeItem('materiaProf');
      }

      // Sincroniza listeners na mesma aba (NavBar, etc.)
      window.dispatchEvent(new Event('storage'));

      // 🔒 Redireciona pelo TIPO do usuário (vem do servidor, não do jwtDecode)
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

      // 🔒 Diferencia os casos: 403 = cadastro pendente/rejeitado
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
        <LoginTitulo>Log in</LoginTitulo>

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