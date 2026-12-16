// src/components/Noticias/ContainerPost/index.js
import styled from 'styled-components';
import { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import BlocoPost from '../BlocoPost';
import { theme } from '../../../styles/theme';

const ContainerPag = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  background-color: ${theme.colors.background};
  padding: 1rem;
  box-sizing: border-box;
`;

function ContainerPost(props) {
  const [editor, setEditor] = useState('');

  useEffect(() => {
    const loadEditor = () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setEditor('');
        return;
      }
      try {
        const decoded = jwtDecode(token);
        const tipo = decoded.tipo || decoded.tipoUsuario || '';
        setEditor(String(tipo).toLowerCase());
      } catch {
        setEditor('');
      }
    };

    loadEditor();
    window.addEventListener('storage', loadEditor);
    return () => window.removeEventListener('storage', loadEditor);
  }, []);

  return (
    <ContainerPag>
      <BlocoPost
        isMobile={props.isMobile}
        titulopost={props.noticiaPost.titulo}
        textopost={props.noticiaPost.texto}
        autorpost={props.noticiaPost.autor}
        datapost={props.noticiaPost.data}
        idPost={props.noticiaPost._id}
        editor={editor}
      />
    </ContainerPag>
  );
}

export default ContainerPost;