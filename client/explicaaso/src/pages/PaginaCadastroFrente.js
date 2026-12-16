// client/src/pages/PaginaCadastroFrente.js
import React, { useState, useContext } from 'react';
import styled, { css } from 'styled-components';
import { IoAddCircle } from "react-icons/io5";
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../App';
import { API_URL } from '../services/api';

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 2rem 1rem;
  min-height: 100vh;
  background-color: #FAFAF5;
  box-sizing: border-box;
`;

const CadastroTitulo = styled.h1`
  color: #2E6B6B;
  font-family: 'Crete Round', serif;
  font-size: 2rem;
  margin-bottom: 1.5rem;
  text-align: center;
`;

const Formulario = styled.form`
  background-color: #fff;
  border-top: 8px solid #68A84C;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  width: 500px;
  max-width: 100%;
`;

const inputStyles = css`
  width: 100%;
  padding: 12px;
  border: 2px solid #d0d7d7;
  border-radius: 8px;
  color: #333;
  margin-bottom: 20px;
  font-size: 16px;
  background-color: #FAFAF5;
  box-sizing: border-box;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus {
    outline: none;
    border-color: #68A84C;
    box-shadow: 0 0 0 3px rgba(104, 168, 76, 0.2);
  }
`;

const Label = styled.label`
  color: #2E6B6B;
  font-size: 16px;
  font-weight: 600;
  display: block;
  margin-bottom: 6px;
`;

const Input = styled.input`
  ${inputStyles}
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  margin-top: 10px;
`;

const Botao = styled.button`
  width: 100%;
  padding: 12px 0;
  background-color: #2E6B6B;
  border: none;
  border-radius: 8px;
  color: #fff;
  font-size: 1.1rem;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  transition: background-color 0.3s, transform 0.2s;

  &:hover {
    background-color: #68A84C;
    transform: translateY(-1px);
  }
`;

const MensagemErro = styled.p`
  color: #c82333;
  background-color: #fdecea;
  border-radius: 8px;
  padding: 0.5rem;
  font-size: 14px;
  text-align: center;
`;

const MensagemSucesso = styled.p`
  color: #2E6B6B;
  background-color: #F2E8D5;
  border-radius: 8px;
  padding: 0.5rem;
  font-size: 14px;
  text-align: center;
`;

function PaginaCadastroFrente() {
  const [nomeFrente, setNomeFrente] = useState('');
  const [imagemLogo, setImagemLogo] = useState('');
  const [feedbackErro, setFeedbackErro] = useState('');
  const [feedbackSucesso, setFeedbackSucesso] = useState('');
  const authAxios = useContext(AuthContext);

  const materia = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const ano = Number(searchParams.get('ano')) || new Date().getFullYear();

  const handleAdicionarFrente = async (e) => {
    e.preventDefault();
    setFeedbackErro('');
    setFeedbackSucesso('');

    try {
      const url = `${API_URL}/materias/createFrente/${materia.materia}`;
      const response = await authAxios.post(
        url,
        { nomeFrente, imgFrente: imagemLogo.trim() || 'default', ano },
        {
          params: { ano },
          headers: { 'Content-Type': 'application/json' },
        }
      );

      if (response.status === 200 || response.status === 201) {
        setNomeFrente('');
        setImagemLogo('');
        setFeedbackSucesso('Frente adicionada com sucesso!');
        // 🔹 Volta para o painel admin na aba Matérias e ano atual
        navigate(`/pagina-administrador?ano=${ano}&aba=materias`);
      } else {
        setFeedbackErro('Erro ao adicionar frente.');
      }
    } catch (error) {
      console.error('Erro ao enviar o formulário:', error);
      setFeedbackErro(
        error.response?.data?.message || 'Erro ao adicionar frente. Tente novamente.'
      );
    }
  };

  return (
    <FormContainer>
      <Formulario onSubmit={handleAdicionarFrente}>
        <CadastroTitulo>Cadastro de Frente ({ano})</CadastroTitulo>

        <Label htmlFor="nomeFrente">Nome da Frente:</Label>
        <Input
          type="text"
          id="nomeFrente"
          value={nomeFrente}
          onChange={(e) => setNomeFrente(e.target.value)}
          required
        />

        <Label htmlFor="imagemLogo">Link da Imagem da Frente (opcional):</Label>
        <Input
          type="text"
          id="imagemLogo"
          value={imagemLogo}
          onChange={(e) => setImagemLogo(e.target.value)}
          placeholder="Deixe vazio para usar a imagem padrão"
        />

        <ButtonContainer>
          <Botao type="submit">
            <IoAddCircle /> Adicionar Frente
          </Botao>
        </ButtonContainer>

        {feedbackErro && <MensagemErro>{feedbackErro}</MensagemErro>}
        {feedbackSucesso && <MensagemSucesso>{feedbackSucesso}</MensagemSucesso>}
      </Formulario>
    </FormContainer>
  );
}

export default PaginaCadastroFrente;