// src/components/Administrador/Alunos/GerenciadorAlunos.js
import React, { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../../../App';
import { API_URL } from '../../../services/api';

const Box = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;

const Secao = styled.div`
  margin-bottom: 2rem;

  h3 {
    color: #2E6B6B;
    margin-bottom: 0.5rem;
  }
`;

const Tabela = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;

  th, td {
    padding: 0.5rem;
    border-bottom: 1px solid #eee;
    text-align: left;
  }

  th {
    background: #f4f6fa;
    color: #333;
  }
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

const Botao = styled.button`
  background: #2E6B6B;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.35rem 0.7rem;
  cursor: pointer;
  font-size: 0.75rem;
  margin-right: 0.3rem;

  &:hover { background: #1f4d4d; }
`;

function GerenciadorAlunos({ ano, configMatricula, onAtualizarConfig }) {
  const authAxios = useContext(AuthContext);
  const [alunos, setAlunos] = useState([]);

  const carregar = async () => {
    try {
      const res = await authAxios.get(`${API_URL}/matricula/alunos/${ano}`);
      setAlunos(res.data);
    } catch {
      setAlunos([]);
    }
  };

  useEffect(() => {
    carregar();
  }, [ano, authAxios]);

  const ativos = alunos.filter((a) => a.status === 'matriculado');
  const tabelaPontuacao = alunos.filter((a) => a.status === 'inscrito').sort((a, b) => b.pontuacao - a.pontuacao);
  const listaEspera = alunos.filter((a) => a.status === 'em_espera').sort((a, b) => a.ordemEnvio - b.ordemEnvio);
  const chamados = alunos.filter((a) => a.status === 'chamado');

  const alternarInscricoes = async () => {
    const novoEstado = !configMatricula?.inscricoesAbertas;
    await authAxios.put(`${API_URL}/matricula/config/${ano}`, {
      inscricoesAbertas: novoEstado,
      dataEncerramento: configMatricula?.dataEncerramento || new Date(Date.now() + 30 * 86400000),
      modoPosEncerramento: configMatricula?.modoPosEncerramento || 'lista_espera',
    });
    onAtualizarConfig();
  };

  return (
    <Box>
      <Secao>
        <h2>Gestão de Matrículas — {ano}</h2>
        <p>
          Inscrições: <strong>{configMatricula?.inscricoesAbertas ? 'ABERTAS' : 'ENCERRADAS'}</strong>
        </p>
        <Botao onClick={alternarInscricoes}>
          {configMatricula?.inscricoesAbertas ? 'Encerrar Inscrições' : 'Abrir Inscrições'}
        </Botao>
      </Secao>

      <Secao>
        <h3>Alunos Ativos ({ativos.length})</h3>
        <Tabela>
          <thead>
            <tr><th>Nome</th><th>E-mail</th><th>Telefone</th><th>Status</th></tr>
          </thead>
          <tbody>
            {ativos.map((a) => (
              <tr key={a._id}>
                <td>{a.nome}</td><td>{a.email}</td><td>{a.telefone}</td>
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
                <td>{idx + 1}º</td><td>{a.nome}</td><td>{a.pontuacao}</td>
                <td>
                  <Botao onClick={async () => {
                    await authAxios.post(`${API_URL}/matricula/chamar/${a._id}`);
                    carregar();
                  }}>Chamar</Botao>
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
                <td>{a.ordemEnvio}º</td><td>{a.nome}</td><td>{a.email}</td>
                <td>
                  <Botao onClick={async () => {
                    await authAxios.post(`${API_URL}/matricula/chamar/${a._id}`);
                    carregar();
                  }}>Chamar</Botao>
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
                  <td>{a.nome}</td><td>{a.telefone}</td>
                  <td>
                    <Botao onClick={async () => {
                      await authAxios.put(`${API_URL}/matricula/confirmar/${a._id}`, { comprovanteUrl: 'confirmado-manualmente' });
                      carregar();
                    }}>Confirmar Matrícula</Botao>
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