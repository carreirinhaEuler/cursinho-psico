import React from 'react';
import styled from 'styled-components';

const Box = styled.div`
  background: #fff;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;

export default function GerenciadorFinanceiro({ ano }) {
  return (
    <Box>
      <h2>Financeiro — {ano}</h2>
      <p>Módulo financeiro em construção para o ano {ano}.</p>
    </Box>
  );
}