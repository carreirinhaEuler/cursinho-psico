// src/components/Noticias/ContainerInfo/index.js
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { NavLink as Link } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import BlocoNoticia from '../BlocoNoticia';
import { theme } from '../../../styles/theme';

const ContainerPag = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 1rem 0;
  gap: 1rem;
`;

const TITLEPAG = styled.h2`
  color: ${theme.colors.primary};
  font-family: ${theme.fonts.title};
  font-size: ${({ $isMobile }) => ($isMobile ? '1.8rem' : '2.5rem')};
  text-align: center;
  margin: 0 0 1rem 0;
`;

const BTDIV = styled.div`
  width: ${({ $isMobile }) => ($isMobile ? '90%' : '90%')};
  display: flex;
  justify-content: flex-end;
`;

const BTADICIONAR = styled.button`
  width: 100%;
  margin: 0;
  padding: 0.7rem 1.2rem;
  background-color: ${theme.colors.secondary};
  border: none;
  border-radius: ${theme.radii.md};
  color: #fff;
  font-size: ${({ $isMobile }) => ($isMobile ? '0.95rem' : '1.05rem')};
  font-weight: 600;
  text-align: center;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover { background-color: ${theme.colors.secondaryDark}; }
`;

const LINK = styled(Link)`
  width: ${({ $isMobile }) => ($isMobile ? '80%' : '30%')};
  margin: 1rem 0;
  padding: 0;
  text-decoration: none;
  color: #fff;
`;

const Lista = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
`;

const Vazio = styled.p`
  color: ${theme.colors.textMuted};
  font-style: italic;
  text-align: center;
`;

function ContainerInfo({ isMobile, noticiaPosts, ano }) {
  const [editor, setEditor] = useState('');

  useEffect(() => {
    const load = () => {
      const token = localStorage.getItem('token');
      if (!token) return setEditor('');
      try {
        const decoded = jwtDecode(token);
        setEditor((decoded.tipo || decoded.tipoUsuario || '').toLowerCase());
      } catch {
        setEditor('');
      }
    };
    load();
    window.addEventListener('storage', load);
    return () => window.removeEventListener('storage', load);
  }, []);

  const isAdmin = editor === 'administrador' || editor === 'admin';

  return (
    <ContainerPag>
      <TITLEPAG $isMobile={isMobile}>Notícias</TITLEPAG>

      {isAdmin && (
        <BTDIV $isMobile={isMobile}>
          <LINK
            to={`/pagina-noticias/criar-post?ano=${ano}`}
            style={{ textDecoration: 'none' }}
          >
            <BTADICIONAR $isMobile={isMobile}>Criar Post</BTADICIONAR>
          </LINK>
        </BTDIV>
      )}

      {noticiaPosts && noticiaPosts.length > 0 ? (
        <Lista>
          {noticiaPosts.map((item, index) => (
            <BlocoNoticia
              key={item._id || index}
              isMobile={isMobile}
              titulonoticia={item.titulo}
              idPost={item._id}
              data={item.data}
              isAdmin={isAdmin}
            />
          ))}
        </Lista>
      ) : (
        <Vazio>Nenhuma notícia publicada em {ano}.</Vazio>
      )}
    </ContainerPag>
  );
}

export default ContainerInfo;