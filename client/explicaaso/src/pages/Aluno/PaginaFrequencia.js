// client/src/pages/Aluno/PaginaFrequencia.js
import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import styled from 'styled-components';
import { API_URL } from '../../services/api';

const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  background-color: #fff;
  border-top: 8px solid #68A84C;
  border-radius: 12px;
  padding: 30px;
  color: #333;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
`;

const Titulo = styled.h1`
  color: #2E6B6B;
  font-family: 'Crete Round', serif;
  font-size: 28px;
  text-align: center;
  margin-bottom: 10px;
`;

const Subtitulo = styled.p`
  color: #666;
  text-align: center;
  margin-bottom: 30px;
  font-size: 14px;
`;

const Card = styled.div`
  background-color: #FAFAF5;
  border-left: 4px solid #68A84C;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 12px;

  strong {
    color: #2E6B6B;
  }
`;

const Botao = styled.button`
  width: 100%;
  background-color: ${({ disabled }) => (disabled ? '#a0b0b0' : '#2E6B6B')};
  color: #fff;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  padding: 10px;
  margin-top: 10px;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  transition: background-color 0.3s ease;

  &:hover:not(:disabled) {
    background-color: #68A84C;
  }
`;

const Vazio = styled.p`
  text-align: center;
  color: #828282;
  padding: 20px 0;
`;

const Aviso = styled.div`
  background-color: #F2E8D5;
  border-left: 4px solid #68A84C;
  padding: 10px 15px;
  border-radius: 4px;
  margin-bottom: 20px;
  font-size: 13px;
  color: #2E6B6B;
`;

const Voltar = styled.p`
  color: #666;
  text-align: center;
  margin-top: 20px;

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

function PaginaFrequenciaAluno() {
  const [aulas, setAulas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    axios
      .get(`${API_URL}/frequencia/abertas`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(({ data }) => setAulas(Array.isArray(data) ? data : data.aulas || []))
      .catch((err) => {
        console.warn('Não foi possível buscar aulas abertas:', err);
        setAulas([]);
      })
      .finally(() => setCarregando(false));
  }, [token, navigate]);

  const registrar = async (idAula) => {
    setMsg('');
    try {
      await axios.post(
        `${API_URL}/frequencia/registrar`,
        { idAula },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMsg('Presença registrada com sucesso!');
      setAulas((prev) =>
        prev.map((a) => (a._id === idAula ? { ...a, registrada: true } : a))
      );
    } catch (err) {
      setMsg(err.response?.data?.message || 'Erro ao registrar presença.');
    }
  };

  return (
    <Container>
      <Titulo>Frequência</Titulo>
      <Subtitulo>
        Registre sua presença nas aulas abertas. O prazo é de até 1 semana após
        a aula.
      </Subtitulo>

      <Aviso>
        ℹ️ Se nenhuma aula aparecer, significa que o professor ainda não abriu
        chamada no sistema.
      </Aviso>

      {msg && (
        <p style={{ textAlign: 'center', color: '#2E6B6B', fontWeight: 600 }}>
          {msg}
        </p>
      )}

      {carregando && <Vazio>Carregando aulas abertas...</Vazio>}

      {!carregando && aulas.length === 0 && (
        <Vazio>Nenhuma aula aberta para registro no momento.</Vazio>
      )}

      {!carregando &&
        aulas.map((a) => (
          <Card key={a._id}>
            <strong>{a.disciplina || 'Aula'}</strong> — {a.titulo || 'Sem título'}
            {a.prazo && (
              <p style={{ fontSize: 13, color: '#666', margin: '6px 0' }}>
                Aberta até{' '}
                {new Date(a.prazo).toLocaleString('pt-BR', {
                  dateStyle: 'short',
                  timeStyle: 'short',
                })}
              </p>
            )}
            <Botao onClick={() => registrar(a._id)} disabled={a.registrada}>
              {a.registrada ? '✅ Presença já registrada' : 'Registrar presença'}
            </Botao>
          </Card>
        ))}

      <Voltar>
        <Link to="/pagina-aluno">← Voltar para o painel</Link>
      </Voltar>
    </Container>
  );
}

export default PaginaFrequenciaAluno;