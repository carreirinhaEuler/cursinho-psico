// src/pages/PaginaCriarNoticia.js
import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import { useNavigate, useSearchParams } from 'react-router-dom';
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
  border-top: 8px solid ${theme.colors.secondary};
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
  margin-top: 0.5rem;
`;

const BotaoPostar = styled.button`
  background-color: ${theme.colors.primary};
  color: #fff;
  border: none;
  border-radius: ${theme.radii.md};
  padding: 0.75rem 2rem;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s;
  width: ${({ $isMobile }) => ($isMobile ? '100%' : 'auto')};

  &:hover { background-color: ${theme.colors.primaryDark}; }
`;

// Remove tags HTML para validar se há texto de verdade
function temConteudoReal(html) {
  if (!html) return false;
  const textoLimpo = html.replace(/<[^>]*>/g, '').trim();
  return textoLimpo.length > 0;
}

function PaginaCriarNoticia({ isMobile }) {
  const authAxios = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const anoInicial = Number(searchParams.get('ano')) || new Date().getFullYear();
  const [titulo, setTitulo] = useState('');
  const [texto, setTexto] = useState('');
  const [autor, setAutor] = useState('');
  const [ano, setAno] = useState(anoInicial);
  const [erro, setErro] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');

    if (!titulo.trim() || !temConteudoReal(texto)) {
      setErro('Preencha o título e o conteúdo da notícia.');
      return;
    }

    try {
      await authAxios.post(`${API_URL}/noticia/post`, {
        titulo: titulo.trim(),
        texto,
        autor: autor.trim() || 'Coordenação',
        ano: Number(ano),
      });
      navigate(`/pagina-noticias?ano=${ano}`);
    } catch (err) {
      console.error('Erro ao postar:', err.response?.data || err.message);
      setErro(
        err.response?.data?.message ||
          err.response?.data?.error ||
          'Erro ao publicar notícia. Tente novamente.'
      );
    }
  };

  return (
    <Page>
      <Content>
        <Card $isMobile={isMobile} onSubmit={handleSubmit}>
          <TituloPag $isMobile={isMobile}>Criar Notícia</TituloPag>

          <div>
            <Label htmlFor="titulo">Título da Notícia</Label>
            <Input
              id="titulo"
              type="text"
              placeholder="Título da Notícia"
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
                placeholder="Ex: Coordenação"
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
            <RichText
              value={texto}
              initialContent={texto}
              onChange={setTexto}
              onChangeHTML={setTexto}
            />
          </div>

          {erro && <p style={{ color: theme.colors.danger, fontSize: '0.9rem' }}>{erro}</p>}

          <BotaoContainer>
            <BotaoPostar $isMobile={isMobile} type="submit">
              Postar
            </BotaoPostar>
          </BotaoContainer>
        </Card>
      </Content>
    </Page>
  );
}

export default PaginaCriarNoticia;