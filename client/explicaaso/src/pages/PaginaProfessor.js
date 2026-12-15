// src/pages/PaginaProfessor.js
import React, { useState, useEffect, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../App';
import { API_URL } from '../services/api';
import { theme } from '../styles/theme';
import Informacao from '../components/Aluno/Informacao';
import imgPerfil from '../images/logos/perfil.jpg';
import PerfilProfessor from '../components/Professor/PerfilProfessor';
import SimuladosProfessor from '../components/Professor/SimuladosProfessor';
import GEsProfessor from '../components/Professor/GEsProfessor';

const Page = styled.div`
  width: 100%;
  min-height: 100vh;
  background: ${theme.colors.background};
  padding: ${theme.spacing.xl} ${theme.spacing.md};
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Content = styled.div`
  width: 100%;
  max-width: 1200px;
`;

const DisciplinasBox = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.radii.lg};
  padding: 1.5rem;
  box-shadow: ${theme.shadows.sm};
  border-left: 6px solid ${theme.colors.secondary};

  h2 {
    color: ${theme.colors.primary};
    font-family: ${theme.fonts.title};
    margin-top: 0;
  }
`;

const DisciplinaCard = styled.div`
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 0.9rem 1rem;
  margin-bottom: 0.75rem;
  background: ${theme.colors.background};
`;

const Chip = styled.span`
  display: inline-block;
  background: ${theme.colors.secondary};
  color: #fff;
  border-radius: 999px;
  padding: 0.2rem 0.6rem;
  font-size: 0.75rem;
  font-weight: 600;
  margin: 0.2rem 0.3rem 0 0;
`;

function PaginaProfessor({ isMobile }) {
  const authAxios = useContext(AuthContext);
  const [abaAtiva, setAbaAtiva] = useState('disciplinas');
  const [disciplinas, setDisciplinas] = useState([]);
  const [ano, setAno] = useState(new Date().getFullYear());

  useEffect(() => {
    const carregar = async () => {
      try {
        const res = await authAxios.get(`${API_URL}/user/perfil-professor`);
        setDisciplinas(res.data.disciplinas || []);
        if (res.data.anoInteresse) setAno(res.data.anoInteresse);
      } catch {
        setDisciplinas([]);
      }
    };
    carregar();
  }, [authAxios]);

  const botoes = [
    { key: 'disciplinas', titulo: 'Disciplinas' },
    { key: 'simulados', titulo: 'Simulados' },
    { key: 'ges', titulo: 'GEs' },
    { key: 'perfil', titulo: 'Meu Perfil' },
  ];

  const renderContent = () => {
    if (abaAtiva === 'disciplinas') {
      return (
        <DisciplinasBox>
          <h2>Minhas Disciplinas e Frentes ({ano})</h2>
          {disciplinas.length === 0 ? (
            <p style={{ color: theme.colors.textMuted }}>
              Você ainda não vinculou disciplinas. Vá em "Meu Perfil" para adicionar.
            </p>
          ) : (
            disciplinas.map((d, idx) => (
              <DisciplinaCard key={idx}>
                <strong style={{ color: theme.colors.primary }}>{d.materia}</strong>
                <div>
                  {(d.frentes || []).map((f) => (
                    <Chip key={f}>{f}</Chip>
                  ))}
                </div>
              </DisciplinaCard>
            ))
          )}
        </DisciplinasBox>
      );
    }
    if (abaAtiva === 'simulados') {
      return <SimuladosProfessor ano={ano} isMobile={isMobile} />;
    }
    if (abaAtiva === 'ges') {
      return <GEsProfessor ano={ano} />;
    }
    if (abaAtiva === 'perfil') {
      return <PerfilProfessor isMobile={isMobile} />;
    }
    return null;
  };

  return (
    <Page>
      <Content>
        <Informacao
          isMobile={isMobile}
          imgPerfil={imgPerfil}
          botoes={botoes}
          abaAtiva={abaAtiva}
          onBotaoClick={setAbaAtiva}
          content={renderContent()}
        />
      </Content>
    </Page>
  );
}

export default PaginaProfessor;