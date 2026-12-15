// src/pages/PaginaAluno.js
import React, { useState, useEffect, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../App';
import { API_URL } from '../services/api';
import { theme } from '../styles/theme';
import Informacao from '../components/Aluno/Informacao';
import imgPerfil from '../images/logos/perfil.jpg';
import ContainerMateria from '../components/Aluno/Materias';
import PerfilAluno from '../components/Aluno/Perfil';
import GEsAluno from '../components/Aluno/GEs';
import SimuladosAluno from '../components/Aluno/Simulados';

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

function PaginaAluno({ isMobile }) {
  const authAxios = useContext(AuthContext);
  const [anoMatriculado, setAnoMatriculado] = useState(null);
  const [abaAtiva, setAbaAtiva] = useState('materias');

  useEffect(() => {
    const buscarAno = async () => {
      try {
        const res = await authAxios.get(`${API_URL}/matricula/meu-ano`);
        setAnoMatriculado(res.data.anoInteresse);
      } catch {
        setAnoMatriculado(new Date().getFullYear());
      }
    };
    buscarAno();
  }, [authAxios]);

  const botoes = [
    { key: 'materias', titulo: 'Matérias' },
    { key: 'simulados', titulo: 'Simulados' },
    { key: 'ges', titulo: 'GEs' },
    { key: 'perfil', titulo: 'Meu Perfil' },
  ];

  const renderContent = () => {
    if (!anoMatriculado) return <p>Carregando dados do aluno...</p>;

    switch (abaAtiva) {
      case 'materias':
        return <ContainerMateria isMobile={isMobile} ano={anoMatriculado} />;
      case 'simulados':
        return <SimuladosAluno anoMatriculado={anoMatriculado} />;
      case 'ges':
        return <GEsAluno anoMatriculado={anoMatriculado} />;
      case 'perfil':
        return <PerfilAluno anoMatriculado={anoMatriculado} />;
      default:
        return null;
    }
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

export default PaginaAluno;