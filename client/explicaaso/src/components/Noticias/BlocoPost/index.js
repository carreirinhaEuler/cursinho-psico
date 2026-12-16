// src/components/Noticias/BlocoPost/index.js
import styled from 'styled-components';
import '../../EditorTexto/RichText/styles.css';
import { useNavigate, NavLink as Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../../../App';
import { API_URL } from '../../../services/api';
import { theme } from '../../../styles/theme';

const BlocoInfo = styled.div`
  background-color: ${theme.colors.surface};
  border-left: 6px solid ${theme.colors.secondary};
  border-radius: ${theme.radii.lg};
  display: flex;
  flex-direction: column;
  width: ${({ $isMobile }) => ($isMobile ? '95%' : '95%')};
  padding: 2rem;
  margin: 1.5rem auto;
  box-shadow: ${theme.shadows.sm};
  transition: transform 0.2s, box-shadow 0.2s;
`;

const TITLEPOST = styled.h3`
  color: ${theme.colors.primary};
  font-family: ${theme.fonts.title};
  font-size: ${({ $isMobile }) => ($isMobile ? '1.8rem' : '2.6rem')};
  margin: 0.5rem 0 1rem 0;
  font-weight: 600;
  text-align: ${({ $isMobile }) => ($isMobile ? 'center' : 'left')};
`;

const META = styled.div`
  font-size: 0.85rem;
  color: ${theme.colors.textMuted};
  margin-bottom: 1rem;
`;

const TEXTOPOST = styled.div`
  color: ${theme.colors.text};
  font-size: ${({ $isMobile }) => ($isMobile ? '1rem' : '1.15rem')};
  line-height: 1.7;
  font-family: ${theme.fonts.body};
  text-align: ${({ $isMobile }) => ($isMobile ? 'center' : 'justify')};

  /* Mantém as listas visíveis dentro do post publicado */
  ul, ol {
    padding-left: 1.6rem;
    margin: 0.5rem 0;
  }
  ul { list-style: disc !important; }
  ol { list-style: decimal !important; }
  li {
    list-style: inherit !important;
    display: list-item !important;
  }
`;

const BTDIV = styled.div`
  width: 100%;
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  margin-bottom: 1rem;
`;

const EDITBUTTON = styled.button`
  background-color: ${theme.colors.primary};
  color: #fff;
  border: none;
  border-radius: ${theme.radii.md};
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;

  &:hover { background-color: ${theme.colors.primaryDark}; }
`;

const DELETEBUTTON = styled.button`
  background-color: ${theme.colors.danger};
  color: #fff;
  border: none;
  border-radius: ${theme.radii.md};
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;

  &:hover { background-color: ${theme.colors.dangerDark}; }
`;

const LINK = styled(Link)`
  text-decoration: none;
`;

function BlocoPost({
  isMobile,
  titulopost,
  textopost,
  autorpost,
  datapost,
  idPost,
  editor,
}) {
  const navigate = useNavigate();
  const authAxios = useContext(AuthContext);

  const isAdmin = (editor || '').toLowerCase() === 'administrador' || (editor || '').toLowerCase() === 'admin';

  const handleDelete = async () => {
    if (!window.confirm('Remover esta notícia?')) return;
    try {
      await authAxios.delete(`${API_URL}/noticia/delete/${idPost}`);
      navigate('/pagina-noticias');
    } catch (error) {
      console.error('Error deleting noticia post:', error);
    }
  };

  return (
    <BlocoInfo $isMobile={isMobile}>
      {isAdmin && (
        <BTDIV>
          <LINK to={`/pagina-noticias/editar-post/${idPost}`}>
            <EDITBUTTON $isMobile={isMobile}>Editar</EDITBUTTON>
          </LINK>
          <DELETEBUTTON $isMobile={isMobile} onClick={handleDelete}>
            Deletar
          </DELETEBUTTON>
        </BTDIV>
      )}

      <TITLEPOST $isMobile={isMobile}>{titulopost}</TITLEPOST>

      {(autorpost || datapost) && (
        <META $isMobile={isMobile}>
          {autorpost ? `Por ${autorpost}` : ''}
          {autorpost && datapost ? ' · ' : ''}
          {datapost ? new Date(datapost).toLocaleDateString('pt-BR') : ''}
        </META>
      )}

      <TEXTOPOST
        $isMobile={isMobile}
        className="tiptap"
        dangerouslySetInnerHTML={{ __html: textopost || '' }}
      />
    </BlocoInfo>
  );
}

export default BlocoPost;