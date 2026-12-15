// src/components/Aluno/Perfil/index.js
import React, { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../../../App';
import { API_URL } from '../../../services/api';
import { theme } from '../../../styles/theme';

const Box = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.radii.lg};
  padding: 1.5rem;
  box-shadow: ${theme.shadows.sm};
  border-left: 6px solid ${theme.colors.primary};
  width: 100%;
  box-sizing: border-box;
`;

const Titulo = styled.h2`
  color: ${theme.colors.primary};
  font-family: ${theme.fonts.title};
  margin-top: 0;
`;

const Campo = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;

  label {
    font-size: 0.85rem;
    font-weight: 600;
    color: ${theme.colors.primary};
    margin-bottom: 0.3rem;
  }

  input, textarea {
    padding: 0.6rem;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radii.md};
    font-size: 0.9rem;
    background: ${theme.colors.background};
  }
`;

const Botao = styled.button`
  background: ${theme.colors.secondary};
  color: #fff;
  border: none;
  border-radius: ${theme.radii.md};
  padding: 0.6rem 1.2rem;
  font-weight: 600;
  cursor: pointer;

  &:hover { background: ${theme.colors.secondaryDark}; }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

function PerfilAluno({ anoMatriculado }) {
  const authAxios = useContext(AuthContext);
  const [aluno, setAluno] = useState(null);
  const [respostas, setRespostas] = useState([]);
  const [editavel, setEditavel] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const carregar = async () => {
      try {
        const res = await authAxios.get(`${API_URL}/matricula/perfil/${anoMatriculado}`);
        setAluno(res.data.aluno);
        setRespostas(res.data.respostas || []);
        setEditavel(res.data.editavel);
      } catch (err) {
        console.error(err);
      }
    };
    carregar();
  }, [anoMatriculado, authAxios]);

  const handleChangeResposta = (idx, valor) => {
    const copia = [...respostas];
    copia[idx] = { ...copia[idx], resposta: valor };
    setRespostas(copia);
  };

  const salvar = async () => {
    try {
      await authAxios.put(`${API_URL}/matricula/perfil/${anoMatriculado}`, { respostas });
      setMsg('Respostas atualizadas com sucesso!');
    } catch {
      setMsg('Não foi possível salvar. Verifique se o prazo ainda está aberto.');
    }
  };

  if (!aluno) return <Box>Carregando perfil...</Box>;

  return (
    <Box>
      <Titulo>Meu Perfil — Matrícula {aluno.anoInteresse}</Titulo>
      <Campo>
        <label>Nome</label>
        <input value={aluno.nome} disabled />
      </Campo>
      <Campo>
        <label>E-mail</label>
        <input value={aluno.email} disabled />
      </Campo>

      <h3>Questionário de Matrícula</h3>
      {respostas.map((r, idx) => (
        <Campo key={idx}>
          <label>{r.pergunta}</label>
          <textarea
            value={r.resposta}
            onChange={(e) => handleChangeResposta(idx, e.target.value)}
            disabled={!editavel}
            rows={2}
          />
        </Campo>
      ))}

      {editavel ? (
        <Botao onClick={salvar}>Salvar alterações</Botao>
      ) : (
        <p style={{ color: theme.colors.textMuted, fontSize: '0.85rem' }}>
          O período de edição encerrou. Procure a coordenação para alterações.
        </p>
      )}
      {msg && <p style={{ color: theme.colors.secondary }}>{msg}</p>}
    </Box>
  );
}

export default PerfilAluno;