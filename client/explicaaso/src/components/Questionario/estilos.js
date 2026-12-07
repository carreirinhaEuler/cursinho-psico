// client/src/components/Questionario/estilos.js
import styled from 'styled-components';

export const EtapaContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: ${({ $isMobile }) => ($isMobile ? '1rem' : '1.25rem')};
`;

export const EtapaTitulo = styled.h2`
  color: #003466;
  font-size: ${({ $isMobile }) => ($isMobile ? '1.25rem' : '1.6rem')};
  margin: 0 0 0.5rem 0;
  font-family: 'Raleway', sans-serif;
`;

export const EtapaSubtitulo = styled.p`
  color: #4a5568;
  font-size: ${({ $isMobile }) => ($isMobile ? '0.85rem' : '0.95rem')};
  margin: 0 0 1rem 0;
  line-height: 1.4;
`;

export const Campo = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 0.35rem;
`;

export const Label = styled.label`
  color: #003466;
  font-size: ${({ $isMobile }) => ($isMobile ? '0.9rem' : '1rem')};
  font-weight: 600;
`;

export const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  height: 44px; /* mínimo recomendado para toque no mobile */
  padding: 0 12px;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  font-size: 16px; /* 16px evita zoom automático no iOS */
  background-color: #fff;
  color: #1a202c;
  outline: none;

  &:focus {
    border-color: #003466;
    box-shadow: 0 0 0 3px rgba(0, 52, 102, 0.15);
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  box-sizing: border-box;
  min-height: 96px;
  padding: 10px 12px;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  font-size: 16px;
  background-color: #fff;
  color: #1a202c;
  outline: none;
  resize: vertical;

  &:focus {
    border-color: #003466;
    box-shadow: 0 0 0 3px rgba(0, 52, 102, 0.15);
  }
`;

export const Select = styled.select`
  width: 100%;
  box-sizing: border-box;
  height: 44px;
  padding: 0 12px;
  border: 1px solid #cbd5e0;
  border-radius: 6px;
  font-size: 16px;
  background-color: #fff;
  color: #1a202c;
  outline: none;

  &:focus {
    border-color: #003466;
    box-shadow: 0 0 0 3px rgba(0, 52, 102, 0.15);
  }
`;

export const GrupoOpcoes = styled.div`
  display: flex;
  flex-direction: ${({ $isMobile }) => ($isMobile ? 'column' : 'row')};
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const OpcaoRadio = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.8rem;
  border: 1px solid ${({ $selecionado }) => ($selecionado ? '#003466' : '#cbd5e0')};
  background-color: ${({ $selecionado }) => ($selecionado ? '#e6f0fa' : '#fff')};
  border-radius: 6px;
  cursor: pointer;
  font-size: ${({ $isMobile }) => ($isMobile ? '0.9rem' : '0.95rem')};
  color: #1a202c;
  user-select: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  input {
    accent-color: #003466;
  }
`;

export const LinhaDupla = styled.div`
  display: flex;
  flex-direction: ${({ $isMobile }) => ($isMobile ? 'column' : 'row')};
  gap: 1rem;
  width: 100%;

  > * {
    flex: 1;
  }
`;

export const MensagemErro = styled.p`
  color: #c82333;
  font-size: 0.85rem;
  margin: 0.25rem 0 0 0;
`;