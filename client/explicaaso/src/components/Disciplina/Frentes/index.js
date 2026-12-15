// client/src/components/Disciplina/Frentes/index.js
import styled from 'styled-components';
import { useParams, Link } from 'react-router-dom';
import SideBar from '../../Aluno/SideBar';
import { useEffect, useState, useContext } from 'react';
import { IoMdTrash, IoMdImage } from "react-icons/io";
import imgPerfil from '../../../images/logos/perfil.jpg';
import imgAdc from '../../../images/misc/add-button-svgrepo-com.svg';
import imgPadrao from '../../../images/logos/quero_quero.png';
import { AuthContext } from '../../../App';
import { jwtDecode } from 'jwt-decode';

const ContainerFrentes = styled.div`
  display: ${({ $isMobile }) => ($isMobile ? 'flex' : 'grid')};
  grid-template-columns: ${({ $semSideBar }) => ($semSideBar ? '1fr' : 'auto 1fr')};
  width: 100%;
  height: 100%;
  background-color: #FAFAF5;
  flex-direction: ${({ $isMobile }) => ($isMobile ? 'column' : '')};
  min-height: 100vh;
  box-sizing: border-box;
`;

const ContentArea = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const StyledContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  width: 100%;
  box-sizing: border-box;
`;

const StyledButton = styled.button`
  width: 100%;
  margin: 16px 0;
  padding: 15px;
  display: flex;
  flex-direction: column;
  color: #333;
  justify-content: center;
  align-items: center;
  background-color: #fff;
  border: 2px solid #F2E8D5;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
  font-family: 'Raleway', sans-serif;
  overflow: hidden;
  position: relative;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(46, 107, 107, 0.15);
    border-color: #68A84C;
  }
`;

const StyledDeleteButton = styled.button`
  background-color: #fff;
  border: 1px solid #f5c6cb;
  color: #dc3545;
  position: absolute;
  top: 12px;
  right: 12px;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
  padding: 8px;
  border-radius: 50%;

  &:hover {
    background-color: #dc3545;
    color: #fff;
  }

  svg {
    font-size: 20px;
  }
`;

const StyledChangeImageButton = styled.button`
  background-color: #F2E8D5;
  border: 1px solid #d9c7a7;
  color: #2E6B6B;
  position: absolute;
  top: 12px;
  left: 12px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  padding: 8px;
  border-radius: 50%;

  &:hover {
    background-color: #e6d8bd;
  }

  svg {
    font-size: 20px;
  }
`;

const StyledH1 = styled.h1`
  color: #2E6B6B;
  font-family: 'Crete Round', serif;
  font-size: ${({ $isMobile }) => ($isMobile ? '1.8rem' : '2.4rem')};
  margin-bottom: 20px;
  text-align: center;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;

  img {
    width: 300px;
    height: 300px;
    object-fit: cover;
    border-radius: 50%;
    border: 4px solid #68A84C;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s;
  }
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

const NomeFrente = styled.h2`
  font-size: 1.2em;
  font-family: 'Inter', sans-serif;
  margin-top: 10px;
  color: #2E6B6B;
`;

const botoes = [
  { titulo: 'Matérias', link: '/pagina-aluno' },
  { titulo: 'Provas', link: '/pagina-provas' }
];

const infoAdicionar = {
  nomeFrente: 'Adicionar frente',
  imgFrente: imgAdc
};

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
  text-align: center;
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

  color: ${(props) => (props.cancelar ? '#2E6B6B' : '#fff')};
  background-color: ${(props) => (props.cancelar ? '#F2E8D5' : '#dc3545')};

  &:hover {
    background-color: ${(props) => (props.cancelar ? '#e6d8bd' : '#c82333')};
  }
