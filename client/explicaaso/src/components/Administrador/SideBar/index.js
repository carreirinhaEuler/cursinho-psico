// client/src/components/Administrador/SideBar/index.js
import styled from "styled-components";
import React, { useContext, useRef, useState, useEffect } from "react";
import { AuthContext } from "../../../App";
import Engrenagem from '../../../images/logos/engre.jpg';
import { Link } from 'react-router-dom';

const ContainerSide = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
  min-height: 100vh;
  background-color: #f0f0f0;
  color: #333;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 0.5rem;
  box-sizing: border-box;
  padding: 2rem 1rem;

  @media (max-width: 768px) {
    min-height: auto;
    padding: 1rem;
  }
`;

const Botao = styled.button`
  cursor: pointer;
  transition: color 0.3s ease, background-color 0.3s ease;
  padding: 1rem 1.5rem;
  margin: 0.5rem 0;
  border-radius: 0.75rem;
  text-align: center;
  border: 2px solid #2E6B6B;
  width: 100%;
  box-sizing: border-box;

  color: ${({ $ativo }) => ($ativo ? '#FFFFFF' : '#2E6B6B')};
  background-color: ${({ $ativo }) => ($ativo ? '#2E6B6B' : '#e6f7ff')};
  border-color: ${({ $ativo }) => ($ativo ? '#2E6B6B' : '#2E6B6B')};

  &:hover {
    color: ${({ $ativo }) => ($ativo ? '#FFFFFF' : '#002549')};
    background-color: ${({ $ativo }) => ($ativo ? '#1f4d4d' : '#cceeff')};
  }
`;

const Botao_cadastrar = styled.button`
  cursor: pointer;
  color: #fff;
  transition: color 0.3s ease, background-color 0.3s ease;
  padding: 1rem 1.5rem;
  margin: 0.5rem 0;
  background-color: #2E6B6B;
  border: none;
  border-radius: 0.75rem;
  text-align: center;
  font-weight: bold;
  width: 100%;
  box-sizing: border-box;

  &:hover {
    background-color: #2E6B6B;
  }
`;

const ContainerBotao = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0.5rem;

    ${Botao}, ${Botao_cadastrar} {
      width: auto;
      flex: 1 1 auto;
    }
  }
`;

const PerfilWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 2rem;
`;

const ImgPerfil = styled.img`
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #2E6B6B;
`;

const TrocarFotoBtn = styled.button`
  margin-top: 0.5rem;
  background: none;
  border: none;
  color: #2E6B6B;
  font-size: 0.75rem;
  cursor: pointer;
  text-decoration: underline;
  padding: 0;

  &:hover {
    color: #1f4d4d;
  }
`;

const Nome = styled.h1`
  color: #333;
  font-size: 1.5rem;
  margin: 0.5rem 0 0 0;
`;

const Container = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  background-color: #fff;
`;

const CadastrarLink = styled(Link)`
  width: 100%;
  text-decoration: none;
`;

function SideBar(props) {
  const authAxios = useContext(AuthContext);
  const fileInputRef = useRef(null);
  const [fotoPreview, setFotoPreview] = useState(null);
  const [enviando, setEnviando] = useState(false);

  // Foto exibida: preview local (após escolher) > prop do pai > padrão
  const fotoExibida = fotoPreview || props.imgPerfil || Engrenagem;

  const handleButtonClick = async (type) => {
    props.onTrocarAba?.(type);

    if (type !== 'aluno' && type !== 'professor') return;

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

  // ✅ Busca inicial: ao montar, carrega os dados da aba já ativa
  useEffect(() => {
    const abaInicial = props.abaAtiva;
    if (abaInicial === 'aluno' || abaInicial === 'professor') {
      // Chama apenas a busca, sem re-disparar onTrocarAba
      (async () => {
        try {
          const response = await authAxios.get(
            `http://localhost:3003/user/listByTipo?tipoUsuario=${abaInicial}`
          );
          if (response.status === 200) {
            props.handleSelectedUsuarios?.(response.data);
          }
        } catch (error) {
          console.error('Erro na busca inicial de usuários:', error);
        }
      })();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // roda só na montagem do SideBar

  const handleEscolherFoto = () => {
    fileInputRef.current?.click();
  };

  const handleFotoSelecionada = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Preview imediato
    const reader = new FileReader();
    reader.onload = (ev) => setFotoPreview(ev.target.result);
    reader.readAsDataURL(file);

    // Upload para o backend
    setEnviando(true);
    try {
      const formData = new FormData();
      formData.append('foto', file);

      const response = await authAxios.post(
        'http://localhost:3003/user/avatar',
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      if (response.status === 200 && response.data?.url) {
        setFotoPreview(response.data.url);
      }
    } catch (error) {
      console.error('Erro ao enviar foto:', error);
      alert('Não foi possível enviar a foto. Tente novamente.');
      setFotoPreview(null);
    } finally {
      setEnviando(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const abaAtiva = props.abaAtiva;

  return (
    <Container>
      <ContainerSide $isMobile={props.isMobile}>
        {!props.isMobile && (
          <PerfilWrapper>
            <ImgPerfil src={fotoExibida} alt="Perfil do administrador" />
            <TrocarFotoBtn onClick={handleEscolherFoto} disabled={enviando}>
              {enviando ? 'Enviando...' : 'Alterar foto'}
            </TrocarFotoBtn>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleFotoSelecionada}
            />
            <Nome>Admin</Nome>
          </PerfilWrapper>
        )}
        <ContainerBotao>
          <Botao $ativo={abaAtiva === 'aluno'} onClick={() => handleButtonClick('aluno')}>
            Alunos
          </Botao>
          <Botao $ativo={abaAtiva === 'professor'} onClick={() => handleButtonClick('professor')}>
            Professores
          </Botao>
          <Botao $ativo={abaAtiva === 'financeiro'} onClick={() => handleButtonClick('financeiro')}>
            Financeiro
          </Botao>
          <Botao $ativo={abaAtiva === 'simulado'} onClick={() => handleButtonClick('simulado')}>
            Simulado
          </Botao>
          <Botao $ativo={abaAtiva === 'materias'} onClick={() => handleButtonClick('materias')}>
            Matérias
          </Botao>
          <CadastrarLink to="/pagina-administrador/cadastro">
            <Botao_cadastrar>Cadastrar</Botao_cadastrar>
          </CadastrarLink>
        </ContainerBotao>
      </ContainerSide>
    </Container>
  );
}

export default SideBar;