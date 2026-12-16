// src/pages/PaginaNoticiaPost.js
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import styled from 'styled-components';
import ContainerPost from '../components/Noticias/ContainerPost';
import { API_URL } from '../services/api';
import { theme } from '../styles/theme';

const Page = styled.div`
  width: 100%;
  min-height: 100vh;
  background: ${theme.colors.background};
  padding: 2rem 1rem;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
`;

const Content = styled.div`
  width: 100%;
  max-width: 900px;
`;

function PaginaNoticiaPost({ isMobile }) {
  const { idPost } = useParams();
  const [noticiaPost, setNoticiaPost] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}/noticia/list/${idPost}`)
      .then((res) => setNoticiaPost(res.data))
      .catch((err) => console.error(err));
  }, [idPost]);

  if (!noticiaPost) {
    return (
      <Page>
        <Content>
          <p style={{ textAlign: 'center', color: theme.colors.textMuted }}>Carregando notícia...</p>
        </Content>
      </Page>
    );
  }

  return (
    <Page>
      <Content>
        <ContainerPost isMobile={isMobile} noticiaPost={noticiaPost} />
      </Content>
    </Page>
  );
}

export default PaginaNoticiaPost;