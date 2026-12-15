// client/src/components/Administrador/Info/index.js
import styled from 'styled-components';
import SideBar from '../SideBar';
import PessoaList from '../Gerenciador';
import AdminMaterias from '../Materias';
import React, { useState } from 'react';

const MOBLINFO = styled.div`
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  width: 100%;
`;

const DSKINFO = styled.div`
  display: grid;
  grid-template-columns: 240px 1fr;
  align-items: start;
  gap: 1vw;
  width: 100%;
`;

const Container = styled.div`
  width: 100%;
`;

const EmConstrucao = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 60vh;
  color: #2E6B6B;
  font-size: 1.5rem;
  font-weight: 600;
  text-align: center;
  padding: 2rem;

  span {
    font-size: 1rem;
    font-weight: 400;
    color: #828282;
    margin-top: 0.5rem;
  }
`;

function Informacao(props) {
  const [selectedUsuarios, setSelectedUsuarios] = useState([]);
  const [abaAtiva, setAbaAtiva] = useState('aluno');

  const handleSelectedUsuarios = (usuarios) => {
    setSelectedUsuarios(usuarios);
  };

  const recarregarAbaAtiva = async () => {
    if (typeof props.onRecarregar === 'function') {
      return props.onRecarregar(abaAtiva);
    }
  };

  const handleTrocarAba = (tipo) => {
    setAbaAtiva(tipo);
    setSelectedUsuarios([]);
  };

  const renderConteudo = () => {
    if (abaAtiva === 'aluno' || abaAtiva === 'professor') {
      return (
        <PessoaList
          items={selectedUsuarios}
          onRecarregar={recarregarAbaAtiva}
        />
      );
    }

    if (abaAtiva === 'financeiro') {
      return (
        <EmConstrucao>
          Financeiro
          <span>Em construção — controle de mensalidades, pagamentos e inadimplência.</span>
        </EmConstrucao>
      );
    }

    if (abaAtiva === 'simulado') {
      return (
        <EmConstrucao>
          Simulado
          <span>Em construção — upload de simulados e gabaritos.</span>
        </EmConstrucao>
      );
    }

    if (abaAtiva === 'materias') {
      return <AdminMaterias />;
    }

    return null;
  };

  return (
    <Container>
      {props.isMobile ? (
        <MOBLINFO>
          <SideBar
            isMobile={props.isMobile}
            handleSelectedUsuarios={handleSelectedUsuarios}
            abaAtiva={abaAtiva}
            onTrocarAba={handleTrocarAba}
          />
          {renderConteudo()}
        </MOBLINFO>
      ) : (
        <DSKINFO>
          <SideBar
            isMobile={props.isMobile}
            imgPerfil={props.imgPerfil}
            handleSelectedUsuarios={handleSelectedUsuarios}
            abaAtiva={abaAtiva}
            onTrocarAba={handleTrocarAba}
          />
          {renderConteudo()}
        </DSKINFO>
      )}
    </Container>
  );
}

export default Informacao;