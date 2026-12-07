// client/src/components/Administrador/Info/index.js
import styled from 'styled-components';
import SideBar from '../SideBar';
import PessoaList from '../Gerenciador';
import React, { useState } from 'react';

const MOBLINFO = styled.div`
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  width: 100%;
`;

const DSKINFO = styled.div`
  display: grid;
  grid-template-columns: 1fr 8fr;
  flex-wrap: wrap;
  gap: 1vw;
`;

const Container = styled.div`
  width: 100%;
`;

function Informacao(props) {
  const [selectedUsuarios, setSelectedUsuarios] = useState([]);
  const [abaAtiva, setAbaAtiva] = useState('aluno'); // 'aluno' | 'professor'

  const handleSelectedUsuarios = (usuarios) => {
    setSelectedUsuarios(usuarios);
  };

  // Recarrega a lista da aba ativa (usado após aprovar ou deletar)
  const recarregarAbaAtiva = async () => {
    if (typeof props.onRecarregar === 'function') {
      return props.onRecarregar(abaAtiva);
    }
  };

  // Função que o SideBar chama ao clicar em "Alunos" ou "Professores"
  const handleTrocarAba = (tipo) => {
    setAbaAtiva(tipo);
    setSelectedUsuarios([]); // limpa enquanto busca
  };

  const conteudo = (
    <PessoaList
      items={selectedUsuarios}
      onRecarregar={recarregarAbaAtiva}
    />
  );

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
          {conteudo}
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
          {conteudo}
        </DSKINFO>
      )}
    </Container>
  );
}

export default Informacao;