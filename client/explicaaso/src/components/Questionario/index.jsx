// client/src/components/Questionario/index.jsx
import { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';

import ProgressBar from './ProgressBar';
import NavegacaoWizard from './NavegacaoWizard';
import { validarEtapa, temErros } from './validacoes';

import EtapaDadosPessoais from './etapas/EtapaDadosPessoais';
import EtapaIdentidade from './etapas/EtapaIdentidade';
import EtapaEscolaridade from './etapas/EtapaEscolaridade';
import EtapaLogistica from './etapas/EtapaLogistica';
import EtapaEstudos from './etapas/EtapaEstudos';
import EtapaSocioCultural from './etapas/EtapaSocioCultural';
import EtapaRevisao from './etapas/EtapaRevisao';

const STORAGE_KEY = 'questionario_aluno_rascunho';

const Card = styled.div`
  display: flex;
  flex-direction: column;
  width: ${({ $isMobile }) => ($isMobile ? '100%' : '720px')};
  max-width: 100%;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  padding: ${({ $isMobile }) => ($isMobile ? '1rem' : '2rem')};
  box-sizing: border-box;
`;

const MensagemFinal = styled.p`
  color: ${({ $erro }) => ($erro ? '#c82333' : '#003466')};
  font-weight: 600;
  font-size: 0.95rem;
  margin-top: 1rem;
  text-align: center;
`;

// Definição declarativa das etapas.
// O componente de cada etapa recebe (respostas, erros, atualizar, isMobile).
const ETAPAS = [
  { id: 'dadosPessoais', titulo: 'Dados pessoais', Componente: EtapaDadosPessoais },
  { id: 'identidade', titulo: 'Identidade', Componente: EtapaIdentidade },
  { id: 'escolaridade', titulo: 'Escolaridade', Componente: EtapaEscolaridade },
  { id: 'logistica', titulo: 'Logística', Componente: EtapaLogistica },
  { id: 'estudos', titulo: 'Estudos', Componente: EtapaEstudos },
  { id: 'socioCultural', titulo: 'Coletividade', Componente: EtapaSocioCultural },
  { id: 'revisao', titulo: 'Revisão', Componente: EtapaRevisao },
];

function Questionario({ isMobile, dadosBasicos = {}, onConcluido }) {
  const [etapaAtual, setEtapaAtual] = useState(0);
  const [erros, setErros] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [mensagem, setMensagem] = useState({ texto: '', erro: false });

  // Estado único com TODAS as respostas.
  // Começa com os dados básicos já preenchidos (nome/email/senha vêm do cadastro).
  const [respostas, setRespostas] = useState(() => {
    const rascunho = localStorage.getItem(STORAGE_KEY);
    if (rascunho) {
      try {
        return { ...dadosBasicos, ...JSON.parse(rascunho) };
      } catch {
        /* ignora rascunho corrompido */
      }
    }
    return { ...dadosBasicos };
  });

  // Persiste rascunho a cada mudança (essencial no mobile, onde o aluno pode sair)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(respostas));
  }, [respostas]);

  const atualizar = (campo, valor) => {
    setRespostas((prev) => ({ ...prev, [campo]: valor }));
    // limpa o erro daquele campo ao digitar
    setErros((prev) => {
      if (!prev[campo]) return prev;
      const copia = { ...prev };
      delete copia[campo];
      return copia;
    });
  };

  const etapa = ETAPAS[etapaAtual];
  const totalEtapas = ETAPAS.length;

  const avancar = () => {
    const errosEtapa = validarEtapa(etapa.id, respostas);
    if (temErros(errosEtapa)) {
      setErros(errosEtapa);
      // rola para o topo do card para o usuário ver o erro no mobile
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setErros({});
    setEtapaAtual((prev) => Math.min(prev + 1, totalEtapas - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const voltar = () => {
    setErros({});
    setEtapaAtual((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const enviar = async () => {
    // valida TODAS as etapas antes de enviar (menos a revisão)
    const todosErros = {};
    ETAPAS.filter((e) => e.id !== 'revisao').forEach((e) => {
      Object.assign(todosErros, validarEtapa(e.id, respostas));
    });
    if (temErros(todosErros)) {
      setErros(todosErros);
      // volta para a primeira etapa com erro
      const primeiraComErro = ETAPAS.findIndex(
        (e) => e.id !== 'revisao' && temErros(validarEtapa(e.id, respostas))
      );
      setEtapaAtual(primeiraComErro >= 0 ? primeiraComErro : 0);
      setMensagem({ texto: 'Revise os campos destacados antes de enviar.', erro: true });
      return;
    }

    setEnviando(true);
    setMensagem({ texto: '', erro: false });

    try {
      // Envia para o server. O BACK calcula a pontuação — o front só manda as respostas.
      const { data } = await axios.post(
        'http://localhost:3003/user/register/aluno',
        {
          nome: respostas.nome,
          sobrenome: respostas.sobrenome || '',
          email: respostas.email,
          senha: respostas.senha,
          senhaConfirmada: respostas.confirmarSenha,
          nomeSocial: respostas.nomeSocial || '',
          celular: respostas.celular || '',
          respostasQuestionario: respostas, // objeto completo; o back filtra o que precisa
        },
        { headers: { 'Content-Type': 'application/json' } }
      );

      localStorage.removeItem(STORAGE_KEY); // limpa rascunho
      setMensagem({
        texto: data.message || 'Cadastro realizado! Entrando na lista de espera...',
        erro: false,
      });
      onConcluido?.(data);
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        'Não foi possível concluir o cadastro. Tente novamente.';
      setMensagem({ texto: msg, erro: true });
    } finally {
      setEnviando(false);
    }
  };

  const ComponenteEtapa = useMemo(() => etapa.Componente, [etapaAtual]);

  return (
    <Card $isMobile={isMobile}>
      <ProgressBar etapas={ETAPAS} etapaAtual={etapaAtual} isMobile={isMobile} />

      <ComponenteEtapa
        respostas={respostas}
        erros={erros}
        atualizar={atualizar}
        isMobile={isMobile}
      />

      <NavegacaoWizard
        isMobile={isMobile}
        etapaAtual={etapaAtual}
        totalEtapas={totalEtapas}
        onVoltar={voltar}
        onAvancar={avancar}
        onEnviar={enviar}
        enviando={enviando}
      />

      {mensagem.texto && (
        <MensagemFinal $erro={mensagem.erro}>{mensagem.texto}</MensagemFinal>
      )}
    </Card>
  );
}

export default Questionario;