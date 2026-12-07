// client/src/components/Questionario/NavegacaoWizard.jsx
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  flex-direction: ${({ $isMobile }) => ($isMobile ? 'column-reverse' : 'row')};
  justify-content: ${({ $isMobile }) => ($isMobile ? 'stretch' : 'space-between')};
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  margin-top: 1.5rem;
`;

const Botao = styled.button`
  width: ${({ $isMobile }) => ($isMobile ? '100%' : 'auto')};
  min-width: 140px;
  height: 48px;
  padding: 0 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
  border: 2px solid transparent;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  /* variante primária (Avançar/Enviar) */
  background-color: ${({ $variante }) =>
    $variante === 'primaria' ? '#003466' : '#fff'};
  color: ${({ $variante }) => ($variante === 'primaria' ? '#fff' : '#003466')};
  border-color: ${({ $variante }) =>
    $variante === 'primaria' ? '#003466' : '#003466'};

  &:hover:not(:disabled) {
    background-color: ${({ $variante }) =>
      $variante === 'primaria' ? '#002549' : '#e6f0fa'};
  }
`;

const BotaoEnviar = styled(Botao)`
  background-color: #ffcc00;
  color: #003466;
  border-color: #ffcc00;

  &:hover:not(:disabled) {
    background-color: #ffbf00;
  }
`;

function NavegacaoWizard({
  isMobile,
  etapaAtual,
  totalEtapas,
  onVoltar,
  onAvancar,
  onEnviar,
  enviando,
}) {
  const ehPrimeira = etapaAtual === 0;
  const ehUltima = etapaAtual === totalEtapas - 1;

  return (
    <Container $isMobile={isMobile}>
      {!ehPrimeira ? (
        <Botao type="button" onClick={onVoltar} $isMobile={isMobile} disabled={enviando}>
          Voltar
        </Botao>
      ) : (
        <span />
      )}

      {ehUltima ? (
        <BotaoEnviar
          type="button"
          onClick={onEnviar}
          $isMobile={isMobile}
          $variante="primaria"
          disabled={enviando}
        >
          {enviando ? 'Enviando...' : 'Finalizar cadastro'}
        </BotaoEnviar>
      ) : (
        <Botao
          type="button"
          onClick={onAvancar}
          $isMobile={isMobile}
          $variante="primaria"
          disabled={enviando}
        >
          Avançar
        </Botao>
      )}
    </Container>
  );
}

export default NavegacaoWizard;