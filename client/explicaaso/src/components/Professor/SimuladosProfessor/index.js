// client/explicaaso/src/components/Professor/SimuladosProfessor/index.js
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

const CardVazio = styled.div`
  background: ${theme.colors.surface};
  border: 2px dashed ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  padding: 2.5rem 1.5rem;
  text-align: center;
  color: ${theme.colors.textMuted};
  font-size: 0.95rem;
`;

const Tabela = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;

  th, td {
    padding: 0.6rem;
    border-bottom: 1px solid ${theme.colors.border};
    text-align: left;
  }

  th {
    background: ${theme.colors.background};
    color: ${theme.colors.primary};
  }
`;

function SimuladosProfessor({ ano, isMobile }) {
  const authAxios = useContext(AuthContext);
  const [simulados, setSimulados] = useState([]);

  useEffect(() => {
    const carregar = async () => {
      try {
        const res = await authAxios.get(`${API_URL}/simulados/professor`, {
          params: { ano },
        });
        setSimulados(res.data || []);
      } catch {
        setSimulados([]);
      }
    };
    carregar();
  }, [ano, authAxios]);

  return (
    <Container $isMobile={isMobile}>
      <Titulo>Desempenho das Turmas — {ano}</Titulo>

      {simulados.length === 0 ? (
        <CardVazio>
          📊 Nenhum simulado registrado para {ano} ainda. Assim que os alunos enviarem os gabaritos, o desempenho aparecerá aqui.
        </CardVazio>
      ) : (
        <Card>
          <Tabela>
            <thead>
              <tr>
                <th>Simulado</th>
                <th>Matéria</th>
                <th>Média da Turma</th>
                <th>Maior Nota</th>
                <th>Menor Nota</th>
              </tr>
            </thead>
            <tbody>
              {simulados.map((s) => (
                <tr key={s._id}>
                  <td>{s.titulo}</td>
                  <td>{s.materia}</td>
                  <td>{s.media ?? '-'}</td>
                  <td>{s.max ?? '-'}</td>
                  <td>{s.min ?? '-'}</td>
                </tr>
              ))}
            </tbody>
          </Tabela>
        </Card>
      )}
    </Container>
  );
}

export default SimuladosProfessor;