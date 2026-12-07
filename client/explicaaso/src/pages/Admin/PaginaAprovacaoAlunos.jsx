import { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../../App';

const Container = styled.div`
  padding: ${({ $isMobile }) => ($isMobile ? '1rem' : '2rem')};
  max-width: 900px;
  margin: 0 auto;
`;

const Titulo = styled.h1`
  color: #003466;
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
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  color: #1a202c;
  font-size: 0.95rem;
  strong { color: #003466; }
`;

const Botoes = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const Botao = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  color: #fff;
  background-color: ${({ $variante }) => {
    if ($variante === 'aprovar') return '#28a745';
    if ($variante === 'matricular') return '#007bff';
    return '#dc3545';
  }};
  &:hover { opacity: 0.9; }
`;

function PaginaAprovacaoAlunos({ isMobile }) {
  const authAxios = useContext(AuthContext);
  const [alunos, setAlunos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const carregar = () => {
    setCarregando(true);
    authAxios
      .get('http://localhost:3003/admin/alunos/pendentes')
      .then((r) => setAlunos(r.data.alunos || []))
      .catch((e) => console.error(e))
      .finally(() => setCarregando(false));
  };

  useEffect(() => { carregar(); }, []);

  const atualizarStatus = (id, status) => {
    authAxios
      .patch(`http://localhost:3003/admin/alunos/${id}/status`, { status })
      .then(() => carregar())
      .catch((e) => console.error(e));
  };

  return (
    <Container $isMobile={isMobile}>
      <Titulo $isMobile={isMobile}>Alunos pendentes</Titulo>
      {carregando ? (
        <p>Carregando...</p>
      ) : alunos.length === 0 ? (
        <p>Nenhum aluno pendente.</p>
      ) : (
        <Lista>
          {alunos.map((a) => (
            <Item key={a._id} $isMobile={isMobile}>
              <Info>
                <strong>{a.nome} {a.sobrenome || ''}</strong>
                <span>{a.email}</span>
                {a.turma && <span>Turma: {a.turma}</span>}
                {a.matricula && <span>Matrícula: {a.matricula}</span>}
                {a.curso && <span>Curso: {a.curso}</span>}
                <span>Status atual: {a.statusListaEspera || '—'}</span>
              </Info>
              <Botoes>
                <Botao $variante="aprovar" onClick={() => atualizarStatus(a._id, 'aprovado')}>
                  Aprovar
                </Botao>
                <Botao $variante="matricular" onClick={() => atualizarStatus(a._id, 'matriculado')}>
                  Matricular
                </Botao>
                <Botao $variante="rejeitar" onClick={() => atualizarStatus(a._id, 'rejeitado')}>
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

export default PaginaAprovacaoAlunos;