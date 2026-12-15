// client/src/components/Disciplina/Avisos/index.js
import styled from 'styled-components';
import ItemAviso from '../ItemAviso';
import TituloDisciplina from '../Titulo';
import ItemAdicionar from '../ItemAdicionar';
import { useEffect, useState, useContext } from 'react';
import { jwtDecode } from 'jwt-decode';
import { AuthContext } from '../../../App';
import { API_URL } from '../../../services/api';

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

  color: ${props => (props.cancelar ? '#2E6B6B' : '#fff')};
  background-color: ${props => (props.cancelar ? '#F2E8D5' : '#dc3545')};

  &:hover {
    background-color: ${props => (props.cancelar ? '#e6d8bd' : '#c82333')};
  }
`;

const AvisosPainel = styled.ul`
    display: flex;
    width: 100%;
    flex-wrap: wrap;
    list-style-type: none;
    padding: 0px;
    align-items: center;
    justify-content: flex-start;
    margin: 0px;
`;

const Container = styled.div`
    width: 100%;
`;

function Avisos(props) {
  const [pdfs, setPdfs] = useState([]);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [pdfParaDeletar, setPdfParaDeletar] = useState(null);
  const [user, setUser] = useState('');
  const authAxios = useContext(AuthContext);

  useEffect(() => {
    authAxios.get(`${API_URL}/pdf/list/${props.tituloFrente}`)
      .then(response => {
        setPdfs(response.data);
      })
      .catch(err => {
        console.error(err.message);
      });
  }, [props.tituloFrente]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setUser(token ? jwtDecode(token).tipoUsuario : '');

    window.addEventListener("storage", () => {
      const token = localStorage.getItem('token');
      setUser(token ? jwtDecode(token).tipoUsuario : '');
    });
  }, []);

  const handleDelete = (id) => {
    setMostrarConfirmacao(true);
    setPdfParaDeletar(id);
  };

  const confirmarDelecao = () => {
    authAxios
      .delete(`${API_URL}/pdf/delete/${props.tituloFrente}/${pdfParaDeletar}`)
      .then(() => {
        console.log('PDF deleted successfully');
        setPdfs(pdfs.filter(pdf => pdf._id.toString() !== pdfParaDeletar));
      })
      .catch(error => {
        console.error('Error deleting PDF:', error);
      })
      .finally(() => {
        setMostrarConfirmacao(false);
        setPdfParaDeletar(null);
      });
  };

  const cancelarDelecao = () => {
    setMostrarConfirmacao(false);
    setPdfParaDeletar(null);
  };

  const listaPdfs = pdfs.map((pdf, index) => (
    <ItemAviso
      key={index}
      tituloAviso={pdf.titulo}
      link={pdf.link}
      idPdf={pdf._id.toString()}
      onDelete={handleDelete}
    ></ItemAviso>
  ));

  return (
    <Container>
      {mostrarConfirmacao && (
        <ConfirmacaoContainer>
          <ConfirmacaoTitulo>Confirmar Exclusão</ConfirmacaoTitulo>
          <p>Tem certeza de que deseja excluir este PDF?</p>
          <ConfirmacaoBotoes>
            <BotaoConfirmacao cancelar onClick={cancelarDelecao}>
              Cancelar
            </BotaoConfirmacao>
            <BotaoConfirmacao onClick={confirmarDelecao}>
              Excluir
            </BotaoConfirmacao>
          </ConfirmacaoBotoes>
        </ConfirmacaoContainer>
      )}
      {props.isMobile && (
        <AvisosPainel>
          <TituloDisciplina tituloDisciplina={props.tituloFrente} />
          {user !== 'aluno' && (
            <ItemAdicionar
              tituloDisciplina={props.tituloDisciplina}
              tituloFrente={props.tituloFrente}
            />
          )}
          {listaPdfs}
        </AvisosPainel>
      )}
      {!props.isMobile && (
        <AvisosPainel>
          <TituloDisciplina tituloDisciplina={props.tituloFrente} />
          {user !== 'aluno' && (
            <ItemAdicionar
              tituloDisciplina={props.tituloDisciplina}
              tituloFrente={props.tituloFrente}
            />
          )}
          {listaPdfs}
        </AvisosPainel>
      )}
    </Container>
  );
}

export default Avisos;
