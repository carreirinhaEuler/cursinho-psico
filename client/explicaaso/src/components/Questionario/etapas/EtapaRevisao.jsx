// client/src/components/Questionario/etapas/EtapaRevisao.jsx
import styled from 'styled-components';
import { EtapaContainer, EtapaTitulo, EtapaSubtitulo } from '../estilos';

const Resumo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  background-color: #f7fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1rem;
`;

const Linha = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: ${({ $isMobile }) => ($isMobile ? '0.85rem' : '0.95rem')};
  color: #1a202c;

  strong {
    color: #003466;
  }
`;

function EtapaRevisao({ respostas, isMobile }) {
  return (
    <EtapaContainer $isMobile={isMobile}>
      <EtapaTitulo $isMobile={isMobile}>Revisão e envio</EtapaTitulo>
      <EtapaSubtitulo $isMobile={isMobile}>
        Confira os dados principais. Ao finalizar, sua inscrição entrará na lista de espera
        e será analisada pela equipe do cursinho.
      </EtapaSubtitulo>

      <Resumo>
        <Linha $isMobile={isMobile}><strong>Nome</strong><span>{respostas.nome || '—'}</span></Linha>
        <Linha $isMobile={isMobile}><strong>Email</strong><span>{respostas.email || '—'}</span></Linha>
        <Linha $isMobile={isMobile}><strong>Celular</strong><span>{respostas.celular || '—'}</span></Linha>
        <Linha $isMobile={isMobile}><strong>Escola</strong><span>{respostas.tipoEscola || '—'}</span></Linha>
        <Linha $isMobile={isMobile}><strong>Transporte</strong><span>{respostas.custoTransporte || '—'}</span></Linha>
        <Linha $isMobile={isMobile}><strong>Tempo de ida/volta</strong><span>{respostas.tempoDeslocamento || '—'}</span></Linha>
      </Resumo>
    </EtapaContainer>
  );
}

export default EtapaRevisao;