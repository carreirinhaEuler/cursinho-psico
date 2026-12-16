// src/components/Professor/SimuladosProfessor/index.js
import React, { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../../../App';
import { API_URL } from '../../../services/api';
import { theme } from '../../../styles/theme';

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const Card = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.radii.lg};
  padding: 1.5rem;
  box-shadow: ${theme.shadows.sm};
  border-left: 6px solid ${theme.colors.primary};
`;

const Titulo = styled.h1`
  color: ${theme.colors.primary};
  font-family: ${theme.fonts.title};
  font-size: 1.6rem;
  margin: 0 0 1rem 0;
`;

const Filtro = styled.select`
  padding: 0.5rem;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  margin-bottom: 1rem;
`;

const Grafico = styled.div`
  display: flex;
  gap: 1rem;
  align-items: flex-end;
  height: 220px;
  padding: 1rem;
  background: ${theme.colors.background};
  border-radius: ${theme.radii.md};
  overflow-x: auto;
`;

const GrupoSala = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  min-width: 90px;

  .barras {
    display: flex;
    align-items: flex-end;
    gap: 3px;
    height: 160px;
  }

  .barra {
    width: 10px;
    background: ${theme.colors.secondary};
    border-radius: 3px 3px 0 0;
  }

  .label {
    font-size: 0.75rem;
    font-weight: 600;
    color: ${theme.colors.primary};
  }
`;

const Legenda = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  font-size: 0.75rem;
  margin-top: 0.5rem;

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
  }

  i {
    width: 10px;
    height: 10px;
    background: ${({ $cor }) => $cor};
    display: inline-block;
    border-radius: 2px;
  }
`;

function SimuladosProfessor({ ano }) {
  const authAxios = useContext(AuthContext);
  const [materias, setMaterias] = useState([]);
  const [materiaFiltro, setMateriaFiltro] = useState('');
  const [dados, setDados] = useState({ faixas: [], distribuicao: {} });

  useEffect(() => {
    const carregarMaterias = async () => {
      try {
        const res = await authAxios.get(`${API_URL}/materias/listMat`, {
          params: { ano },
        });
        const lista = res.data || [];
        setMaterias(lista);
        if (lista.length > 0) setMateriaFiltro(lista[0].nome);
      } catch {
        setMaterias([]);
      }
    };
    carregarMaterias();
  }, [ano, authAxios]);

  useEffect(() => {
    if (!materiaFiltro) return;
    const carregarDistribuicao = async () => {
      try {
        const res = await authAxios.get(`${API_URL}/simulados/professor/distribuicao`, {
          params: { ano, materia: materiaFiltro },
        });
        setDados(res.data);
      } catch {
        setDados({ faixas: [], distribuicao: {} });
      }
    };
    carregarDistribuicao();
  }, [ano, materiaFiltro, authAxios]);

  const cores = ['#F5C400', '#A8D1F0', '#F28B82', '#68A84C', '#8C7BB8'];
  const salas = Object.keys(dados.distribuicao || {});

  return (
    <Container>
      <Titulo>Desempenho das Turmas — {ano}</Titulo>

      <Card>
        <label style={{ fontWeight: 600, color: theme.colors.primary }}>
          Matéria:
        </label>{' '}
        <Filtro value={materiaFiltro} onChange={(e) => setMateriaFiltro(e.target.value)}>
          {materias.map((m) => (
            <option key={m._id || m.nome} value={m.nome}>
              {m.nome}
            </option>
          ))}
        </Filtro>

        {salas.length === 0 ? (
          <p style={{ color: theme.colors.textMuted }}>
            Nenhum resultado registrado para {materiaFiltro} em {ano}.
          </p>
        ) : (
          <>
            <Grafico>
              {salas.map((sala) => (
                <GrupoSala key={sala}>
                  <div className="barras">
                    {dados.distribuicao[sala].map((qtd, idx) => (
                      <div
                        key={idx}
                        className="barra"
                        style={{
                          height: `${Math.min(100, qtd * 15)}%`,
                          background: cores[idx % cores.length],
                        }}
                        title={`${dados.faixas[idx]}: ${qtd} alunos`}
                      />
                    ))}
                  </div>
                  <span className="label">{sala}</span>
                </GrupoSala>
              ))}
            </Grafico>

            <Legenda>
              {dados.faixas.map((faixa, idx) => (
                <span key={faixa}>
                  <i style={{ background: cores[idx % cores.length] }} /> {faixa}
                </span>
              ))}
            </Legenda>
          </>
        )}
      </Card>
    </Container>
  );
}

export default SimuladosProfessor;