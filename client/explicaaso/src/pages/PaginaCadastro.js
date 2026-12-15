// client/src/pages/PaginaCadastro.jsx
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Container = styled.div`
  display: flex;
  flex-direction: ${({ $isMobile }) => ($isMobile ? 'column' : 'row')};
  gap: 1.5rem;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 1rem;
  background-color: #FAFAF5;
`;

const Opcao = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: ${({ $isMobile }) => ($isMobile ? '100%' : '280px')};
  height: 160px;
  border-radius: 12px;
  background-color: #2E6B6B;
  color: #fff;
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: 600;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  transition: transform 0.2s ease, background-color 0.2s ease;
  border: 2px solid #2E6B6B;

  &:hover {
    background-color: #68A84C;
    border-color: #68A84C;
    transform: translateY(-2px);
  }

  span {
    font-size: 0.85rem;
    font-weight: 400;
    margin-top: 0.5rem;
    opacity: 0.9;
    text-align: center;
    padding: 0 0.5rem;
  }
`;

function PaginaCadastro({ isMobile }) {
  return (
    <Container $isMobile={isMobile}>
      <Opcao to="/cadastro/aluno" $isMobile={isMobile}>
        Sou aluno
        <span>Preencher questionário e entrar na lista de espera</span>
      </Opcao>
      <Opcao to="/cadastro/professor" $isMobile={isMobile}>
        Sou professor
        <span>Cadastrar matéria (sujeito à aprovação)</span>
      </Opcao>
    </Container>
  );
}

export default PaginaCadastro;
