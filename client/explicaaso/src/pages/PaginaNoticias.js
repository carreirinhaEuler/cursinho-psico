// client/explicaaso/src/pages/PaginaNoticias.js
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import ContainerInfo from '../components/Noticias/ContainerInfo';
import { API_URL } from '../services/api';
import { theme } from '../styles/theme';

const ContainerPag = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: ${theme.colors.background};
  padding: ${theme.spacing.xl} ${theme.spacing.md};
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Content = styled.div`
  width: 100%;
  max-width: 1200px;
`;

const AnoSelector = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.lg};

  button {
    background: ${theme.colors.primary};
    color: #fff;
    border: none;
    border-radius: ${theme.radii.sm};
    padding: 0.4rem 0.9rem;
    cursor: pointer;
    font-weight: 600;

    &:hover { background: ${theme.colors.primaryDark}; }
  }

  span {
    font-weight: 700;
    font-size: 1.2rem;
    color: ${theme.colors.primary};
  }
`;

function PaginaNoticias(props) {
  const [noticiaPosts, setNoticiaPosts] = useState([]);
  const [ano, setAno] = useState(new Date().getFullYear());

  useEffect(() => {
    axios
      .get(`${API_URL}/noticia/list`, { params: { ano } })
      .then((response) => setNoticiaPosts(response.data || []))
      .catch((error) => console.error('Error fetching data', error));
  }, [ano]);

  return (
    <ContainerPag>
      <Content>
        <AnoSelector>
          <button onClick={() => setAno((a) => a - 1)}>‹</button>
          <span>Notícias de {ano}</span>
          <button onClick={() => setAno((a) => a + 1)}>›</button>
        </AnoSelector>

        <ContainerInfo
          isMobile={props.isMobile}
          noticiaPosts={noticiaPosts}
          ano={ano}
        />
      </Content>
    </ContainerPag>
  );
}

export default PaginaNoticias;