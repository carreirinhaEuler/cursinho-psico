// client/src/pages/Admin/PaginaAprovacaoProfessores.jsx
import { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../../App';
import { API_URL } from '../../services/api';

const Container = styled.div`
  padding: ${({ $isMobile }) => ($isMobile ? '1rem' : '2rem')};
  max-width: 900px;
  margin: 0 auto;
  min-height: 100vh;
  background-color: #FAFAF5;
  box-sizing: border-box;
`;

const Titulo = styled.h1`
  color: #2E6B6B;
  font-family: 'Crete Round', serif;
  font-size: ${({ $isMobile }) => ($isMobile ? '1.4rem' : '1.8rem')};
`;

const Lista = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const Item = styled.li`
  display: flex;
  flex-direction: ${({ $isMobile }) => ($isMobile ? 'column' : 'row')};
  justify-content: space-between;
  align-items: ${({ $isMobile }) => ($isMobile ? 'flex-start' : 'center')};
  gap: 1rem;
  padding: 1rem;
  background: #fff;
  border-left: 4px solid #68A84C;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  color: #1a202c;
  font-size: 0.95rem;

  strong {
    color: #2E6B6B;
  }
`;

const Botoes = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const Botao = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  color: #fff;
  transition: opacity 0.2s ease, background-color 0.2s ease;

  background-color: ${({ $variante }) =>
    $variante === 'aprovar' ? '#68A84C' : '#dc3545'};

  &:hover {
    opacity: 0.9;
  }
`;

function PaginaAprovacaoProfessores({ isMobile }) {
  const authAxios = useContext(AuthContext);
  const [professores, setProfessores] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const carregar = () => {
    setCarregando(true);
    authAxios
      .get(`${API_URL}/admin/professores/pendentes`)
      .then((r) => setProfessores(r.data.professores || []))
      .catch((e) => console.error(e))
      .finally(() => setCarregando(false));
  };

  useEffect(() => { carregar(); }, []);

  const atualizarStatus = (id, status) => {
    authAxios
      .patch(`${API_URL}/admin/professores/${id}/aprovar`, { status })
      .then(() => carregar())
      .catch((e) => console.error(e));
  };

  return (
    <Container $isMobile={isMobile}>
      <Titulo $isMobile={isMobile}>Professores pendentes</Titulo>
      {carregando ? (
        <p>Carregando...</p>
      ) : professores.length === 0 ? (
        <p>Nenhum professor pendente.</p>
      ) : (
        <Lista>
          {professores.map((p) => (
            <Item key={p._id} $isMobile={isMobile}>
              <Info>
                <strong>{p.nome} {p.sobrenome || ''}</strong>
                <span>{p.email}</span>
                <span>Matéria: {p.materiaProf}</span>
              </Info>
              <Botoes>
                <Botao $variante="aprovar" onClick={() => atualizarStatus(p._id, 'aprovado')}>
                  Aprovar
                </Botao>
                <Botao $variante="rejeitar" onClick={() => atualizarStatus(p._id, 'rejeitado')}>
                  Rejeitar
                </Botao>
              </Botoes>
            </Item>
          ))}
        </Lista>
      )}
    </Container>
  );
}

export default PaginaAprovacaoProfessores;