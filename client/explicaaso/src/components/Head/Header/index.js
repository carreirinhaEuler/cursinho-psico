import LogosHeader from '../LogosHeader';
import MenuHamburguer from '../MenuHamburguer';
import NavigationHeader from '../NavigationHeader';
import LoginButton from '../LoginButton';
import Barrinha from '../Barrinha';
import styled from 'styled-components';
import { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const ContainerPag = styled.div`
    width: 100%;
    margin: 0;
`

const HeaderContainer = styled.div`
    display: flex;
    background-color: #68A84C;
    width: 100%;
    height: ${({$isMobile}) => ($isMobile ? "78px" : "90px")};
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding: 0 24px;
    box-sizing: border-box;
    font-size: 20px;
    margin: 0;
`

// Mapa de rotas por tipo de usuário.
const ROTAS_POR_TIPO = {
    aluno:         { id: 5, texto: "Página do Aluno",          pagina: '/pagina-aluno' },
    professor:     { id: 6, texto: "Página do Professor",      pagina: '/pagina-professor' },
    administrador: { id: 7, texto: "Página do Administrador",  pagina: '/pagina-administrador' },
};

const IDS_DINAMICOS = [5, 6, 7];

function Header(props) {
    const [itensNavigation, setItensNavigation] = useState([
        { id: 0, texto: "Início", pagina: '/' },
        { id: 1, texto: "Sobre nós", pagina: '/pagina-sobre-nos' },
        { id: 2, texto: "Contato", pagina: '/pagina-contato' },
        { id: 3, texto: "Notícias", pagina: '/pagina-noticias' },
        { id: 4, texto: "Calendário", pagina: '/pagina-calendario' }
    ]);

    useEffect(() => {
        function logicaToken() {
            // 1) Remove qualquer item dinâmico antes de recalcular
            setItensNavigation(prevItens =>
                prevItens.filter(item => !IDS_DINAMICOS.includes(item.id))
            );

            const token = localStorage.getItem("token");
            if (!token) return;

            try {
                const decoded = jwtDecode(token);

                // Ajuste o campo conforme o payload do seu token:
                const tipo = decoded.role || decoded.tipo || decoded.perfil;

                const chave = typeof tipo === 'string' ? tipo.toLowerCase() : null;
                const itemDinamico = ROTAS_POR_TIPO[chave];

                if (itemDinamico) {
                    setItensNavigation(prevItens => {
                        if (!prevItens.some(item => item.id === itemDinamico.id)) {
                            return [...prevItens, itemDinamico];
                        }
                        return prevItens;
                    });
                }
            } catch (err) {
                console.error("Token inválido:", err);
                localStorage.removeItem("token");
            }
        }

        logicaToken();

        window.addEventListener("storage", logicaToken);
        window.addEventListener("tokenChanged", logicaToken);

        return () => {
            window.removeEventListener("storage", logicaToken);
            window.removeEventListener("tokenChanged", logicaToken);
        };
    }, []);

    return (
        <ContainerPag>
            <HeaderContainer $isMobile={props.isMobile}>
                <LogosHeader $isMobile={props.isMobile} isMobile={props.isMobile}/>

                {props.isMobile && <MenuHamburguer itensNavigation={itensNavigation}/>}
                {!props.isMobile && <NavigationHeader itensNavigation={itensNavigation}/>}
                {!props.isMobile && <LoginButton/>}
            </HeaderContainer>
            <Barrinha/>
        </ContainerPag>
    );
}

export default Header;