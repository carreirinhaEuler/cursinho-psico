import styled from 'styled-components';
import { CiInstagram, CiMail } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";

const ContainerFormulario = styled.div`
    height: 100%;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
`;

const ButtonContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    margin-top: 2rem;
`;

const ButtonLink = styled.a`
    background-color: ${({ $variant }) => {
        if ($variant === 'instagram') return "#F8BBC8";
        if ($variant === 'whatsapp') return "#25D366";
        return "darkcyan";
    }};
    border: none;
    border-radius: 8px;
    color: #FFFFFF;
    cursor: pointer;
    height: 6rem;
    width: 16rem;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease-in-out, background-color 0.3s ease-in-out;

    &:hover {
        transform: scale(1.05);
    }
`;

const ButtonIcon = styled.div`
    font-size: 2.5rem;
`;

// Número do WhatsApp do cursinho (formato: 55 + DDD + número)
const WHATSAPP_NUMERO = "5511985359005"; // <- TROQUE pelo número real
const WHATSAPP_MENSAGEM = encodeURIComponent(
    "Olá, gostaria de mais informações sobre o Cursinho da Psico"
);
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMERO}?text=${WHATSAPP_MENSAGEM}`;

function Formulario(props) {
    return (
        <ContainerFormulario>
            <ButtonContainer>
                <ButtonLink href="mailto:cursinhopsico.secretaria@gmail.com">
                    <ButtonIcon><CiMail /></ButtonIcon>
                </ButtonLink>
                <ButtonLink
                    href="https://www.instagram.com/cursinhodapsico/"
                    $variant="instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <ButtonIcon><CiInstagram /></ButtonIcon>
                </ButtonLink>
                <ButtonLink
                    href={WHATSAPP_LINK}
                    $variant="whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <ButtonIcon><FaWhatsapp /></ButtonIcon>
                </ButtonLink>
            </ButtonContainer>
        </ContainerFormulario>
    );
}

export default Formulario;
