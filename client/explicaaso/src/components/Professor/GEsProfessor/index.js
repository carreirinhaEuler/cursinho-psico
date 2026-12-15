// client/explicaaso/src/components/Professor/GEsProfessor/index.js
import React, { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../../../App';
import { API_URL } from '../../../services/api';
import { theme } from '../../../styles/theme';

const Card = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.radii.lg};
  padding: 1.5rem;
  box-shadow: ${theme.shadows.sm};
  border-left: 6px solid ${theme.colors.secondary};
`;

const Titulo = styled.h2`
  color: ${theme.colors.primary};
  font-family: ${theme.fonts.title};
  margin-top: 0;
`;

const Lista = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

const Item = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.7rem 0.9rem;
  border: 1px solid ${({ $selecionado }) =>
    $selecionado ? theme.colors.secondary : theme.colors.border};
  background: ${({ $selecionado }) => ($selecionado ? '#f1f8ed' : '#fff')};
  border-radius: ${theme.radii.md};
  font-size: 0.9rem;
  flex-wrap: wrap;
`;

const Botao = styled.button`
  background: ${({ $ativo }) => ($ativo ? theme.colors.primary : theme.colors.beige)};
  color: ${({ $ativo }) => ($ativo ? '#fff' : theme.colors.primary)};
  border: none;
  border-radius: ${theme.radii.sm};
  padding: 0.4rem 0.8rem;
  font-weight: 600;
  cursor: pointer;
`;

function GEsProfessor({ ano }) {
  const authAxios = useContext(AuthContext);
  const [gesDisponiveis, setGesDisponiveis] = useState([]);
  const [selecionados, setSelecionados] = useState([]);

  useEffect(() => {
    const carregar = async () => {
      try {
        const [todosRes, meusRes] = await Promise.all([
          authAxios.get(`${API_URL}/ges/list`, { params: { ano } }),
          authAxios.get(`${API_URL}/ges/professor`, { params: { ano } }),
        ]);
        setGesDisponiveis(todosRes.data || []);
        setSelecionados((meusRes.data || []).map((g) => g._id));
      } catch {
        setGesDisponiveis([]);
      }
    };
    carregar();
  }, [ano, authAxios]);

  const toggleGE = async (id) => {
    const jaSelecionado = selecionados.includes(id);
    const novos = jaSelecionado
      ? selecionados.filter((x) => x !== id)
      : [...selecionados, id];

    setSelecionados(novos);

    try {
      await authAxios.put(`${API_URL}/ges/professor`, { ano, gesIds: novos });
    } catch {
      alert('Não foi possível salvar a seleção de GEs.');
    }
  };

  return (
    <Card>
      <Titulo>Grupos de Estudo (GEs) — {ano}</Titulo>
      <p style={{ fontSize: '0.85rem', color: theme.colors.textMuted }}>
        Selecione abaixo os GEs criados pela administração que deseja acompanhar com suas turmas.
      </p>

      {gesDisponiveis.length === 0 ? (
        <p style={{ color: theme.colors.textMuted }}>Nenhum GE cadastrado pelo ADM para {ano}.</p>
      ) : (
        <Lista>
          {gesDisponiveis.map((g) => {
            const ativo = selecionados.includes(g._id);
            return (
              <Item key={g._id} $selecionado={ativo}>
                <span>
                  <strong>{g.materia}</strong> — {g.titulo}
                </span>
                <Botao $ativo={ativo} onClick={() => toggleGE(g._id)}>
                  {ativo ? 'Selecionado' : 'Selecionar'}
                </Botao>
              </Item>
            );
          })}
        </Lista>
      )}
    </Card>
  );
}

export default GEsProfessor;