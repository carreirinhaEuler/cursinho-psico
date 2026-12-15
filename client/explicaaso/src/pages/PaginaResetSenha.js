// client/src/pages/PaginaResetSenha.js
import styled from 'styled-components';
import axios from 'axios';
import { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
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
  font-weight: 600;
  text-align: center;
  margin: 10px 20px;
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

function PaginaResetSenha(props) {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [novaSenha, setNovaSenha] = useState('');
  const [senhaConfirmada, setSenhaConfirmada] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [tipoMsg, setTipoMsg] = useState('info');
  const [carregando, setCarregando] = useState(false);

  const navigate = useNavigate();

  if (!token) {
    return (
      <ContainerPag>
        <BoxForm $isMobile={props.isMobile} as="div">
          <Titulo>Link inválido</Titulo>
          <Mensagem $tipo="erro">
            Este link de recuperação está incompleto ou expirou.
          </Mensagem>
          <VoltarLogin>
            <Link to="/esqueci-senha">Solicitar novo link</Link>
          </VoltarLogin>
        </BoxForm>
      </ContainerPag>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem('');

    if (novaSenha.length < 6) {
      setTipoMsg('erro');
      setMensagem('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (novaSenha !== senhaConfirmada) {
      setTipoMsg('erro');
      setMensagem('As senhas não coincidem.');
      return;
    }

    setCarregando(true);
    try {
      await axios.post(`${API_URL}/user/reset-password`, {
        token,
        novaSenha,
        senhaConfirmada,
      });

      setTipoMsg('sucesso');
      setMensagem('Senha redefinida com sucesso! Redirecionando para o login...');

      setTimeout(() => navigate('/login'), 1800);
    } catch (err) {
      setTipoMsg('erro');
      setMensagem(
        err.response?.data?.message || 'Erro ao redefinir senha. O link pode ter expirado.'
      );
    } finally {
      setCarregando(false);
    }
  };

  return (
    <ContainerPag>
      <BoxForm $isMobile={props.isMobile} onSubmit={handleSubmit}>
        <Titulo>Criar nova senha</Titulo>
        <Subtitulo>Escolha uma nova senha com pelo menos 6 caracteres.</Subtitulo>

        <InputComponent
          label="Nova senha"
          type="password"
          id="novaSenha"
          value={novaSenha}
          onChange={(e) => setNovaSenha(e.target.value)}
          required
          autoComplete="new-password"
        />

        <InputComponent
          label="Confirmar nova senha"
          type="password"
          id="senhaConfirmada"
          value={senhaConfirmada}
          onChange={(e) => setSenhaConfirmada(e.target.value)}
          required
          autoComplete="new-password"
        />

        {mensagem && <Mensagem $tipo={tipoMsg} role="alert">{mensagem}</Mensagem>}

        <Submit type="submit" disabled={carregando}>
          {carregando ? 'Salvando...' : 'Salvar nova senha'}
        </Submit>

        <VoltarLogin>
          <Link to="/login">← Voltar para o login</Link>
        </VoltarLogin>
      </BoxForm>
    </ContainerPag>
  );
}

export default PaginaResetSenha;