import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styled from 'styled-components';
import InputComponent from '../../components/Login/InputComponent/InputComponent';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3003';

const Container = styled.div`
  max-width: 600px;
  margin: 40px auto;
  background-color: #003466;
  border-radius: 8px;
  padding: 30px;
  color: white;
`;

const Titulo = styled.h1`
  font-size: 28px;
  text-align: center;
  margin-bottom: 20px;
`;

const Secao = styled.div`
  margin: 20px 0;
`;

const Subtitulo = styled.h3`
  color: #ffcc00;
  margin-bottom: 10px;
`;

const Botao = styled.button`
  width: 100%;
  background-color: #ffcc00;
  color: #003466;
  font-size: 18px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  padding: 12px;
  margin-top: 15px;
  cursor: pointer;

  &:disabled {
    background-color: #8899aa;
    cursor: not-allowed;
  }
`;

const Mensagem = styled.p`
  color: ${({ $erro }) => ($erro ? '#ffcc00' : '#a8e6a1')};
  text-align: center;
  margin-top: 10px;
`;

const Voltar = styled.p`
  color: white;
  text-align: center;
  margin-top: 20px;

  a {
    color: #ffcc00;
    font-weight: 600;
    text-decoration: none;
  }
`;

function PaginaPerfilAluno() {
  const [form, setForm] = useState({
    nome: '',
    sobrenome: '',
    nomeSocial: '',
    celular: '',
  });
  const [senha, setSenha] = useState({ atual: '', nova: '', confirmar: '' });
  const [msg, setMsg] = useState({ texto: '', erro: false });
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    axios
      .get(`${API_URL}/user/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(({ data }) => {
        const u = data.usuario || data;
        setForm({
          nome: u.nome || '',
          sobrenome: u.sobrenome || '',
          nomeSocial: u.nomeSocial || '',
          celular: u.celular || '',
        });
      })
      .catch((err) => {
        console.error('Erro ao carregar perfil:', err);
        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem('token');
          localStorage.removeItem('usuario');
          navigate('/login');
        }
      });
  }, [token, navigate]);

  const salvarDados = async (e) => {
    e.preventDefault();
    setMsg({ texto: '', erro: false });
    setCarregando(true);
    try {
      await axios.put(`${API_URL}/user/me`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Atualiza cache local
      const usuarioAtual = JSON.parse(localStorage.getItem('usuario') || '{}');
      localStorage.setItem(
        'usuario',
        JSON.stringify({ ...usuarioAtual, ...form })
      );
      window.dispatchEvent(new Event('storage'));

      setMsg({ texto: 'Dados atualizados com sucesso!', erro: false });
    } catch (err) {
      setMsg({
        texto: err.response?.data?.message || 'Erro ao salvar.',
        erro: true,
      });
    } finally {
      setCarregando(false);
    }
  };

  const trocarSenha = async (e) => {
    e.preventDefault();

    if (!senha.atual || !senha.nova) {
      setMsg({ texto: 'Preencha todos os campos de senha.', erro: true });
      return;
    }
    if (senha.nova !== senha.confirmar) {
      setMsg({ texto: 'As senhas novas não coincidem.', erro: true });
      return;
    }
    if (senha.nova.length < 6) {
      setMsg({ texto: 'A nova senha deve ter pelo menos 6 caracteres.', erro: true });
      return;
    }

    setMsg({ texto: '', erro: false });
    setCarregando(true);
    try {
      await axios.put(
        `${API_URL}/user/me`,
        { senhaAtual: senha.atual, novaSenha: senha.nova },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMsg({ texto: 'Senha alterada com sucesso!', erro: false });
      setSenha({ atual: '', nova: '', confirmar: '' });
    } catch (err) {
      setMsg({
        texto: err.response?.data?.message || 'Erro ao trocar senha.',
        erro: true,
      });
    } finally {
      setCarregando(false);
    }
  };

  return (
    <Container>
      <Titulo>Meu Perfil</Titulo>

      <form onSubmit={salvarDados}>
        <Secao>
          <Subtitulo>Dados pessoais</Subtitulo>
          <InputComponent
            label="Nome"
            id="nome"
            value={form.nome}
            onChange={(e) => setForm({ ...form, nome: e.target.value })}
          />
          <InputComponent
            label="Sobrenome"
            id="sobrenome"
            value={form.sobrenome}
            onChange={(e) => setForm({ ...form, sobrenome: e.target.value })}
          />
          <InputComponent
            label="Nome social"
            id="nomeSocial"
            value={form.nomeSocial}
            onChange={(e) => setForm({ ...form, nomeSocial: e.target.value })}
          />
          <InputComponent
            label="Celular"
            id="celular"
            value={form.celular}
            onChange={(e) => setForm({ ...form, celular: e.target.value })}
          />
        </Secao>
        <Botao type="submit" disabled={carregando}>
          {carregando ? 'Salvando...' : 'Salvar dados'}
        </Botao>
      </form>

      <form onSubmit={trocarSenha}>
        <Secao>
          <Subtitulo>Trocar senha</Subtitulo>
          <InputComponent
            label="Senha atual"
            type="password"
            id="senhaAtual"
            value={senha.atual}
            onChange={(e) => setSenha({ ...senha, atual: e.target.value })}
            autoComplete="current-password"
          />
          <InputComponent
            label="Nova senha"
            type="password"
            id="novaSenha"
            value={senha.nova}
            onChange={(e) => setSenha({ ...senha, nova: e.target.value })}
            autoComplete="new-password"
          />
          <InputComponent
            label="Confirmar nova senha"
            type="password"
            id="confirmarSenha"
            value={senha.confirmar}
            onChange={(e) => setSenha({ ...senha, confirmar: e.target.value })}
            autoComplete="new-password"
          />
        </Secao>
        <Botao type="submit" disabled={carregando}>
          {carregando ? 'Alterando...' : 'Trocar senha'}
        </Botao>
      </form>

      {msg.texto && <Mensagem $erro={msg.erro}>{msg.texto}</Mensagem>}

      <Voltar>
        <a href="/pagina-aluno">← Voltar para o painel</a>
      </Voltar>
    </Container>
  );
}

export default PaginaPerfilAluno;