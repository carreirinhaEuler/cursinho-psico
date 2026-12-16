// src/pages/PaginaAdministrador.js
import React, { useState, useContext, useEffect } from 'react';
import styled from 'styled-components';
import { useSearchParams } from 'react-router-dom';
import { AuthContext } from '../App';
import { API_URL } from '../services/api';
import DashboardLayout from '../components/Layout/DashboardLayout';
import { theme } from '../styles/theme';
import GerenciadorAlunos from '../components/Administrador/Alunos/GerenciadorAlunos';
import GerenciadorFinanceiro from '../components/Administrador/Financeiro/GerenciadorFinanceiro';
import GerenciadorSimulados from '../components/Administrador/Simulados/GerenciadorSimulados';
import AdminMaterias from '../components/Administrador/Materias';

const AnoSelector = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};

  button {
    background: ${theme.colors.primary};
    color: #fff;
    border: none;
    border-radius: ${theme.radii.sm};
    padding: 0.4rem 0.8rem;
    cursor: pointer;
  }

  span {
    font-weight: 700;
    font-size: 1.1rem;
    color: ${theme.colors.primary};
  }
`;

function PaginaAdministrador({ isMobile }) {
  const authAxios = useContext(AuthContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const [anoSelecionado, setAnoSelecionado] = useState(
    () => Number(searchParams.get('ano')) || 2026
  );
  const [abaAtiva, setAbaAtiva] = useState(
    () => searchParams.get('aba') || 'alunos'
  );
  const [configMatricula, setConfigMatricula] = useState(null);

  useEffect(() => {
    const buscarConfig = async () => {
      try {
        const res = await authAxios.get(`${API_URL}/matricula/config/${anoSelecionado}`);
        setConfigMatricula(res.data);
      } catch {
        setConfigMatricula(null);
      }
    };
    buscarConfig();
  }, [anoSelecionado, authAxios]);

  const mudarAba = (novaAba) => {
    setAbaAtiva(novaAba);
    setSearchParams({ ano: anoSelecionado, aba: novaAba });
  };

  const mudarAno = (novoAno) => {
    setAnoSelecionado(novoAno);
    setSearchParams({ ano: novoAno, aba: abaAtiva });
  };

  return (
    <DashboardLayout
      title="Painel Administrativo"
      subtitle={`Gestão do cursinho — Ano ${anoSelecionado}`}
      isMobile={isMobile}
      navItems={[
        { key: 'alunos', label: 'Alunos' },
        { key: 'financeiro', label: 'Financeiro' },
        { key: 'simulados', label: 'Simulados' },
        { key: 'materias', label: 'Matérias' },
      ]}
      activeNav={abaAtiva}
      onNavChange={mudarAba}
    >
      <AnoSelector>
        <button onClick={() => mudarAno(anoSelecionado - 1)}>‹</button>
        <span>Ano: {anoSelecionado}</span>
        <button onClick={() => mudarAno(anoSelecionado + 1)}>›</button>
      </AnoSelector>

      {abaAtiva === 'alunos' && (
        <GerenciadorAlunos
          ano={anoSelecionado}
          configMatricula={configMatricula}
          onAtualizarConfig={() => {
            authAxios.get(`${API_URL}/matricula/config/${anoSelecionado}`)
              .then((r) => setConfigMatricula(r.data));
          }}
          isMobile={isMobile}
        />
      )}
      {abaAtiva === 'financeiro' && <GerenciadorFinanceiro ano={anoSelecionado} />}
      {abaAtiva === 'simulados' && <GerenciadorSimulados ano={anoSelecionado} />}
      {abaAtiva === 'materias' && <AdminMaterias ano={anoSelecionado} />}
    </DashboardLayout>
  );
}

export default PaginaAdministrador;