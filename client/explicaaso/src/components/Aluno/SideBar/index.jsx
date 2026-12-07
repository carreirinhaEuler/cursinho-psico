import styled from "styled-components";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

const ContainerSide = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: ${({ $isMobile }) => ($isMobile ? "20%" : "100%")};
  min-width: 150px;
  padding: 2rem;
  background-color: #f0f0f0;
  color: #333;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 0.5rem;
`;

const Botao = styled.button`
  cursor: pointer;
  width: 115px;
  transition: color 0.3s ease, background-color 0.3s ease;
  padding: 1rem 1.5rem;
  margin: 1rem;
  border: 2px solid darkcyan;
  border-radius: 0.75rem;
  text-align: center;

  color: ${({ $ativo }) => ($ativo ? "#FFFFFF" : "darkcyan")};
  background-color: ${({ $ativo }) => ($ativo ? "#A73D4F" : "#e6f7ff")};
  border-color: ${({ $ativo }) => ($ativo ? "#A73D4F" : "darkcyan")};

  &:hover {
    color: ${({ $ativo }) => ($ativo ? "#FFFFFF" : "#002549")};
    background-color: ${({ $ativo }) => ($ativo ? "#8B2F40" : "#cceeff")};
  }
`;

const ContainerBotao = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
`;

const ImgPerfil = styled.img`
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  margin-bottom: 1rem;
`;

const ContainerPerfil = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 2rem;
`;

const Nome = styled.h1`
  color: #333;
  font-size: 1.5rem;
  margin: 0;
  font-family: "Raleway";
`;

const Container = styled.div`
  display: flex;
  width: 100%;
  background-color: #fff;
`;

function SideBar(props) {
  const [userName, setUserName] = useState("Carregando...");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        setUserName(decodedToken.nome || "Usuário");
      } catch (error) {
        console.error("Erro ao decodificar token:", error);
        setUserName("Erro");
      }
    } else {
      setUserName("Usuário");
    }
  }, []);

  // Modo ROTA (aluno/admin): botão tem .link → usa <Link>
  // Modo ABA (professor): botão tem .key → usa onClick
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
      <Link key={index} to={botao.link}>
        <Botao>{botao.titulo}</Botao>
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
