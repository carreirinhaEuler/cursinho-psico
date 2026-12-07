import { useState } from 'react';
import styled from 'styled-components';
import Informacao from '../components/Aluno/Informacao';
import ContainerMateria from '../components/Aluno/Materias';
import PerfilProfessor from '../components/Professor/Perfil';
import SimuladosProfessor from '../components/Professor/Simulados';
import imgPerfil from '../images/logos/perfil.jpg';

const ContainerPag = styled.div`
  width: 100%;
  height: 100%;
  background-color: #f8f8f8;
`;

const botoes = [
  { titulo: 'Matérias',   key: 'materias'  },
  { titulo: 'Simulados',  key: 'simulados' },
  { titulo: 'Meu Perfil', key: 'perfil'    },
];

function PaginaProfessor({ isMobile }) {
  const [abaAtiva, setAbaAtiva] = useState('materias');

  const renderConteudo = () => {
    switch (abaAtiva) {
      case 'simulados':
        return <SimuladosProfessor isMobile={isMobile} />;
      case 'perfil':
        return <PerfilProfessor isMobile={isMobile} />;
      case 'materias':
      default:
        return <ContainerMateria isMobile={isMobile} />;
    }
  };

  return (
    <ContainerPag>
      <Informacao
        isMobile={isMobile}
        imgPerfil={imgPerfil}
        botoes={botoes}
        content={renderConteudo()}
        onBotaoClick={(key) => setAbaAtiva(key)}
        abaAtiva={abaAtiva}
      />
    </ContainerPag>
  );
}

export default PaginaProfessor;