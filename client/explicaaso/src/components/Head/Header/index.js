import LogosHeader from '../LogosHeader';
import MenuHamburguer from '../MenuHamburguer';
import NavigationHeader from '../NavigationHeader';
import LoginButton from '../LoginButton';
import Barrinha from '../Barrinha';
import styled from 'styled-components';
import { useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useEffect } from 'react';

const ContainerPag = styled.div`
    width: 100%;
    margin: 0;
`

const HeaderContainer = styled.div`
    display: flex;
    background-color: #A73D4F;
    width: 100%;
    height: ${({$isMobile}) => ($isMobile ? "78px" : "90px")};
    align-items: center;
    justify-content: space-between;
    font-size: 20px;
    margin: 0;
`

function Header(props) {
    // Header define os itens de navegação com IDs associados para
    // serem utilizados no menu hamburguer e na barra de navegação.
    const [itensNavigation, setItensNavigation] = useState([
        { id: 0, texto: "Início", pagina: '/' },
        { id: 1, texto: "Sobre nós", pagina: '/pagina-sobre-nos' },
        { id: 2, texto: "Contato", pagina: '/pagina-contato' },
        { id: 3, texto: "Notícias", pagina: '/pagina-noticias' },
        { id: 4, texto: "Cursinhos populares de SP", pagina: '/pagina-cursinhos-pop-sp' }
    ]);

    useEffect(() => {
        function logicaToken() {
            const token = localStorage.getItem("token");
            if (token) {
                if(jwtDecode(token).tipoUsuario === 'administrador') {
                    // Adiciona 'pagina de usuário' aos itens de navegação:
                    setItensNavigation(prevItens => {
                        if (!prevItens.some(item => item.id === 5)) {
                            return [...prevItens, { id: 5, texto: "Simulados e Matérias", pagina: '/pagina-simulados' }];
                        }
                        return prevItens;
                    });
                    // Adiciona 'pagina de administrador' aos itens de navegação:
                    setItensNavigation(prevItens => {
                        if (!prevItens.some(item => item.id === 6)) {
                            return [...prevItens, { id: 6, texto: "Página do Administrador", pagina: '/pagina-administrador' }];
                        }
                        return prevItens;
                    })
                } else {
                    // Adiciona 'minha página' aos itens de navegação:
                    setItensNavigation(prevItens => {
                        if (!prevItens.some(item => item.id === 5)) {
                            return [...prevItens, { id: 5, texto: "Minha Página", pagina: '/pagina-aluno' }];
                        }
                        return prevItens;
                    });
                }
            } else {
                // Retira os itens de id 5 e 6 dos itens de navegação:
                setItensNavigation(prevItens => prevItens.filter(item => item.id !== 6 && item.id !== 5));
            }
        }

        // Ao carregar a pagina:
        logicaToken();

        // Ouvindo os eventos do token em tempo real:
        window.addEventListener("storage", logicaToken);

        return () => {
            window.removeEventListener("storage", logicaToken);
        };
    }, []);

    return  (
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
