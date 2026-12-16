// src/components/Administrador/Alunos/GerenciadorAlunos.js
import React, { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../../../App';
import { API_URL } from '../../../services/api';
import { theme } from '../../../styles/theme';

const Box = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.radii.lg};
  padding: 1.5rem;
  box-shadow: ${theme.shadows.sm};
`;

const Secao = styled.div`
  margin-bottom: 2rem;
  h3 { color: ${theme.colors.primary}; margin-bottom: 0.5rem; }
`;

const ControleMatricula = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: ${theme.colors.background};
  padding: 1rem;
  border-radius: ${theme.radii.md};
  border-left: 4px solid ${theme.colors.primary};
  margin-bottom: 1rem;

  .linha-datas {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }

  label {
    display: flex;
    flex-direction: column;
    font-size: 0.8rem;
    font-weight: 600;
    color: ${theme.colors.primary};
    gap: 0.25rem;
  }

  input[type="date"] {
    padding: 0.4rem;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radii.sm};
  }
`;

const Tabela = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;

  th, td {
    padding: 0.5rem;
    border-bottom: 1px solid ${theme.colors.border};
    text-align: left;
  }

  th {
    background: ${theme.colors.background};
    color: ${theme.colors.primary};
  }
`;

const InputSala = styled.input`
  width: 90px;
  padding: 0.3rem;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.sm};
  font-size: 0.8rem;
`;

const Botao = styled.button`
  background: ${theme.colors.primary};
  color: #fff;
  border: none;
  border-radius: ${theme.radii.sm};
  padding: 0.3rem 0.6rem;
  cursor: pointer;
  font-size: 0.75rem;
  margin-left: 0.4rem;

  &:hover { background: ${theme.colors.primaryDark}; }
`;

const Badge = styled.span`
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${({ $status }) => {
    switch ($status) {
      case 'inscrito': return '#F5C400';
      case 'em_espera': return '#A8D1F0';
      case 'chamado': return '#F28B82';
      case 'matriculado': return '#68A84C';
      default: return '#D9D9D9';
    }
  }};
