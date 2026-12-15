// client/src/pages/Cadastro/CadastroAluno.jsx
import { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import Questionario from '../../components/Questionario';
import { Campo, Label, Input, MensagemErro } from '../../components/Questionario/estilos';

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-height: 100vh;
  width: 100%;
  padding: ${({ $isMobile }) => ($isMobile ? '1rem' : '2rem')};
  box-sizing: border-box;
  background-color: #FAFAF5;
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  width: ${({ $isMobile }) => ($isMobile ? '100%' : '520px')};
  max-width: 100%;
  background-color: #fff;
  border-top: 8px solid #68A84C;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  padding: ${({ $isMobile }) => ($isMobile ? '1.25rem' : '2rem')};
  box-sizing: border-box;
  gap: 1rem;
`;

const Titulo = styled.h1`
  color: #2E6B6B;
  font-size: ${({ $isMobile }) => ($isMobile ? '1.4rem' : '1.8rem')};
  margin: 0;
  font-family: 'Crete Round', serif;
`;

const Botao = styled.button`
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 8px;
  background-color: #2E6B6B;
  color: #fff;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #68A84C;
  }
`;

const LinkLogin = styled.p`
  color: #666;
  font-size: 0.9rem;
  text-align: center;
  margin: 0;

  a {
    color: #2E6B6B;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      color: #68A84C;
      text-decoration: underline;
    }
  }
`;

function CadastroAluno({ isMobile }) {
  const navigate = useNavigate();
  const [etapaBasica, setEtapaBasica] = useState(true);
  const [erros, setErros] = useState({});
  const [basico, setBasico] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: '',
  });

  const atualizarBasico = (campo, valor) => {
    setBasico((prev) => ({ ...prev, [campo]: valor }));
    setErros((prev) => {
      if (!prev[campo]) return prev;
      const c = { ...prev };
      delete c[campo];
      return c;
    });
  };

  const validarBasico = () => {
    const e = {};
    if (!basico.nome.trim()) e.nome = 'Informe seu nome.';
    if (!basico.email.trim()) e.email = 'Informe seu email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(basico.email)) e.email = 'Email inválido.';
    if (basico.senha.length < 6) e.senha = 'Senha deve ter ao menos 6 caracteres.';
    if (basico.senha !== basico.confirmarSenha) e.confirmarSenha = 'As senhas não coincidem.';
    return e;
  };

  const irParaQuestionario = (e) => {
    e.preventDefault();
    const eBasico = validarBasico();
    if (Object.keys(eBasico).length) {
      setErros(eBasico);
      return;
    }
    setErros({});
    setEtapaBasica(false);
  };

  if (!etapaBasica) {
    return (
      <PageContainer $isMobile={isMobile}>
        <Questionario
          isMobile={isMobile}
          dadosBasicos={basico}
          onConcluido={() => {
            setTimeout(() => navigate('/login'), 1500);
          }}
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer $isMobile={isMobile}>
      <Card $isMobile={isMobile}>
        <Titulo $isMobile={isMobile}>Cadastro de aluno</Titulo>

        <Campo>
          <Label $isMobile={isMobile}>Nome completo *</Label>
          <Input
            $isMobile={isMobile}
            value={basico.nome}
            onChange={(e) => atualizarBasico('nome', e.target.value)}
          />
          {erros.nome && <MensagemErro>{erros.nome}</MensagemErro>}
        </Campo>

        <Campo>
          <Label $isMobile={isMobile}>Email *</Label>
          <Input
            $isMobile={isMobile}
            type="email"
            inputMode="email"
            value={basico.email}
            onChange={(e) => atualizarBasico('email', e.target.value)}
          />
          {erros.email && <MensagemErro>{erros.email}</MensagemErro>}
        </Campo>

        <Campo>
          <Label $isMobile={isMobile}>Senha *</Label>
          <Input
            $isMobile={isMobile}
            type="password"
            value={basico.senha}
            onChange={(e) => atualizarBasico('senha', e.target.value)}
          />
          {erros.senha && <MensagemErro>{erros.senha}</MensagemErro>}
        </Campo>

        <Campo>
          <Label $isMobile={isMobile}>Confirmar senha *</Label>
          <Input
            $isMobile={isMobile}
            type="password"
            value={basico.confirmarSenha}
            onChange={(e) => atualizarBasico('confirmarSenha', e.target.value)}
          />
          {erros.confirmarSenha && <MensagemErro>{erros.confirmarSenha}</MensagemErro>}
        </Campo>

        <Botao type="button" onClick={irParaQuestionario}>
          Continuar para o questionário
        </Botao>

        <LinkLogin>
          Já tem conta? <Link to="/login">Fazer login</Link>
        </LinkLogin>
      </Card>
    </PageContainer>
  );
}

export default CadastroAluno;