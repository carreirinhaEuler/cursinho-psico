// client/src/pages/PaginaCadastroMateria.js
import React, { useState, useContext } from 'react';
import styled, { css } from 'styled-components';
import { IoAddCircle, IoRemoveCircle } from "react-icons/io5";
import { MdLibraryAdd } from "react-icons/md";
import { useNavigate, useSearchParams } from 'react-router-dom';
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
  width: 600px;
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
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 100%;
  margin-top: 1rem;
`;

const Botao = styled.button`
  width: ${({ $isAdicionarMateria }) => ($isAdicionarMateria ? '100%' : '60%')};
  padding: 12px 0;
  background-color: ${({ $isAdicionarMateria }) => ($isAdicionarMateria ? '#2E6B6B' : '#F2E8D5')};
  margin: 6px 0;
  border: none;
  border-radius: 8px;
  color: ${({ $isAdicionarMateria }) => ($isAdicionarMateria ? '#fff' : '#2E6B6B')};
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
    background-color: ${({ $isAdicionarMateria }) =>
      $isAdicionarMateria ? '#68A84C' : '#e6d8bd'};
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

const MateriaSection = styled.div`
  margin-bottom: 20px;
`;

const FrenteSection = styled.div`
  margin-bottom: 20px;
  background-color: #FAFAF5;
  border-left: 4px solid #68A84C;
  padding: 20px;
  border-radius: 8px;
  position: relative;
`;

const RemoverButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  color: #dc3545;
  cursor: pointer;
  font-size: 1.5rem;

  &:hover {
    color: #c82333;
  }
`;

function PaginaCadastroMateria() {
  const [nomeMateria, setNomeMateria] = useState('');
  const [imagemLogo, setImagemLogo] = useState('');
  const [frentes, setFrentes] = useState([{ nome: '', imagemLogo: '' }]);
  const [feedbackErro, setFeedbackErro] = useState('');
  const [feedbackSucesso, setFeedbackSucesso] = useState('');
  const authAxios = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const ano = Number(searchParams.get('ano')) || new Date().getFullYear();

  const handleFrenteChange = (index, field, value) => {
    const newFrentes = [...frentes];
    newFrentes[index][field] = value;
    setFrentes(newFrentes);
  };

  const handleAdicionarFrente = () => {
    setFrentes([...frentes, { nome: '', imagemLogo: '' }]);
  };

  const handleRemoverFrente = (index) => {
    setFrentes(frentes.filter((_, i) => i !== index));
  };

  const handleAdicionarMateria = async (e) => {
    e.preventDefault();
    setFeedbackErro('');
    setFeedbackSucesso('');

    try {
      const frentesFormatadas = frentes.map((frente) => ({
        nomeFrente: frente.nome,
        imgFrente: frente.imagemLogo.trim() || 'default',
      }));

      const response = await authAxios.post(
        `${API_URL}/materias/create`,
        {
          nome: nomeMateria,
          imagem: imagemLogo.trim() || 'default',
          frentes: frentesFormatadas,
          ano,
        },
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.status === 201) {
        setNomeMateria('');
        setImagemLogo('');
        setFrentes([{ nome: '', imagemLogo: '' }]);
        setFeedbackSucesso('Matéria adicionada com sucesso!');
        // 🔹 Mantém o ano e volta direto para a aba Matérias
        navigate(`/pagina-administrador?ano=${ano}&aba=materias`);
      }
    } catch (error) {
      console.error('Erro ao enviar o formulário:', error);
      setFeedbackErro(
        error.response?.data?.message || 'Erro ao cadastrar matéria. Tente novamente.'
      );
    }
  };

  return (
    <FormContainer>
      <Formulario onSubmit={handleAdicionarMateria}>
        <CadastroTitulo>Cadastro de Nova Matéria ({ano})</CadastroTitulo>

        <MateriaSection>
          <Label htmlFor="nomeMateria">Nome da Matéria:</Label>
          <Input
            type="text"
            id="nomeMateria"
            value={nomeMateria}
            onChange={(e) => setNomeMateria(e.target.value)}
            required
          />
        </MateriaSection>

        <MateriaSection>
          <Label htmlFor="imagemLogo">Link da Imagem da Logo (opcional):</Label>
          <Input
            type="text"
            id="imagemLogo"
            value={imagemLogo}
            onChange={(e) => setImagemLogo(e.target.value)}
            placeholder="Deixe vazio para usar a imagem padrão (Quero-Quero)"
          />
        </MateriaSection>

        {frentes.map((frente, index) => (
          <FrenteSection key={index}>
            <Label htmlFor={`nomeFrente-${index}`}>Nome da Frente:</Label>
            <Input
              type="text"
              id={`nomeFrente-${index}`}
              value={frentes[index].nome}
              onChange={(e) => handleFrenteChange(index, 'nome', e.target.value)}
              required
            />
            <Label htmlFor={`imagemLogoFrente-${index}`}>Link da Imagem da Frente (opcional):</Label>
            <Input
              type="text"
              id={`imagemLogoFrente-${index}`}
              value={frentes[index].imagemLogo}
              onChange={(e) => handleFrenteChange(index, 'imagemLogo', e.target.value)}
              placeholder="Deixe vazio para usar a imagem padrão"
            />
            <RemoverButton type="button" onClick={() => handleRemoverFrente(index)}>
              <IoRemoveCircle />
            </RemoverButton>
          </FrenteSection>
        ))}

        <ButtonContainer>
          <Botao type="button" onClick={handleAdicionarFrente}>
            <MdLibraryAdd /> Adicionar Frente
          </Botao>

          <Botao type="submit" $isAdicionarMateria={true}>
            <IoAddCircle /> Adicionar Matéria
          </Botao>
        </ButtonContainer>

        {feedbackErro && <MensagemErro>{feedbackErro}</MensagemErro>}
        {feedbackSucesso && <MensagemSucesso>{feedbackSucesso}</MensagemSucesso>}
      </Formulario>
    </FormContainer>
  );
}

export default PaginaCadastroMateria;