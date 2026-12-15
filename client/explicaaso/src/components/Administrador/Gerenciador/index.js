import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../../../App';
import { API_URL } from '../../../services/api';

const Container = styled.div`
  width: 100%;
`;

const Botao_aprovar = styled.button`
  cursor: pointer;
  color: white;
  transition: background-color 0.3s ease;
  padding: 1rem 1.5rem;
  margin: 1rem;
  background-color: #68A84C;
  border: none;
  border-radius: 0.75rem;
  text-align: center;
  height: 50px;

  &:hover {
    background-color: #56913d;
  }
`;

const Botao_remover = styled.button`
  cursor: pointer;
  color: white;
  transition: color 0.3s ease, background-color 0.3s ease;
  padding: 1rem 1.5rem;
  margin: 1rem;
  background-color: #dc3545;
  border: none;
  border-radius: 0.75rem;
  text-align: center;
  height: 50px;

  &:hover {
    color: white;
    background-color: #c82333;
  }
`;

const CadastroListStyled = styled.ul`
  list-style: none;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: 8px;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  padding: 0 5%;
  box-sizing: border-box;
`;

const CadastroItem = styled.li`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: minmax(30px, auto);
  grid-gap: 10px;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #ccc;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }
`;

const CadastroFormat = styled.span`
  grid-column: 1;
  margin-right: 10px;

  @media (max-width: 768px) {
    margin-right: 0;
    font-size: 0.9rem;
  }
`;

const CadastroSub = styled.span`
  grid-column: 2;
  font-weight: bold;
  margin-right: 10px;
  overflow-wrap: break-word;
  word-break: break-all;

  @media (max-width: 768px) {
    margin-right: 0;
    font-size: 0.9rem;
  }
`;

const Acoes = styled.div`
  grid-column: 3;
  justify-self: end;
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const StatusTag = styled.span`
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  color: #fff;
  margin-left: 0.5rem;
  background-color: ${({ $status }) => {
    if ($status === 'aprovado') return '#68A84C';
    if ($status === 'rejeitado') return '#dc3545';
    return '#6c757d';
  }};
`;

const ConfirmacaoContainer = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: #fff;
  border-top: 6px solid #68A84C;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  z-index: 1000;
  color: #333;
  max-width: 90%;
`;

const ConfirmacaoTitulo = styled.h2`
  color: #2E6B6B;
  font-family: 'Crete Round', serif;
  margin-bottom: 10px;
`;

const ConfirmacaoBotoes = styled.div`
  display: flex;
  justify-content: space-around;
  margin-top: 20px;
  gap: 1rem;
`;

const BotaoConfirmacao = styled.button`
  color: ${({ $cancelar }) => ($cancelar ? '#2E6B6B' : 'white')};
  background-color: ${({ $cancelar }) => ($cancelar ? '#F2E8D5' : '#dc3545')};
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  border-radius: 8px;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${({ $cancelar }) => ($cancelar ? '#e6d8bd' : '#c82333')};
  }

  @media (max-width: 600px) {
    padding: 7px 14px;
    width: 45%;
    align-self: center;
  }
`;

const PessoaList = ({ items }) => {
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [usuarioParaDeletar, setUsuarioParaDeletar] = useState(null);
  const authAxios = useContext(AuthContext);

  const Confirmacao = (usuario) => {
    setUsuarioParaDeletar(usuario);
    setMostrarConfirmacao(true);
  };

  const confirmarDelecao = async () => {
    try {
      const response = await authAxios.delete(
        `${API_URL}/user/delete/${usuarioParaDeletar._id}`
      );
      if (response.status === 200) {
        window.location.reload();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const cancelarDelecao = () => {
    setMostrarConfirmacao(false);
    setUsuarioParaDeletar(null);
  };

  const aprovarProfessor = async (id) => {
    try {
      const response = await authAxios.patch(
        `${API_URL}/user/aprovarProfessor/${id}`,
        { status: 'aprovado' }
      );
      if (response.status === 200) {
        window.location.reload();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Container>
      <CadastroListStyled>
        {items.map((item, index) => (
          <CadastroItem key={item._id || index}>
            <CadastroFormat>
              {item.nome} {item.sobrenome}
              {item.tipo === 'professor' && (
                <StatusTag $status={item.statusProfessor}>
                  {item.statusProfessor}
                </StatusTag>
              )}
            </CadastroFormat>
            <CadastroSub style={{ gridColumn: '2 / 3', marginLeft: '30px' }}>
              {item.email}
            </CadastroSub>
            <Acoes>
              {item.tipo === 'professor' && item.statusProfessor !== 'aprovado' && (
                <Botao_aprovar onClick={() => aprovarProfessor(item._id)}>
                  Aprovar
                </Botao_aprovar>
              )}
              <Botao_remover onClick={() => Confirmacao(item)}>
                Remover
              </Botao_remover>
            </Acoes>
          </CadastroItem>
        ))}
      </CadastroListStyled>

      {mostrarConfirmacao && (
        <ConfirmacaoContainer>
          <ConfirmacaoTitulo>Confirmar Exclusão</ConfirmacaoTitulo>
          <p>
            Tem certeza de que deseja excluir {usuarioParaDeletar?.nome}{' '}
            {usuarioParaDeletar?.sobrenome}?
          </p>
          <ConfirmacaoBotoes>
            <BotaoConfirmacao $cancelar onClick={cancelarDelecao}>
              Cancelar
            </BotaoConfirmacao>
            <BotaoConfirmacao onClick={confirmarDelecao}>
              Excluir
            </BotaoConfirmacao>
          </ConfirmacaoBotoes>
        </ConfirmacaoContainer>
      )}
    </Container>
  );
};

export default PessoaList;