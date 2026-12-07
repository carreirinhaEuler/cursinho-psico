// client/explicaaso/src/components/Professor/SimuladosProfessor/index.js
import styled from 'styled-components';

const Container = styled.div`
  width: 100%;
  padding: 40px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Titulo = styled.h1`
  color: #322D2A;
  font-size: 28px;
  font-weight: 700;
  margin: 0;
`;

const CardVazio = styled.div`
  background: #FFFFFF;
  border: 2px dashed #E5DAD2;
  border-radius: 12px;
  padding: 48px 24px;
  text-align: center;
  color: #5C5551;
  font-size: 16px;
`;

function SimuladosProfessor({ isMobile }) {
  return (
    <Container $isMobile={isMobile}>
      <Titulo>Desempenho das Turmas</Titulo>
      <CardVazio>
        📊 Em breve: aqui você verá o desempenho das suas turmas por matéria.
      </CardVazio>
    </Container>
  );
}

export default SimuladosProfessor;