// src/pages/PaginaEditarPostNoticia.js
import React, { useState, useEffect, useContext } from 'react';
import styled from 'styled-components';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../App';
import { API_URL } from '../services/api';
import { theme } from '../styles/theme';
import RichText from '../components/EditorTexto/RichText';

const Page = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: ${theme.colors.background};
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  box-sizing: border-box;
  overflow-x: hidden;
`;

const Content = styled.div`
  width: 100%;
  max-width: 900px;
  box-sizing: border-box;
`;

const Card = styled.form`
  background-color: ${theme.colors.surface};
  border-top: 8px solid ${theme.colors.primary};
  border-radius: ${theme.radii.lg};
  padding: ${({ $isMobile }) => ($isMobile ? '1.25rem' : '2rem')};
  box-shadow: ${theme.shadows.md};
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const TituloPag = styled.h1`
  color: ${theme.colors.primary};
  font-family: ${theme.fonts.title};
  font-size: ${({ $isMobile }) => ($isMobile ? '1.6rem' : '2rem')};
  text-align: center;
  margin: 0 0 0.5rem 0;
`;

const Label = styled.label`
  color: ${theme.colors.primary};
  font-size: 0.9rem;
  font-weight: 600;
  display: block;
  margin-bottom: 0.3rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 2px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  font-size: 0.95rem;
  background-color: ${theme.colors.background};
  color: ${theme.colors.text};
  box-sizing: border-box;
  outline: none;

  &:focus {
    border-color: ${theme.colors.secondary};
    box-shadow: 0 0 0 3px rgba(104, 168, 76, 0.2);
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: ${({ $isMobile }) => ($isMobile ? '1fr' : '1fr 1fr')};
  gap: 1rem;
`;

const BotaoContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 0.5rem;
  flex-wrap: wrap;
`;

const BotaoSalvar = styled.button`
  background-color: ${theme.colors.secondary};
  color: #fff;
  border: none;
  border-radius: ${theme.radii.md};
  padding: 0.75rem 2rem;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;

  &:hover { background-color: ${theme.colors.secondaryDark}; }
`;

const BotaoCancelar = styled.button`
  background-color: ${theme.colors.beige};
  color: ${theme.colors.primary};
  border: none;
  border-radius: ${theme.radii.md};
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;

  &:hover { background-color: #e6d8bd; }
`;

function temConteudoReal(html) {
  if (!html) return false;
  return html.replace(/<[^>]*>/g, '').trim().length > 0;
}

function PaginaEditarPostNoticia({ isMobile }) {
  const { idPost, id } = useParams();
  const idNoticia = idPost || id;
  const authAxios = useContext(AuthContext);
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState('');
  const [texto, setTexto] = useState('');
  const [autor, setAutor] = useState('');
  const [ano, setAno] = useState(new Date().getFullYear());
  const [erro, setErro] = useState('');
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    if (!idNoticia) {
      setErro('ID da notícia não informado.');
      return;
    }

    axios
      .get(`${API_URL}/noticia/list/${idNoticia}`)
      .then((res) => {
        const post = res.data;
        setTitulo(post.titulo || '');
        setTexto(post.texto || '');
        setAutor(post.autor || '');
        setAno(post.ano || new Date(post.data || Date.now()).getFullYear());
        setCarregado(true);
      })
      .catch((err) => {
        console.error('Erro ao carregar:', err);
        setErro(`Não foi possível carregar a notícia (${err.response?.status || 'rede'}).`);
      });
  }, [idNoticia]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');

    if (!titulo.trim() || !temConteudoReal(texto)) {
      setErro('Preencha o título e o conteúdo da notícia.');
      return;
    }

    try {
      await authAxios.patch(`${API_URL}/noticia/update/${idNoticia}`, {
        titulo: titulo.trim(),
        texto,
        autor: autor.trim(),
        ano: Number(ano),
      });
      navigate(`/pagina-noticias?ano=${ano}`);
    } catch (err) {
      console.error('Erro ao salvar:', err.response?.data || err.message);
      setErro(
        err.response?.data?.message ||
          err.response?.data ||
          'Erro ao salvar alterações.'
      );
    }
  };

  return (
    <Page>
      <Content>
        <Card $isMobile={isMobile} onSubmit={handleSubmit}>
          <TituloPag $isMobile={isMobile}>Editar Notícia</TituloPag>

          <div>
            <Label htmlFor="titulo">Título da Notícia</Label>
            <Input
              id="titulo"
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </div>

          <Row $isMobile={isMobile}>
            <div>
              <Label htmlFor="autor">Autor</Label>
              <Input
                id="autor"
                type="text"
                value={autor}
                onChange={(e) => setAutor(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="ano">Ano da Notícia</Label>
              <Input
                id="ano"
                type="number"
                min="2020"
                max="2100"
                value={ano}
                onChange={(e) => setAno(e.target.value)}
                required
              />
            </div>
          </Row>

          <div>
            <Label>Conteúdo</Label>
            {carregado ? (
              <RichText
                value={texto}
                initialContent={texto}
                onChange={setTexto}
                onChangeHTML={setTexto}
              />
            ) : (
              <p style={{ color: theme.colors.textMuted }}>Carregando conteúdo...</p>
            )}
          </div>

          {erro && <p style={{ color: theme.colors.danger, fontSize: '0.9rem' }}>{erro}</p>}

          <BotaoContainer>
            <BotaoCancelar type="button" onClick={() => navigate('/pagina-noticias')}>
              Cancelar
            </BotaoCancelar>
            <BotaoSalvar type="submit">Salvar Alterações</BotaoSalvar>
          </BotaoContainer>
        </Card>
      </Content>
    </Page>
  );
}

export default PaginaEditarPostNoticia;