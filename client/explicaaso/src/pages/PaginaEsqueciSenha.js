import styled from 'styled-components';
import axios from 'axios';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import InputComponent from '../components/Login/InputComponent/InputComponent';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3003';

const ContainerPag = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const BoxForm = styled.form`
  display: flex;
  background-color: #003466;
  width: ${({ $isMobile }) => ($isMobile ? '80%' : '500px')};
  border-radius: 8px;
  flex-direction: column;
  align-items: center;
  margin: 70px 0 50px 0;
  padding: 0 0 20px 0;
`;

const Titulo = styled.h1`
  color: white;
  font-size: 30px;
  text-align: center;
`;

const Subtitulo = styled.p`
  color: #cfe2f3;
  font-size: 14px;
  margin: 0 20px 20px 20px;
  text-align: center;
`;

const Submit = styled.button`
  width: 50%;
  border: none;
  border-radius: 8px;
  background-color: ${({ disabled }) => (disabled ? '#8899aa' : '#FFCC00')};
  font-size: 18px;
  font-weight: 600;
  color: #003466;
  height: 40px;
  margin: 10px 0 20px 0;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
`;

const Mensagem = styled.p`
  color: ${({ $tipo }) => ($tipo === 'erro' ? '#ffcc00' : '#a8e6a1')};
  font-size: 14px;
  text-align: center;
  margin: 10px 20px;
`;

const VoltarLogin = styled.p`
  color: white;
  font-size: 14px;
  a { color: #ffcc00; font-weight: 600; text-decoration: none; }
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

      // ⚠️ MODO DEV — se o backend retornar _devLink, mostra na tela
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