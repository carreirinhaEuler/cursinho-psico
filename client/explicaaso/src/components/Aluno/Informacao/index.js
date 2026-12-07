// client/explicaaso/src/components/Aluno/Informacao/index.js
import styled from 'styled-components';
import SideBar from '../SideBar';
import ContainerMateria from '../Materias';

const Info = styled.div`
  display: ${({ $isMobile }) => ($isMobile ? 'flex' : 'grid')};
  flex-direction: ${({ $isMobile }) => ($isMobile ? 'column' : 'row')};
  flex-wrap: wrap;
  align-items: ${({ $isMobile }) => ($isMobile ? 'right' : 'stretch')};
  justify-content: ${({ $isMobile }) => ($isMobile ? 'right' : 'flex-start')};
  grid-template-columns: ${({ $isMobile }) =>
    $isMobile ? 'none' : '1fr 8fr'};
  gap: ${({ $isMobile }) => ($isMobile ? '0' : '2%')};
  overflow: auto;
  min-height: 100%;
  width: 100%;
`;

const Container = styled.div`
  width: 100%;
`;

function Informacao({ isMobile, imgPerfil, botoes, content, onBotaoClick, abaAtiva }) {
  return (
    <Container>
      <Info $isMobile={isMobile}>
        <SideBar
          isMobile={isMobile}
          imgPerfil={imgPerfil}
          botoes={botoes}
          onBotaoClick={onBotaoClick}
          abaAtiva={abaAtiva}
        />
        {content ?? <ContainerMateria isMobile={isMobile} />}
      </Info>
    </Container>
  );
}

export default Informacao;