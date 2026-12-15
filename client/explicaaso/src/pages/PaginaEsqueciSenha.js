// client/src/pages/PaginaEsqueciSenha.js
import styled from 'styled-components';
import axios from 'axios';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import InputComponent from '../components/Login/InputComponent/InputComponent';
import { API_URL } from '../services/api';

const ContainerPag = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #FAFAF5;
`;

const BoxForm = styled.form`
  display: flex;
  background-color: #fff;
  border-top: 8px solid #68A84C;
  width: ${({ $isMobile }) => ($isMobile ? '80%' : '500px')};
  border-radius: 12px;
  flex-direction: column;
  align-items: center;
  margin: 70px 0 50px 0;
  padding: 24px 0 20px 0;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  box-sizing: border-box;
`;

const Titulo = styled.h1`
  color: #2E6B6B;
  font-family: 'Crete Round', serif;
  font-size: 30px;
  text-align: center;
`;

const Subtitulo = styled.p`
  color: #666;
  font-size: 14px;
  margin: 0 20px 20px 20px;
  text-align: center;
`;

const Submit = styled.button`
  width: 50%;
  border: none;
  border-radius: 8px;
  background-color: ${({ disabled }) => (disabled ? '#a0b0b0' : '#2E6B6B')};
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  height: 40px;
  margin: 10px 0 20px 0;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  transition: background-color 0.3s ease;

  &:hover:not(:disabled) {
    background-color: #68A84C;
  }
`;

const Mensagem = styled.p`
  color: ${({ $tipo }) => ($tipo === 'erro' ? '#c82333' : '#2E6B6B')};
  background-color: ${({ $tipo }) => ($tipo === 'erro' ? '#fdecea' : '#F2E8D5')};
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-size: 14px;
  text-align: center;
  margin: 10px 20px;
  font-weight: 600;
`;

const VoltarLogin = styled.p`
  color: #666;
  font-size: 14px;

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

function PaginaEsqueciSenha(props) {
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [tipoMsg, setTipoMsg] = useState('info');
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem('');
    setCarregando(true);

    try {
      const { data } = await axios.post(`${API_URL}/user/forgot-password`, { email });

      setTipoMsg('sucesso');
      setMensagem(
        'Se este email estiver cadastrado, enviaremos instruções para redefinir sua senha. Verifique sua caixa de entrada.'
      );

      if (data._devLink) {
        console.log('🔑 Link de reset (modo dev):', data._devLink);
      }
    } catch (err) {
      setTipoMsg('erro');
      setMensagem(
        err.response?.data?.message || 'Erro ao enviar instruções. Tente novamente.'
      );
    } finally {
      setCarregando(false);
    }
  };

  return (
    <ContainerPag>
      <BoxForm $isMobile={props.isMobile} onSubmit={handleSubmit}>
        <Titulo>Recuperar senha</Titulo>
        <Subtitulo>
          Informe o email cadastrado. Enviaremos um link para você criar uma nova senha.
        </Subtitulo>

        <InputComponent
          label="Email"
          type="email"
          id="email-reset"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />

        {mensagem && <Mensagem $tipo={tipoMsg} role="alert">{mensagem}</Mensagem>}

        <Submit type="submit" disabled={carregando || !email}>
          {carregando ? 'Enviando...' : 'Enviar link'}
        </Submit>

        <VoltarLogin>
          <Link to="/login">← Voltar para o login</Link>
        </VoltarLogin>
      </BoxForm>
    </ContainerPag>
  );
}

export default PaginaEsqueciSenha;