`;

function GerenciadorAlunos({ ano, configMatricula, onAtualizarConfig }) {
  const authAxios = useContext(AuthContext);
  const [alunos, setAlunos] = useState([]);
  const [dataAbertura, setDataAbertura] = useState('');
  const [dataEncerramento, setDataEncerramento] = useState('');

  useEffect(() => {
    if (configMatricula) {
      setDataAbertura(
        configMatricula.dataAbertura
          ? configMatricula.dataAbertura.slice(0, 10)
          : new Date().toISOString().slice(0, 10)
      );
      setDataEncerramento(
        configMatricula.dataEncerramento
          ? configMatricula.dataEncerramento.slice(0, 10)
          : ''
      );
    }
  }, [configMatricula]);

  const carregar = async () => {
    try {
      const res = await authAxios.get(`${API_URL}/matricula/alunos/${ano}`);
      setAlunos(res.data || []);
    } catch {
      setAlunos([]);
    }
  };

  useEffect(() => {
    carregar();
  }, [ano, authAxios]);

  const ativos = alunos.filter((a) => a.status === 'matriculado');
  const tabelaPontuacao = alunos
    .filter((a) => a.status === 'inscrito')
    .sort((a, b) => b.pontuacao - a.pontuacao);
  const listaEspera = alunos
    .filter((a) => a.status === 'em_espera')
    .sort((a, b) => a.ordemEnvio - b.ordemEnvio);
  const chamados = alunos.filter((a) => a.status === 'chamado');

  const abrirInscricoes = async () => {
    if (!dataEncerramento) return alert('Defina a data de encerramento.');
    await authAxios.put(`${API_URL}/matricula/config/${ano}`, {
      inscricoesAbertas: true,
      dataAbertura: dataAbertura || new Date().toISOString(),
      dataEncerramento,
      modoPosEncerramento: configMatricula?.modoPosEncerramento || 'lista_espera',
    });
    onAtualizarConfig();
  };

  const encerrarInscricoes = async () => {
    await authAxios.put(`${API_URL}/matricula/config/${ano}`, {
      inscricoesAbertas: false,
      dataAbertura: configMatricula?.dataAbertura || dataAbertura,
      dataEncerramento: configMatricula?.dataEncerramento || dataEncerramento,
      modoPosEncerramento: configMatricula?.modoPosEncerramento || 'lista_espera',
    });
    onAtualizarConfig();
  };

  const salvarSala = async (id, sala) => {
    try {
      await authAxios.put(`${API_URL}/matricula/aluno/${id}/sala`, { sala });
      carregar();
    } catch {
      alert('Não foi possível salvar a sala.');
    }
  };

  return (
    <Box>
      <Secao>
        <h2>Gestão de Matrículas — {ano}</h2>
        <ControleMatricula>
          <div>
            <strong>Status:</strong>{' '}
            {configMatricula?.inscricoesAbertas ? 'ABERTAS' : 'ENCERRADAS'}
          </div>
          <div className="linha-datas">
            <label>
              Data de abertura
              <input
                type="date"
                value={dataAbertura}
                onChange={(e) => setDataAbertura(e.target.value)}
              />
            </label>
            <label>
              Data de encerramento
              <input
                type="date"
                value={dataEncerramento}
                onChange={(e) => setDataEncerramento(e.target.value)}
              />
            </label>
          </div>
          {configMatricula?.inscricoesAbertas ? (
            <Botao onClick={encerrarInscricoes}>Encerrar Inscrições</Botao>
          ) : (
            <Botao onClick={abrirInscricoes}>Abrir Inscrições</Botao>
          )}
        </ControleMatricula>
      </Secao>

      <Secao>
        <h3>Alunos Ativos ({ativos.length})</h3>
        <Tabela>
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Telefone</th>
              <th>Sala</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {ativos.map((a) => (
              <tr key={a._id}>
                <td>{a.nome}</td>
                <td>{a.email}</td>
                <td>{a.telefone}</td>
                <td>
                  <InputSala
                    defaultValue={a.sala || ''}
                    id={`sala-${a._id}`}
                    placeholder="Ex: Sala 15"
                  />
                  <Botao
                    type="button"
                    onClick={() =>
                      salvarSala(
                        a._id,
                        document.getElementById(`sala-${a._id}`).value
                      )
                    }
                  >
                    Salvar
                  </Botao>
                </td>
                <td><Badge $status={a.status}>Matriculado</Badge></td>
              </tr>
            ))}
          </tbody>
        </Tabela>
      </Secao>

      <Secao>
        <h3>Tabela de Pontuação ({tabelaPontuacao.length})</h3>
        <Tabela>
          <thead>
            <tr><th>Posição</th><th>Nome</th><th>Pontuação</th><th>Ação</th></tr>
          </thead>
          <tbody>
            {tabelaPontuacao.map((a, idx) => (
              <tr key={a._id}>
                <td>{idx + 1}º</td>
                <td>{a.nome}</td>
                <td>{a.pontuacao}</td>
                <td>
                  <Botao
                    onClick={async () => {
                      await authAxios.post(`${API_URL}/matricula/chamar/${a._id}`);
                      carregar();
                    }}
                  >
                    Chamar
                  </Botao>
                </td>
              </tr>
            ))}
          </tbody>
        </Tabela>
      </Secao>

      <Secao>
        <h3>Lista de Espera ({listaEspera.length})</h3>
        <Tabela>
          <thead>
            <tr><th>Ordem</th><th>Nome</th><th>E-mail</th><th>Ação</th></tr>
          </thead>
          <tbody>
            {listaEspera.map((a) => (
              <tr key={a._id}>
                <td>{a.ordemEnvio}º</td>
                <td>{a.nome}</td>
                <td>{a.email}</td>
                <td>
                  <Botao
                    onClick={async () => {
                      await authAxios.post(`${API_URL}/matricula/chamar/${a._id}`);
                      carregar();
                    }}
                  >
                    Chamar
                  </Botao>
                </td>
              </tr>
            ))}
          </tbody>
        </Tabela>
      </Secao>

      {chamados.length > 0 && (
        <Secao>
          <h3>Aguardando Confirmação ({chamados.length})</h3>
          <Tabela>
            <thead>
              <tr><th>Nome</th><th>Telefone</th><th>Ação</th></tr>
            </thead>
            <tbody>
              {chamados.map((a) => (
                <tr key={a._id}>
                  <td>{a.nome}</td>
                  <td>{a.telefone}</td>
                  <td>
                    <Botao
                      onClick={async () => {
                        await authAxios.put(
                          `${API_URL}/matricula/confirmar/${a._id}`,
                          { comprovanteUrl: 'confirmado-manualmente' }
                        );
                        carregar();
                      }}
                    >
                      Confirmar Matrícula
                    </Botao>
                  </td>
                </tr>
              ))}
            </tbody>
          </Tabela>
        </Secao>
      )}
    </Box>
  );
}

export default GerenciadorAlunos;