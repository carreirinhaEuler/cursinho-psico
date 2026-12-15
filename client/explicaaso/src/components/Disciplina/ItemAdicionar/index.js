// client/src/components/Disciplina/ItemAdicionar/index.js
import { IoIosSend } from "react-icons/io";
import styled from "styled-components";
import axios from 'axios';
import { useState } from 'react';
import { API_URL } from '../../../services/api';

const ItemContainer = styled.li`
    width: 100%;
    display: flex;
    justify-content: center;
    padding: 2rem;
    background-color: #FAFAF5;
    border-radius: 1.5rem;
    margin: 1.5rem 0;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
    box-sizing: border-box;
    list-style: none;
`;

const Formulario = styled.form`
    width: 80%;
    max-width: 450px;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding: 2.5rem;
    background-color: #ffffff;
    border-top: 6px solid #68A84C;
    border-radius: 1.5rem;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
`;

const EscolherArqLabel = styled.label`
    cursor: pointer;
    color: #2E6B6B;
    font-weight: 600;
    transition: color 0.3s ease, background-color 0.3s ease;
    padding: 1rem 1.5rem;
    background-color: #F2E8D5;
    border: 2px solid #2E6B6B;
    border-radius: 0.75rem;
    text-align: center;
    
    &:hover {
        color: #fff;
        background-color: #2E6B6B;
    }
`;

const EscolherArq = styled.input`
    display: none;
`;

const InputText = styled.input`
    padding: 1rem;
    border: 2px solid #d0d7d7;
    border-radius: 0.75rem;
    font-size: 1rem;
    color: #333;
    background-color: #FAFAF5;
    width: 100%;
    box-sizing: border-box;
    transition: border-color 0.2s, box-shadow 0.2s;
    
    &:focus {
        border-color: #68A84C;
        box-shadow: 0 0 0 3px rgba(104, 168, 76, 0.2);
        outline: none;
    }
`;

const BotaoEnviar = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 1rem 1.5rem;
    background-color: #2E6B6B;
    color: #fff;
    font-weight: 600;
    font-size: 1rem;
    border: none;
    border-radius: 0.75rem;
    cursor: pointer;
    transition: background-color 0.3s ease, transform 0.2s ease;
    
    &:hover {
        background-color: #68A84C;
        transform: translateY(-1px);
    }
`;

const NomeArquivo = styled.p`
    margin-top: -1rem;
    color: #2E6B6B;
    font-size: 0.9rem;
    font-weight: 500;
    text-align: center;
    word-break: break-all;
`;

function ItemAdicionar(props) {
    const [file, setFile] = useState(null);
    const [novoNome, setNovoNome] = useState("");

    const submit = async event => {
        event.preventDefault();

        if (!file) {
            alert("Selecione um arquivo PDF antes de enviar.");
            return;
        }

        const formData = new FormData();
        formData.append("arq-pdf", file);
        formData.append("disciplina", props.tituloDisciplina);
        formData.append("frente", props.tituloFrente);
        formData.append("novoNome", novoNome);

        try {
            await axios.post(`${API_URL}/pdf/posts`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            window.location.reload();
        } catch (error) {
            console.error(error.response?.data || error.message);
            alert("Não foi possível enviar o arquivo. Tente novamente.");
        }
    };

    return (
        <ItemContainer>
            <Formulario onSubmit={submit}>
                <EscolherArqLabel htmlFor="fileInput">Escolher Arquivo</EscolherArqLabel>
                <EscolherArq 
                    id="fileInput" 
                    onChange={e => setFile(e.target.files[0])} 
                    type="file" 
                    accept=".pdf"
                />
                {file && <NomeArquivo>Arquivo selecionado: {file.name}</NomeArquivo>}
                <InputText 
                    value={novoNome} 
                    onChange={e => setNovoNome(e.target.value)} 
                    type="text" 
                    placeholder="Deseja renomear o arquivo? (opcional)" 
                />
                <BotaoEnviar type="submit">
                    <IoIosSend size={20} /> Enviar
                </BotaoEnviar>
            </Formulario>
        </ItemContainer>
    );
}

export default ItemAdicionar;
