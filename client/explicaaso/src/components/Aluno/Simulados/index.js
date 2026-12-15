// src/components/Aluno/Simulados/index.js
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
`;

const Filtro = styled.select`
  padding: 0.5rem;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
  margin-bottom: 1rem;
`;

const UploadArea = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.2rem;

  input[type="file"] {
    border: 1px dashed ${theme.colors.primary};
    padding: 0.5rem;
    border-radius: ${theme.radii.md};
  }

  button {
    background: ${theme.colors.primary};
    color: #fff;
    border: none;
    border-radius: ${theme.radii.md};
    padding: 0.5rem 1rem;
    font-weight: 600;
    cursor: pointer;
  }
`;

const Grafico = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 140px;
  padding: 1rem;
  background: ${theme.colors.background};
  border-radius: ${theme.radii.md};
  margin-bottom: 1.2rem;
  overflow-x: auto;
`;

const Barra = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  height: 100%;
  min-width: 44px;

  .barra {
    width: 26px;
    height: ${({ $altura }) => $altura}%;
    background: ${({ $cor }) => $cor || theme.colors.secondary};
    border-radius: 4px 4px 0 0;
    transition: height 0.3s;
  }

  .rotulo {
    font-size: 0.7rem;
    color: ${theme.colors.textMuted};
    margin-top: 0.2rem;
    white-space: nowrap;
  }
`;

function SimuladosAluno({ anoMatriculado }) {
  const authAxios = useContext(AuthContext);
  const [simulados, setSimulados] = useState([]);
  const [materiaFiltro, setMateriaFiltro] = useState('Todas');
  const [arquivo, setArquivo] = useState(null);
  const [simuladoSelecionado, setSimuladoSelecionado] = useState('');

  const carregar = async () => {
    try {
      const res = await authAxios.get(`${API_URL}/simulados/aluno`, {
        params: { ano: anoMatriculado, materia: materiaFiltro !== 'Todas' ? materiaFiltro : undefined },
      });
      setSimulados(res.data || []);
    } catch {
      setSimulados([]);
    }
  };

  useEffect(() => {
    carregar();
  }, [anoMatriculado, materiaFiltro, authAxios]);

  const enviarGabarito = async (e) => {
    e.preventDefault();
    if (!arquivo || !simuladoSelecionado) return;

    const formData = new FormData();
    formData.append('gabarito', arquivo);
    formData.append('simuladoId', simuladoSelecionado);
    formData.append('ano', anoMatriculado);

    try {
      await authAxios.post(`${API_URL}/simulados/corrigir`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('Gabarito enviado! A correção foi processada.');
      setArquivo(null);
      carregar();
    } catch {
      alert('Não foi possível processar o gabarito.');
    }
  };

  const dadosFiltrados = simulados.filter(
    (s) => materiaFiltro === 'Todas' || s.materia === materiaFiltro
  );

  return (
    <Box>
      <h2 style={{ color: theme.colors.primary, marginTop: 0 }}>
        Simulados — {anoMatriculado}
      </h2>

      <Filtro value={materiaFiltro} onChange={(e) => setMateriaFiltro(e.target.value)}>
        <option value="Todas">Todas as matérias</option>
        <option value="Matemática">Matemática</option>
        <option value="Português">Português</option>
        <option value="Biologia">Biologia</option>
        <option value="História">História</option>
        <option value="Geografia">Geografia</option>
        <option value="Física">Física</option>
        <option value="Química">Química</option>
      </Filtro>

      <UploadArea onSubmit={enviarGabarito}>
        <select value={simuladoSelecionado} onChange={(e) => setSimuladoSelecionado(e.target.value)} required>
          <option value="">Selecione o simulado</option>
          {simulados.map((s) => (
            <option key={s._id} value={s._id}>{s.titulo}</option>
          ))}
        </select>
        <input type="file" accept="image/*" onChange={(e) => setArquivo(e.target.files[0])} required />
        <button type="submit">Enviar gabarito</button>
      </UploadArea>

      <h3>Evolução das notas</h3>
      <Grafico>
        {dadosFiltrados.map((s) => (
          <Barra key={s._id} $altura={Math.min(100, (s.nota / s.notaMaxima) * 100)}>
            <div className="barra" />
            <span className="rotulo">{s.titulo.slice(0, 8)}</span>
          </Barra>
        ))}
      </Grafico>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {dadosFiltrados.map((s) => (
          <li key={s._id} style={{ padding: '0.5rem 0', borderBottom: `1px solid ${theme.colors.border}` }}>
            <strong>{s.titulo}</strong> — {s.materia} — Nota: {s.nota}/{s.notaMaxima}
          </li>
        ))}
      </ul>
    </Box>
  );
}

export default SimuladosAluno;