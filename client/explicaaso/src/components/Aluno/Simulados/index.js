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

const UploadArea = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.2rem;
  align-items: center;

  select, input[type="file"] {
    padding: 0.5rem;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radii.md};
    background: #fff;
  }

  button {
    background: ${theme.colors.primary};
    color: #fff;
    border: none;
    border-radius: ${theme.radii.md};
    padding: 0.55rem 1.1rem;
    font-weight: 600;
    cursor: pointer;

    &:hover { background: ${theme.colors.primaryDark}; }
  }
`;

const Grafico = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 180px;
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
  min-width: 52px;

  .barra {
    width: 28px;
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

  .valor {
    font-size: 0.7rem;
    font-weight: 700;
    color: ${theme.colors.primary};
  }
`;

const ItemLista = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.7rem 0;
  border-bottom: 1px solid ${theme.colors.border};
  font-size: 0.9rem;
  flex-wrap: wrap;

  a {
    color: ${theme.colors.primary};
    font-weight: 600;
    text-decoration: none;
    margin-right: 0.6rem;
    font-size: 0.8rem;
  }
`;

function SimuladosAluno({ anoMatriculado }) {
  const authAxios = useContext(AuthContext);
  const [simulados, setSimulados] = useState([]);
  const [simuladoSelecionado, setSimuladoSelecionado] = useState('');
  const [arquivo, setArquivo] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const carregar = async () => {
    try {
      const res = await authAxios.get(`${API_URL}/simulados/aluno`, {
        params: { ano: anoMatriculado },
      });
      setSimulados(res.data || []);
    } catch {
      setSimulados([]);
    }
  };

  useEffect(() => {
    carregar();
  }, [anoMatriculado, authAxios]);

  const enviarGabarito = async (e) => {
    e.preventDefault();
    if (!arquivo || !simuladoSelecionado) {
      return alert('Selecione o simulado e envie a foto do gabarito.');
    }

    setEnviando(true);
    const formData = new FormData();
    formData.append('gabarito', arquivo);
    formData.append('simuladoId', simuladoSelecionado);
    formData.append('ano', anoMatriculado);

    try {
      const res = await authAxios.post(`${API_URL}/simulados/corrigir`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert(
        `Gabarito corrigido! Nota: ${res.data.resultado.nota}/${res.data.resultado.notaMaxima}`
      );
      setArquivo(null);
      carregar();
    } catch (err) {
      console.error(err);
      alert('Erro ao enviar/corrigir o gabarito.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Box>
      <h2 style={{ color: theme.colors.primary, marginTop: 0 }}>
        Simulados — {anoMatriculado}
      </h2>

      <UploadArea onSubmit={enviarGabarito}>
        <select
          value={simuladoSelecionado}
          onChange={(e) => setSimuladoSelecionado(e.target.value)}
          required
        >
          <option value="">Selecione o simulado</option>
          {simulados.map((s) => (
            <option key={s._id} value={s._id}>
              {s.titulo}
            </option>
          ))}
        </select>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setArquivo(e.target.files[0])}
          required
        />

        <button type="submit" disabled={enviando}>
          {enviando ? 'Corrigindo...' : 'Enviar gabarito'}
        </button>
      </UploadArea>

      <h3>Evolução das notas</h3>
      <Grafico>
        {simulados
          .filter((s) => s.nota > 0)
          .map((s) => (
            <Barra
              key={s._id}
              $altura={Math.min(100, (s.nota / s.notaMaxima) * 100)}
            >
              <span className="valor">{s.nota}</span>
              <div className="barra" />
              <span className="rotulo">{s.titulo.slice(0, 10)}</span>
            </Barra>
          ))}
      </Grafico>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {simulados.map((s) => (
          <ItemLista key={s._id}>
            <div>
              <strong>{s.titulo}</strong> — Nota: {s.nota}/{s.notaMaxima}
              <div style={{ marginTop: '0.25rem' }}>
                {s.arquivoProvaUrl && (
                  <a
                    href={`${API_URL}${s.arquivoProvaUrl}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Baixar Prova
                  </a>
                )}
                {s.arquivoGabaritoUrl && (
                  <a
                    href={`${API_URL}${s.arquivoGabaritoUrl}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Gabarito Comentado
                  </a>
                )}
              </div>
            </div>
          </ItemLista>
        ))}
      </ul>
    </Box>
  );
}

export default SimuladosAluno;