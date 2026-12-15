// src/components/Aluno/GEs/index.js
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
  border-left: 6px solid ${theme.colors.secondary};
`;

const Form = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.2rem;

  input, select {
    padding: 0.5rem;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radii.md};
  }

  button {
    background: ${theme.colors.secondary};
    color: #fff;
    border: none;
    border-radius: ${theme.radii.md};
    padding: 0.5rem 1rem;
    font-weight: 600;
    cursor: pointer;
  }
`;

const Item = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.7rem;
  border-bottom: 1px solid ${theme.colors.border};
  font-size: 0.9rem;

  a {
    color: ${theme.colors.primary};
    font-weight: 600;
    text-decoration: none;
  }
`;

function GEsAluno({ anoMatriculado }) {
  const authAxios = useContext(AuthContext);
  const [materiais, setMateriais] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [link, setLink] = useState('');
  const [materia, setMateria] = useState('Geral');

  const carregar = async () => {
    try {
      const res = await authAxios.get(`${API_URL}/ges/list`, { params: { ano: anoMatriculado } });
      setMateriais(res.data || []);
    } catch {
      setMateriais([]);
    }
  };

  useEffect(() => {
    carregar();
  }, [anoMatriculado, authAxios]);

  const enviar = async (e) => {
    e.preventDefault();
    if (!titulo || !link) return;
    try {
      await authAxios.post(`${API_URL}/ges/create`, {
        titulo,
        link,
        materia,
        ano: anoMatriculado,
      });
      setTitulo('');
      setLink('');
      carregar();
    } catch {
      alert('Não foi possível enviar o material.');
    }
  };

  return (
    <Box>
      <h2 style={{ color: theme.colors.primary, marginTop: 0 }}>
        Grupos de Estudo (GEs) — {anoMatriculado}
      </h2>

      <Form onSubmit={enviar}>
        <input placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
        <input placeholder="Link do material (Drive, PDF...)" value={link} onChange={(e) => setLink(e.target.value)} required />
        <select value={materia} onChange={(e) => setMateria(e.target.value)}>
          <option value="Geral">Geral</option>
          <option value="Matemática">Matemática</option>
          <option value="Português">Português</option>
          <option value="Biologia">Biologia</option>
          <option value="História">História</option>
          <option value="Geografia">Geografia</option>
          <option value="Física">Física</option>
          <option value="Química">Química</option>
        </select>
        <button type="submit">Adicionar material</button>
      </Form>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {materiais.map((m) => (
          <Item key={m._id}>
            <span>
              <strong>{m.materia}</strong> — {m.titulo}
            </span>
            <a href={m.link} target="_blank" rel="noreferrer">Abrir</a>
          </Item>
        ))}
      </ul>
    </Box>
  );
}

export default GEsAluno;