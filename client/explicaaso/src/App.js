// client/explicaaso/src/App.js
import styled, { createGlobalStyle } from 'styled-components';
import axios from 'axios';
import { createContext, useEffect, useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Roteador from './Routes';
import Header from './components/Head/Header';

const GlobalStyle = createGlobalStyle`
  html, body {
    margin: 0;
    height: 100%;
    font-family: 'Segoe UI';
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #f4f4f4;
  }

  code {
    font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New', monospace;
  }

  li {
    list-style: none;
  }
`;

const AppContainer = styled.div`
  margin: 0;
`;

// ✅ Exportação nomeada do contexto (os outros arquivos importam { AuthContext } from '../App')
export const AuthContext = createContext(null);

function App() {
  const [isMobile, setIsMobile] = useState(true);
  const [accessToken, setToken] = useState(localStorage.getItem('token'));

  // Cria o axios uma vez e injeta o token atualizado em cada requisição
  const authAxios = axios.create();

  authAxios.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  useEffect(() => {
    const handleStorageEvent = () => {
      setToken(localStorage.getItem('token'));
    };
    window.addEventListener('storage', handleStorageEvent);
    return () => window.removeEventListener('storage', handleStorageEvent);
  }, []);

  useEffect(() => {
    const resizeScreen = () => setIsMobile(window.innerWidth <= 768);
    resizeScreen();
    window.addEventListener('resize', resizeScreen);
    return () => window.removeEventListener('resize', resizeScreen);
  }, []);

  return (
    <AuthContext.Provider value={authAxios}>
      <AppContainer>
        <GlobalStyle />
        <Router>
          <Header isMobile={isMobile} />
          <Roteador isMobile={isMobile} />
        </Router>
      </AppContainer>
    </AuthContext.Provider>
  );
}

export default App;