// client/src/components/Questionario/ProgressBar.jsx
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  margin-bottom: 1rem;
`;

const Info = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: ${({ $isMobile }) => ($isMobile ? '0.8rem' : '0.9rem')};
  color: #4a5568;
  font-weight: 600;
`;

const Trilha = styled.div`
  width: 100%;
  height: ${({ $isMobile }) => ($isMobile ? '6px' : '8px')};
  background-color: #e2e8f0;
  border-radius: 999px;
  overflow: hidden;
`;

const Preenchimento = styled.div`
  height: 100%;
  width: ${({ $progresso }) => `${$progresso}%`};
  background: linear-gradient(90deg, #003466, #2b6cb0);
  border-radius: 999px;
  transition: width 0.35s ease;
`;

const ListaEtapas = styled.ul`
  display: ${({ $isMobile }) => ($isMobile ? 'none' : 'flex')};
  list-style: none;
  padding: 0;
  margin: 0.5rem 0 0 0;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const EtapaItem = styled.li`
  font-size: 0.8rem;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  color: ${({ $estado }) =>
    $estado === 'atual' ? '#fff' : $estado === 'concluida' ? '#003466' : '#718096'};
  background-color: ${({ $estado }) =>
    $estado === 'atual' ? '#003466' : $estado === 'concluida' ? '#e6f0fa' : '#f7fafc'};
  border: 1px solid ${({ $estado }) => ($estado === 'pendente' ? '#e2e8f0' : 'transparent')};
  cursor: ${({ $clicavel }) => ($clicavel ? 'pointer' : 'default')};
  user-select: none;
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background-color: ${({ $clicavel, $estado }) =>
      $clicavel && $estado !== 'atual' ? '#cfe3f7' : undefined};
  }

  &:active {
    transform: ${({ $clicavel }) => ($clicavel ? 'scale(0.97)' : 'none')};
  }
`;

function ProgressBar({ etapas, etapaAtual, isMobile, onIrParaEtapa }) {
  const total = etapas.length;
  const progresso = Math.round(((etapaAtual + 1) / total) * 100);

  return (
    <Container>
      <Info $isMobile={isMobile}>
        <span>{etapas[etapaAtual].titulo}</span>
        <span>
          Etapa {etapaAtual + 1} de {total} ({progresso}%)
        </span>
      </Info>
      <Trilha $isMobile={isMobile}>
        <Preenchimento $progresso={progresso} />
      </Trilha>

      <ListaEtapas $isMobile={isMobile}>
        {etapas.map((etapa, i) => {
          const estado =
            i === etapaAtual ? 'atual' : i < etapaAtual ? 'concluida' : 'pendente';

          // Pode clicar se: tem handler E (etapa concluída OU etapa atual)
          // Não pode pular para etapas futuras.
          const clicavel = Boolean(onIrParaEtapa) && i <= etapaAtual;

          return (
            <EtapaItem
              key={etapa.id}
              $estado={estado}
              $clicavel={clicavel}
              onClick={() => {
                if (clicavel && i !== etapaAtual) onIrParaEtapa(i);
              }}
              role={clicavel ? 'button' : undefined}
              tabIndex={clicavel ? 0 : undefined}
              onKeyDown={(e) => {
                if (!clicavel) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (i !== etapaAtual) onIrParaEtapa(i);
                }
              }}
            >
              {etapa.titulo}
            </EtapaItem>
          );
        })}
      </ListaEtapas>
    </Container>
  );
}

export default ProgressBar;