import { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import LoginButton from '../LoginButton';
import { NavLink as Link, useLocation } from "react-router-dom";

const MenuHambContainer = styled.div`
  display: flex;
  position: relative;
  flex-direction: column;
  justify-content: center;
  height: 40px;
  width: auto;
  padding: 0 20px;
  right: 0;
`

const HamburguerButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
  width: 54px;
  height: 45px;

  &:focus {
    outline: none;
  }

  div {
    width: 34px;
    height: 4px;
    border-radius: 2px;
    background-color: #000000;
  }

  div:nth-child(1) {
    transform: ${({ $active }) => ($active ? "translate(0, 10px)" : "translate(0, 0)")};
    transition: transform 0.9s ease;
  }

  div:nth-child(2) {
    opacity: ${({ $active }) => ($active ? "0.0" : "1.0")};
    transition: opacity 0.9s ease;
  }

  div:nth-child(3) {
    transform: ${({ $active }) => ($active ? "translate(0, -10px)" : "translate(0, 0)")};
    transition: transform 0.9s ease;
  }
`

const MenuList = styled.ul`
  background-color: #A8D46A;
  list-style: none;
  width: auto;
  padding: 0 44px 30px 44px;
  position: absolute;
  top: 80%;
  opacity: ${({ $active }) => ($active ? "1" : "0")};
  transform: translateY(${({ $active }) => ($active ? "0" : "-10px")});
  display: ${({ $active }) => ($active ? 'inline' : 'none')};
  transition: opacity 0.9s ease, transform 0.9s ease;
  z-index: 10;
  flex-direction: column;
  color: white;
  right: 0;
`

const NavigationItem = styled(Link)`
  display: flex;
  font-size: 20px;
  color: white;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
`

function Menu(props) {
  const [active, setMode] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);

  const toggleisActive = () => {
    setMode(!active);
  }

  // Solução 2 — fecha o menu sempre que a rota mudar
  useEffect(() => {
    setMode(false);
  }, [location.pathname]);

  // Solução 3 — fecha o menu ao clicar fora dele
  useEffect(() => {
    function handleClickFora(e) {
      if (active && menuRef.current && !menuRef.current.contains(e.target)) {
        setMode(false);
      }
    }

    document.addEventListener('mousedown', handleClickFora);
    document.addEventListener('touchstart', handleClickFora);

    return () => {
      document.removeEventListener('mousedown', handleClickFora);
      document.removeEventListener('touchstart', handleClickFora);
    };
  }, [active]);

  const itensNavigation = props.itensNavigation;

  return (
    <MenuHambContainer ref={menuRef}>
      <HamburguerButton $active={active} onClick={toggleisActive}>
        <div/>
        <div/>
        <div/>
      </HamburguerButton>
      <MenuList $active={active}>
        {
          itensNavigation.map( item => (
            <NavigationItem
              to={item.pagina}
              $activeStyle
              key={item.id}
              onClick={() => setMode(false)}
            >
              <p>{item.texto}</p>
            </NavigationItem>
          ))
        }
        <LoginButton/>
      </MenuList>
    </MenuHambContainer>
  );
}

export default Menu;