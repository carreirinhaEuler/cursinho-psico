import styled from "styled-components";
import BoxInfo from "../BoxInfo";
import logoCursinho from "../../../images/sobre_nos/cursinho-da-psico - logo.jpg";
import corpoDocente from "../../../images/sobre_nos/corpo-docente.jpg";
import nossasAulas from "../../../images/sobre_nos/nossas-aulas.jpg";
import quemSomos from "../../../images/sobre_nos/quem-somos.jpg";

const ContainerPag = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
`

const LogoContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 30px;
    width: ${({ $isMobile }) => ($isMobile ? '90%' : '70%')};
`

const Logo = styled.img`
    max-width: ${({ $isMobile }) => ($isMobile ? '280px' : '380px')};
    width: 100%;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`

function ContainerInfo(props) {
    return (
        <ContainerPag>
            <LogoContainer $isMobile={props.isMobile}>
                <Logo 
                    src={logoCursinho} 
                    alt="Logo do Cursinho da Psico" 
                    $isMobile={props.isMobile} 
                />
            </LogoContainer>

            <BoxInfo 
                isMobile={props.isMobile}
                imgSrc={quemSomos} 
                imgAlt="Quem somos - Cursinho da Psico"
                titulo="Quem Somos"
                texto="O Cursinho Popular e Pré-Universitário da Psico é um projeto educacional sem fins lucrativos coordenado por estudantes do Instituto de Psicologia (IP) da Universidade de São Paulo (USP) que atende jovens e adultos de baixa renda que desejam ingressar na Universidade. É um espaço que oferece oportunidades para jovens de baixa renda e provenientes da educação pública ingressarem no ensino superior. Além de prepará-los para o vestibular, aborda questões como permanência estudantil, integração universitária e questões sociais."
            />

            <BoxInfo 
                isMobile={props.isMobile}
                imgSrc={nossasAulas} 
                imgAlt="Nossas aulas - Cursinho da Psico"
                titulo="Nossas Aulas"
                texto="Com mais de 60 educadores voluntários, o Cursinho recebe mais de 200 alunos ao longo de 225 dias letivos, oferecendo aulas síncronas e assíncronas, plantões de dúvidas e simulados bimestrais. As aulas abrangem todas as áreas (humanas, exatas e biológicas) e acontecem no período noturno, de segunda a sexta-feira. A secretaria do cursinho funciona na sala 30 do Centro Acadêmico e as aulas acontecem no Bloco B, no Instituto de Psicologia da USP."
            />

            <BoxInfo 
                isMobile={props.isMobile}
                imgSrc={corpoDocente} 
                imgAlt="Corpo docente - Cursinho da Psico"
                titulo="Nosso Projeto Pedagógico"
                texto="Com base no conceito de Pré-Universitário, o Cursinho oferece aos seus alunos uma forma de ensino ampla, que extrapola os limites do vestibular, levando em conta a formação política e cultural dos estudantes. Seus principais objetivos, descritos em seu Projeto Político-Pedagógico, são levar aos jovens e adultos de camadas populares uma extensão dos conhecimentos produzidos pela universidade, aumentar as chances de entrada e permanência desses estudantes nas universidades públicas, bem como oferecer uma formação crítica sobre os deveres e direitos dos cidadãos."
            />

            <BoxInfo 
                isMobile={props.isMobile}
                imgSrc={quemSomos} 
                imgAlt="Contato - Cursinho da Psico"
                titulo="Contato e Atendimento"
                texto={`E-mail: cursinhopsico.secretaria@gmail.com
Site: https://sites.google.com/view/cursinhopsicousp
Telefone: (11) 98846-9393 – Sofia Teruya – Coordenação de matrículas.
Atendimento: de segunda a sexta, das 18h às 22h, ou via WhatsApp, em outros horários.`}
            />
        </ContainerPag>
    );
}

export default ContainerInfo;