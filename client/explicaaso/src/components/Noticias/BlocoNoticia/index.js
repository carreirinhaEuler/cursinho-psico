// src/components/Noticias/BlocoNoticia/index.js
import styled from 'styled-components';
import { NavLink as Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../../../App';
import { API_URL } from '../../../services/api';
import { theme } from '../../../styles/theme';

const BlocoInfo = styled.div`
  background-color: ${theme.colors.surface};
  border-left: 6px solid ${theme.colors.secondary};
  border-radius: ${theme.radii.lg};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  width: ${({ $isMobile }) => ($isMobile ? '100%' : '90%')};
  padding: 1.1rem 1.4rem;
  box-shadow: ${theme.shadows.sm};
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${theme.shadows.md};
  }
`;

const LINK = styled(Link)`
  color: ${theme.colors.primary};
  font-family: ${theme.fonts.title};
  font-size: ${({ $isMobile }) => ($isMobile ? '1.05rem' : '1.25rem')};
  font-weight: 600;
  text-decoration: none;
  flex: 1;

  &:hover {
    color: ${theme.colors.secondary};
  }
`;

const InfoRight = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const DataTag = styled.span`
  font-size: 0.8rem;
  color: ${theme.colors.textMuted};
  font-weight: 600;
`;

const BotaoAcao = styled(Link)`
  text-decoration: none;
  background-color: ${theme.colors.primary};
  color: #fff;
  border-radius: ${theme.radii.sm};
  padding: 0.35rem 0.75rem;
  font-size: 0.8rem;
  font-weight: 600;

  &:hover { background-color: ${theme.colors.primaryDark}; }
`;

const BotaoRemover = styled.button`
  background-color: ${theme.colors.danger};
  color: #fff;
  border: none;
  border-radius: ${theme.radii.sm};
  padding: 0.35rem 0.75rem;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;

  &:hover { background-color: ${theme.colors.dangerDark}; }
`;

function BlocoNoticia({ isMobile, titulonoticia, idPost, data, isAdmin }) {
  const authAxios = useContext(AuthContext);
  const navigate = useNavigate();

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!window.confirm(`Remover a notícia "${titulonoticia}"?`)) return;

    try {
      await authAxios.delete(`${API_URL}/noticia/delete/${idPost}`);
      navigate(`/pagina-noticias`);
      window.location.reload();
    } catch (err) {
      console.error('Erro ao deletar notícia:', err);
      alert('Não foi possível remover a notícia.');
    }
  };

  return (
    <BlocoInfo $isMobile={isMobile}>
      <LINK to={`/pagina-noticias/post/${idPost}`}>{titulonoticia}</LINK>

      <InfoRight>
        {data && (
          <DataTag>
            {new Date(data).toLocaleDateString('pt-BR')}
          </DataTag>
        )}

        {isAdmin && (
          <>
            <BotaoAcao to={`/pagina-noticias/editar-post/${idPost}`}>
              Editar
            </BotaoAcao>
            <BotaoRemover type="button" onClick={handleDelete}>
              Excluir
            </BotaoRemover>
          </>
        )}
      </InfoRight>
    </BlocoInfo>
  );
}

export default BlocoNoticia;