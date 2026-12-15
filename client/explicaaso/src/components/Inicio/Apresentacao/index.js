import LogoExpliCaaso from '../../Head/LogoExpliCaaso';
import styled from 'styled-components';
import svg from '../../../images/background/svgviewer-png-output.png';
import background from '../../../images/background/IP_USP.png';
import { useNavigate } from 'react-router-dom';

const ApresentacaoContainer = styled.div`
  position: relative;               /* <- corrige o posicionamento do BlurredDiv */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;                /* <- min-height em vez de height fixo */
  height: 100dvh;                   /* <- dvh lida com barra de endereço mobile */
  overflow: hidden;
  padding: 24px;
  box-sizing: border-box;
`;

const Titulos = styled.div`
  text-align: center;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Container = styled.div`
  width: 100%;
  height: 100vh;
  background-color: black;
  position: relative;
  display: inline-block;
  background-image: url(${background});
  background-size: cover;
  background-position: center;
`;

const ImgSvd = styled.img`
  width: 80%;
`;

const TextOverImage = styled.div`
  position: absolute;
  top: 33%;
  left: 23%;
  transform: translate(-50%, -50%);
  color: black;
  font-size: 3vw;
  font-family: "Crete Round";
  cursor: default;
`;

const TextOverImage2 = styled.div`
  position: absolute;
  top: 48%;
  left: 23%;
  transform: translate(-50%, -50%);
  color: #2E6B6B;
  font-size: 4.5vw;
  font-family: "Mochiy Pop One";
  cursor: default;
`;

const ImageWithTextContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-content: center;
  justify-content: center;
`;

const StyledButton = styled.button`
  position: absolute;
  top: 70%;
  left: 22%;
  width: 10vw;
  transform: translate(-50%, -50%);
  padding: 10px 20px;
  font-size: 1vw;
  color: #FAFAF5;
  font-weight: 400;
  background-color: #2E6B6B;
  border: none;
  border-radius: 30%;
  cursor: pointer;
  font-family: "Crete Round";

  &:hover {
    color: white;
  }
`;

const StyledButtonMobile = styled.button`
  margin-top: 24px;
  padding: 12px 32px;
  font-size: 16px;
  color: #FAFAF5;
  font-weight: 600;
  background-color: #2E6B6B;
  border: none;
  border-radius: 24px;
  cursor: pointer;
  font-family: "Crete Round";
  z-index: 2;

  &:hover {
    background-color: #1f4d4d;
  }
`;

const BlurredDiv = styled.div`
  position: absolute;
  inset: 0; 
  background-image: url(${background});
  background-size: cover;
  background-position: center;
  filter: blur(5px);
  z-index: 0;
  /* Escurece a imagem para garantir contraste do texto branco */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.45); /* <- ajuste a opacidade conforme necessário */
  }
`;

const TituloMobile = styled.p`
  margin: 0;
  color: white;                     /* agora com contraste garantido pelo overlay */
  font-size: clamp(2.5rem, 12vw, 5rem); /* <- responsivo, não estoura em telas pequenas */
  font-family: "Crete Round";
  z-index: 2;
  line-height: 1.05;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6); /* <- reforça legibilidade */
`;

function Apresentacao(props) {
  const navigate = useNavigate();
  const botaoNavegacao = () => {
    navigate('/pagina-sobre-nos');
  };

  return (
    <div>
      {!props.isMobile && (
        <Container>
          <ImageWithTextContainer>
            <ImgSvd src={svg} alt="naosei" />
            <TextOverImage>Cursinho da</TextOverImage>
            <TextOverImage2>Psico</TextOverImage2>
            <StyledButton onClick={botaoNavegacao}>Saiba mais</StyledButton>
          </ImageWithTextContainer>
        </Container>
      )}
      {props.isMobile && (
        <ApresentacaoContainer>
          <BlurredDiv />
          <Titulos>
            <TituloMobile>Cursinho da</TituloMobile>
            <TituloMobile>Psico</TituloMobile>
          </Titulos>
          <LogoExpliCaaso size="180px" />
          <StyledButtonMobile onClick={botaoNavegacao}>Saiba mais</StyledButtonMobile>
        </ApresentacaoContainer>
      )}
    </div>
  );
}

export default Apresentacao;