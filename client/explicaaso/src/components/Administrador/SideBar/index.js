// client/src/components/Administrador/SideBar/index.js
import styled from "styled-components";
import React, { useContext } from "react";
import { AuthContext } from "../../../App";
import Engrenagem from '../../../images/logos/engre.jpg';
import { Link } from 'react-router-dom';

const ContainerSide = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: ${({ $isMobile }) => ($isMobile ? "20%" : "100%")};
  min-width: 150px;
  height: 100vh;
  background-color: #f0f0f0;
  color: #333;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 0.5rem;
  box-sizing: border-box;
  padding: 2rem;

  @media (max-width: 768px) {
    height: auto;
    padding: 1rem;
  }
`;

const Botao = styled.button`
  cursor: pointer;
  transition: color 0.3s ease, background-color 0.3s ease;
  padding: 1rem 1.5rem;
  margin: 1rem;
  border-radius: 0.75rem;
  text-align: center;
  border: 2px solid darkcyan;

  color: ${({ $ativo }) => ($ativo ? '#FFFFFF' : 'darkcyan')};
  background-color: ${({ $ativo }) => ($ativo ? '#A73D4F' : '#e6f7ff')};
  border-color: ${({ $ativo }) => ($ativo ? '#A73D4F' : 'darkcyan')};

  &:hover {
    color: ${({ $ativo }) => ($ativo ? '#FFFFFF' : '#002549')};
    background-color: ${({ $ativo }) => ($ativo ? '#8B2F40' : '#cceeff')};
  }
`;

const Botao_cadastrar = styled.button`
  cursor: pointer;
  color: white;
  transition: color 0.3s ease, background-color 0.3s ease;
  padding: 1rem 1.5rem;
  margin: 1rem;
  background-color: #FFCC00;
  border: none;
  border-radius: 0.75rem;
  text-align: center;
  font-weight: bold;

  &:hover {
    color: #002549;
    background-color: #FFB700;
  }
`;

const ContainerBotao = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: row;
  }
`;

const ImgPerfil = styled.img`
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  margin-bottom: 1rem;
`;

const ConatainerPerfil = styled.div`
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
`;

const Container = styled.div`
  display: flex;
  width: 100%;
  background-color: #fff;
`;

function SideBar(props) {
  const authAxios = useContext(AuthContext);

  const handleButtonClick = async (type) => {
    // avisa o pai qual aba está ativa
    props.onTrocarAba?.(type);

    try {
      const response = await authAxios.get(
        `http://localhost:3003/user/listByTipo?tipoUsuario=${type}`
      );
      if (response.status === 200) {
        props.handleSelectedUsuarios(response.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const abaAtiva = props.abaAtiva;

  return (
    <Container>
      <ContainerSide $isMobile={props.isMobile}>
        {!props.isMobile && (
          <ConatainerPerfil>
            <ImgPerfil src={Engrenagem} alt="Perfil" />
            <Nome>Admin</Nome>
          </ConatainerPerfil>
        )}
        <ContainerBotao>
          <Botao $ativo={abaAtiva === 'aluno'} onClick={() => handleButtonClick('aluno')}>
            Alunos
          </Botao>
          <Botao $ativo={abaAtiva === 'professor'} onClick={() => handleButtonClick('professor')}>
            Professores
          </Botao>
          <Link to="/pagina-administrador/cadastro" style={{ textDecoration: 'none' }}>
            <Botao_cadastrar>Cadastrar</Botao_cadastrar>
          </Link>
        </ContainerBotao>
      </ContainerSide>
    </Container>
  );
}

export default SideBar;