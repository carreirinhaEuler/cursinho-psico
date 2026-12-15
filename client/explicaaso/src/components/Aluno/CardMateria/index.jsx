// src/components/Aluno/Materias/index.jsx
import styled from 'styled-components';
import { theme } from '../../../styles/theme';

const TituloMateria = styled.h1`
  font-size: 1.15rem;
  line-height: 1.2em;
  color: ${theme.colors.primary};
  font-family: ${theme.fonts.title};
  margin: 0.6rem 0 0.2rem 0;
  text-align: center;
`;

const CardInfo = styled.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  padding: 0 1rem 1rem 1rem;
  line-height: 1.4em;
  width: 100%;
  box-sizing: border-box;
`;

const CardFrentes = styled.p`
  font-size: ${({ $fontSize }) => $fontSize || '0.85rem'};
  color: ${theme.colors.textMuted};
  text-align: center;
  margin: 0;
`;

const Card = styled.li`
  width: ${({ $isMobile }) => ($isMobile ? '100%' : '260px')};
  min-height: 240px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  background-color: ${theme.colors.surface};
  border-radius: ${theme.radii.lg};
  border-left: 6px solid ${theme.colors.secondary};
  box-shadow: ${theme.shadows.sm};
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  font-family: ${theme.fonts.body};
  overflow: hidden;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${theme.shadows.md};
  }
`;

const ImgCard = styled.img`
  width: 100%;
  height: 130px;
  border-radius: ${theme.radii.lg} ${theme.radii.lg} 0 0;
  object-fit: cover;
  background-color: #f0f0f0;
`;

function CardMateria(props) {
  const f = (props.frentes || []).map((frt) => frt.nomeFrente).join(' | ');

  return (
    <Card $isMobile={props.isMobile}>
      <ImgCard src={props.imgSrc} alt={props.materia} />
      <TituloMateria>{props.materia}</TituloMateria>
      <CardInfo>
        <CardFrentes $fontSize={props.fontesSize}>{f}</CardFrentes>
      </CardInfo>
    </Card>
  );
}

export default CardMateria;