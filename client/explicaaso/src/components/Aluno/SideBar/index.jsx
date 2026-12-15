// src/components/Aluno/SideBar/index.jsx
import styled from "styled-components";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { theme } from "../../../styles/theme";

const Container = styled.div`
  display: flex;
  width: 100%;
  background-color: transparent;
`;

const ContainerSide = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  min-width: 190px;
  padding: 1.5rem 1rem;
  background-color: ${theme.colors.surface};
  color: ${theme.colors.text};
  box-shadow: ${theme.shadows.sm};
  border-radius: ${theme.radii.lg};
  border: 1px solid ${theme.colors.border};
`;

const ContainerPerfil = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
`;

const ImgPerfil = styled.img`
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 50%;
  margin-bottom: 0.6rem;
  border: 3px solid ${theme.colors.secondary};
  object-fit: cover;
`;

const Nome = styled.h2`
  color: ${theme.colors.primary};
  font-size: 1.1rem;
  margin: 0;
  font-family: ${theme.fonts.title};
  text-align: center;
`;

const ContainerBotao = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  width: 100%;
  gap: 0.6rem;
`;

const Botao = styled.button`
  cursor: pointer;
  width: 100%;
  transition: all 0.2s ease;
  padding: 0.7rem 1rem;
  border-radius: ${theme.radii.md};
  text-align: center;
  font-weight: 600;
  font-size: 0.9rem;
  border: 1px solid ${({ $ativo }) => ($ativo ? theme.colors.primary : theme.colors.border)};
  color: ${({ $ativo }) => ($ativo ? "#fff" : theme.colors.primary)};
  background-color: ${({ $ativo }) => ($ativo ? theme.colors.primary : theme.colors.beige)};

  &:hover {
    background-color: ${({ $ativo }) => ($ativo ? theme.colors.primaryDark : "#e6d8bd")};
  }
`;

function SideBar(props) {
  const [userName, setUserName] = useState("Carregando...");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        setUserName(decodedToken.nome || "Usuário");
      } catch {
        setUserName("Usuário");
      }
    } else {
      setUserName("Usuário");
    }
  }, []);

  const listaBotoes = props.botoes?.map((botao, index) => {
    if (botao.key) {
      return (
        <Botao
          key={botao.key}
          onClick={() => props.onBotaoClick?.(botao.key)}
          $ativo={props.abaAtiva === botao.key}
        >
          {botao.titulo}
        </Botao>
      );
    }

    return (
      <Link key={index} to={botao.link} style={{ textDecoration: 'none' }}>
        <Botao $ativo={false}>{botao.titulo}</Botao>
      </Link>
    );
  });

  return (
    <Container>
      <ContainerSide>
        {!props.isMobile && (
          <ContainerPerfil>
            <ImgPerfil src={props.imgPerfil} alt="Perfil" />
            <Nome>{userName}</Nome>
          </ContainerPerfil>
        )}
        <ContainerBotao>{listaBotoes}</ContainerBotao>
      </ContainerSide>
    </Container>
  );
}

export default SideBar;