`;

const Frentes = (props) => {
  const mat = useParams();
  const authAxios = useContext(AuthContext);
  const [materia, setMateria] = useState([]);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [frenteParaDeletar, setFrenteParaDeletar] = useState(null);
  const [frentesBotoes, setFrentesBotoes] = useState([]);
  const [user, setUser] = useState('');

  useEffect(() => {
    authAxios.get(`http://localhost:3003/materias/listMat/${mat.materias}`)
      .then(response => {
        setMateria(response.data);
      })
      .catch(err => {
        console.error(err.message);
      });
  }, [mat.materias]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setUser(token ? jwtDecode(token).tipoUsuario : '');

    window.addEventListener('storage', () => {
      const token = localStorage.getItem('token');
      setUser(token ? jwtDecode(token).tipoUsuario : '');
    });
  }, []);

  const handleDelete = (nomeFrente) => {
    setMostrarConfirmacao(true);
    setFrenteParaDeletar(nomeFrente);
  };

  const confirmarDelecao = () => {
    authAxios.delete(
      `http://localhost:3003/materias/deleteFrente/${mat.materias}/${frenteParaDeletar}`
    )
      .then(() => {
        setMateria(prevMateria =>
          prevMateria.map(materiaItem => ({
            ...materiaItem,
            frentes: materiaItem.frentes.filter(frente => frente.nomeFrente !== frenteParaDeletar)
          }))
        );
      })
      .catch(error => {
        console.error('Error deleting Frente:', error);
      })
      .finally(() => {
        setMostrarConfirmacao(false);
        setFrenteParaDeletar(null);
      });
  };

  const cancelarDelecao = () => {
    setMostrarConfirmacao(false);
    setFrenteParaDeletar(null);
  };

  const alterarImagemFrente = async (frente) => {
    const nova = window.prompt(
      `Novo link da imagem para a frente "${frente.nomeFrente}" (deixe vazio para usar o padrão):`,
      frente.imgFrente === 'default' ? '' : frente.imgFrente || ''
    );
    if (nova === null) return;
    try {
      // Atualiza a matéria inteira substituindo a imagem da frente específica
      const materiaAtual = materia[0];
      const frentesAtualizadas = materiaAtual.frentes.map((f) =>
        f.nomeFrente === frente.nomeFrente
          ? { ...f, imgFrente: nova.trim() || 'default' }
          : f
      );
      await authAxios.put(`http://localhost:3003/materias/update/${mat.materias}`, {
        frentes: frentesAtualizadas,
      });
      // Recarrega
      const res = await authAxios.get(`http://localhost:3003/materias/listMat/${mat.materias}`);
      setMateria(res.data);
    } catch (err) {
      console.error('Erro ao atualizar imagem da frente:', err);
      alert('Não foi possível atualizar a imagem da frente.');
    }
  };

  const FrenteButton = ({ frente }) => {
    const pag = frente.nomeFrente === 'Adicionar frente'
      ? '/pagina-cadastro-frentes/'
      : '/pagina-aluno/';

    const imgSrc =
      frente.nomeFrente === 'Adicionar frente'
        ? frente.imgFrente
        : (!frente.imgFrente || frente.imgFrente === 'default')
          ? imgPadrao
          : frente.imgFrente;

    return (
      <StyledButton key={frente.nomeFrente}>
        <StyledLink to={pag + mat.materias + '/' + frente.nomeFrente}>
          <Card>
            {typeof imgSrc === 'string' ? (
              <img src={imgSrc} alt={frente.nomeFrente} />
            ) : (
              imgSrc
            )}
            <NomeFrente>{frente.nomeFrente}</NomeFrente>
          </Card>
        </StyledLink>
        {user === 'administrador' && frente.nomeFrente !== 'Adicionar frente' && (
          <StyledChangeImageButton onClick={() => alterarImagemFrente(frente)} title="Alterar imagem">
            <IoMdImage />
          </StyledChangeImageButton>
        )}
        {user === 'administrador' && frente.nomeFrente !== 'Adicionar frente' && (
          <StyledDeleteButton onClick={() => handleDelete(frente.nomeFrente)}>
            <IoMdTrash />
          </StyledDeleteButton>
        )}
      </StyledButton>
    );
  };

  useEffect(() => {
    const frentes = materia.flatMap((materiaItem) =>
      materiaItem.frentes.map((frente) => (
        <FrenteButton key={frente.nomeFrente} frente={frente} />
      ))
    );

    setFrentesBotoes(
      user === 'administrador'
        ? [...frentes, <FrenteButton key="adicionar" frente={infoAdicionar} />]
        : frentes
    );
  }, [materia, user]);

  const mostrarSideBarAluno = user !== 'administrador';

  return (
    <ContainerFrentes $isMobile={props.isMobile} $semSideBar={!mostrarSideBarAluno}>
      {mostrarSideBarAluno && (
        <SideBar isMobile={props.isMobile} botoes={botoes} imgPerfil={imgPerfil} />
      )}
      <ContentArea>
        {mostrarConfirmacao && (
          <ConfirmacaoContainer>
            <ConfirmacaoTitulo>Confirmar Exclusão</ConfirmacaoTitulo>
            <p>Tem certeza de que deseja excluir esta frente?</p>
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
        <StyledContainer>
          <StyledH1 $isMobile={props.isMobile}>Frentes</StyledH1>
          {frentesBotoes}
        </StyledContainer>
      </ContentArea>
    </ContainerFrentes>
  );
};

export default Frentes;