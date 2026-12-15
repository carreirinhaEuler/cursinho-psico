// src/pages/PaginaCalendario.js
import React, { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../App';

// ─── Cores por tipo (baseadas na imagem) ───
const CORES_POR_TIPO = {
  'Formação de Docentes': '#7B4B2A',
  'Semana Zero': '#F2D7C2',
  'Férias / Suspensão de Aulas': '#00D8D8',
  'Quinzena Básica': '#F5C400',
  'Reunião de Gestão': '#F28B82',
  'Crise Convida': '#1A1A1A',
  'Simulados': '#A8D1F0',
  'Fórum e Sarau': '#E01414',
  'Férias': '#D8A7D8',
  'Semana de Revisão ENEM': '#A8D8A8',
  'Semana de Revisão FUVEST': '#8C7BB8',
  'Saída de Campus': '#68A84C',
  'Outro': '#D9D9D9',
};

const TIPOS = Object.keys(CORES_POR_TIPO);

const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

const DIAS_SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

// ─── Eventos padrão (baseados na imagem) ───
// Cada evento: { tipo, inicio: 'YYYY-MM-DD', fim?: 'YYYY-MM-DD', titulo?: string }
const EVENTOS_PADRAO = [
  // Janeiro
  { tipo: 'Semana Zero', inicio: '2026-01-05', fim: '2026-01-09' },
  { tipo: 'Férias / Suspensão de Aulas', inicio: '2026-01-19', fim: '2026-01-19' },

  // Fevereiro
  { tipo: 'Formação de Docentes', inicio: '2026-02-02', fim: '2026-02-06' },
  { tipo: 'Reunião de Gestão', inicio: '2026-02-10', fim: '2026-02-10' },
  { tipo: 'Férias / Suspensão de Aulas', inicio: '2026-02-16', fim: '2026-02-21' },
  { tipo: 'Quinzena Básica', inicio: '2026-02-23', fim: '2026-02-27' },

  // Março
  { tipo: 'Quinzena Básica', inicio: '2026-03-02', fim: '2026-03-06' },
  { tipo: 'Reunião de Gestão', inicio: '2026-03-18', fim: '2026-03-18' },

  // Abril
  { tipo: 'Férias / Suspensão de Aulas', inicio: '2026-04-03', fim: '2026-04-03' },
  { tipo: 'Férias / Suspensão de Aulas', inicio: '2026-04-20', fim: '2026-04-21' },
  { tipo: 'Férias / Suspensão de Aulas', inicio: '2026-04-30', fim: '2026-04-30' },

  // Maio
  { tipo: 'Formação de Docentes', inicio: '2026-05-01', fim: '2026-05-01' },
  { tipo: 'Quinzena Básica', inicio: '2026-05-25', fim: '2026-05-29' },

  // Junho
  { tipo: 'Férias / Suspensão de Aulas', inicio: '2026-06-04', fim: '2026-06-05' },
  { tipo: 'Férias / Suspensão de Aulas', inicio: '2026-06-19', fim: '2026-06-19' },
  { tipo: 'Quinzena Básica', inicio: '2026-06-24', fim: '2026-06-30' },

  // Julho
  { tipo: 'Férias / Suspensão de Aulas', inicio: '2026-07-09', fim: '2026-07-10' },
  { tipo: 'Fórum e Sarau', inicio: '2026-07-13', fim: '2026-07-18' },
  { tipo: 'Fórum e Sarau', inicio: '2026-07-27', fim: '2026-07-31' },

  // Agosto
  { tipo: 'Quinzena Básica', inicio: '2026-08-03', fim: '2026-08-03' },
  { tipo: 'Simulados', inicio: '2026-08-26', fim: '2026-08-27' },

  // Setembro
  { tipo: 'Formação de Docentes', inicio: '2026-09-06', fim: '2026-09-06' },
  { tipo: 'Crise Convida', inicio: '2026-09-14', fim: '2026-09-17' },

  // Outubro
  { tipo: 'Formação de Docentes', inicio: '2026-10-12', fim: '2026-10-12' },
  { tipo: 'Crise Convida', inicio: '2026-10-22', fim: '2026-10-22' },

  // Novembro
  { tipo: 'Férias / Suspensão de Aulas', inicio: '2026-11-01', fim: '2026-11-02' },
  { tipo: 'Quinzena Básica', inicio: '2026-11-03', fim: '2026-11-06' },
  { tipo: 'Crise Convida', inicio: '2026-11-08', fim: '2026-11-12' },
  { tipo: 'Fórum e Sarau', inicio: '2026-11-16', fim: '2026-11-18' },

  // Dezembro
  { tipo: 'Férias / Suspensão de Aulas', inicio: '2026-12-01', fim: '2026-12-01' },
  { tipo: 'Formação de Docentes', inicio: '2026-12-08', fim: '2026-12-09' },
];

// ─── Styled ───
const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  box-sizing: border-box;
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Titulo = styled.h1`
  color: #2E6B6B;
  font-family: "Crete Round", serif;
  font-size: ${({ $isMobile }) => ($isMobile ? '1.8rem' : '2.5rem')};
  text-align: center;
  margin: 0;
`;

const Subtitulo = styled.p`
  color: #666;
  text-align: center;
  margin: 0;
  font-size: 0.95rem;
`;

const AnoSelector = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  align-items: center;
  margin: 1rem 0;

  button {
    background-color: #2E6B6B;
    color: #fff;
    border: none;
    border-radius: 6px;
    padding: 0.4rem 0.8rem;
    cursor: pointer;
    font-weight: 600;
  }

  span {
    font-size: 1.2rem;
    font-weight: 700;
    color: #2E6B6B;
  }
`;

const CalendarioGrid = styled.div`
  display: grid;
  grid-template-columns: 90px repeat(12, 1fr);
  gap: 2px;
  background-color: #000;
  padding: 2px;
  border: 2px solid #000;
  overflow-x: auto;
  font-family: Arial, sans-serif;
`;

const HeaderCell = styled.div`
  background-color: #fff;
  text-align: center;
  font-weight: 700;
  font-size: 0.75rem;
  padding: 4px 0;
  min-width: 28px;
`;

const MesCell = styled.div`
  background-color: #fff;
  text-align: right;
  font-weight: 700;
  font-size: 0.8rem;
  padding: 2px 6px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  border-right: 2px solid #000;
`;

const DiaCell = styled.div`
  background-color: ${({ $cor }) => $cor || '#fff'};
  color: ${({ $cor }) => {
    if (!$cor) return '#000';
    if ($cor === '#1A1A1A' || $cor === '#7B4B2A' || $cor === '#E01414') return '#fff';
    return '#000';
  }};
  text-align: center;
  font-size: 0.75rem;
  padding: 4px 2px;
  min-height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${({ $cor }) => ($cor ? 700 : 400)};
`;

const Legenda = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
  justify-content: center;
`;

const LegendaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  background-color: ${({ $cor }) => $cor};
  color: ${({ $cor }) => ($cor === '#1A1A1A' || $cor === '#7B4B2A' || $cor === '#E01414' ? '#fff' : '#000')};
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  font-weight: 600;
  border: 1px solid #999;
`;

const FormBox = styled.form`
  background-color: #f8f8f8;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: grid;
  grid-template-columns: ${({ $isMobile }) => ($isMobile ? '1fr' : '1fr 1fr 1fr 1fr 1fr auto')};
  gap: 0.5rem;
  align-items: end;
  margin-top: 1.5rem;
  width: 100%;
  max-width: 1200px;

  label {
    font-size: 0.75rem;
    font-weight: 600;
    color: #2E6B6B;
    display: block;
    margin-bottom: 0.2rem;
  }

  input, select {
    padding: 0.4rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 0.85rem;
    width: 100%;
    box-sizing: border-box;
  }
`;

const Botao = styled.button`
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: none;
  font-weight: 600;
  background-color: #2E6B6B;
  color: #fff;

  &:hover {
    background-color: #1f4d4d;
  }
`;

function PaginaCalendario(props) {
  const authAxios = useContext(AuthContext);
  const [eventos, setEventos] = useState(EVENTOS_PADRAO);
  const [ano, setAno] = useState(2026);
  const [form, setForm] = useState({
    titulo: '',
    tipo: 'Saída de Campus',
    dataInicio: '',
    dataFim: '',
    descricao: '',
  });

  const isAdmin = (() => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return false;
      const decoded = JSON.parse(atob(token.split('.')[1]));
      return (decoded.role || decoded.tipo || decoded.perfil || '').toLowerCase() === 'administrador';
    } catch {
      return false;
    }
  })();

  // Busca eventos do backend (se houver) e mescla com os padrão
  useEffect(() => {
    const buscar = async () => {
      try {
        const response = await authAxios.get('http://localhost:3003/calendario');
        if (Array.isArray(response.data) && response.data.length > 0) {
          // Converte os eventos do backend para o formato interno
          const doBanco = response.data.map((ev) => ({
            tipo: ev.tipo,
            inicio: ev.dataInicio?.slice(0, 10),
            fim: ev.dataFim ? ev.dataFim.slice(0, 10) : undefined,
            titulo: ev.titulo,
          }));
          setEventos([...EVENTOS_PADRAO, ...doBanco]);
        }
      } catch {
        // mantém só os padrão
      }
    };
    buscar();
  }, [authAxios]);

  // Helpers para datas
  const diasNoMes = (ano, mes) => new Date(ano, mes + 1, 0).getDate();
  const primeiroDiaSemana = (ano, mes) => new Date(ano, mes, 1).getDay(); // 0 = domingo

  const eventoNoDia = (ano, mes, dia) => {
    const data = new Date(ano, mes, dia);
    for (const ev of eventos) {
      const inicio = new Date(ev.inicio + 'T00:00:00');
      const fim = ev.fim ? new Date(ev.fim + 'T00:00:00') : inicio;
      if (data >= inicio && data <= fim) {
        return ev.tipo;
      }
    }
    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await authAxios.post('http://localhost:3003/calendario', form);
      setForm({ titulo: '', tipo: 'Saída de Campus', dataInicio: '', dataFim: '', descricao: '' });
      // recarrega
      const response = await authAxios.get('http://localhost:3003/calendario');
      if (Array.isArray(response.data)) {
        const doBanco = response.data.map((ev) => ({
          tipo: ev.tipo,
          inicio: ev.dataInicio?.slice(0, 10),
          fim: ev.dataFim ? ev.dataFim.slice(0, 10) : undefined,
          titulo: ev.titulo,
        }));
        setEventos([...EVENTOS_PADRAO, ...doBanco]);
      }
    } catch {
      alert('Não foi possível criar o evento.');
    }
  };

  return (
    <Container>
      <Wrapper>
        <Titulo $isMobile={props.isMobile}>Calendário {ano}</Titulo>
        <Subtitulo>Cursinho da Psico — datas, eventos e formações</Subtitulo>

        <AnoSelector>
          <button onClick={() => setAno((a) => a - 1)}>‹</button>
          <span>{ano}</span>
          <button onClick={() => setAno((a) => a + 1)}>›</button>
        </AnoSelector>

        <CalendarioGrid>
          {/* Cabeçalho: "Mês" + dias da semana */}
          <HeaderCell style={{ borderRight: '2px solid #000' }}>Mês</HeaderCell>
          {DIAS_SEMANA.map((d, i) => (
            <HeaderCell key={i}>{d}</HeaderCell>
          ))}

          {/* Linhas dos meses */}
          {MESES.map((mesNome, mesIdx) => {
            const total = diasNoMes(ano, mesIdx);
            const offset = primeiroDiaSemana(ano, mesIdx);
            const cells = [];

            for (let i = 0; i < offset; i++) {
              cells.push(<DiaCell key={`vazio-${mesIdx}-${i}`} />);
            }
            for (let d = 1; d <= total; d++) {
              const tipo = eventoNoDia(ano, mesIdx, d);
              const cor = tipo ? CORES_POR_TIPO[tipo] : null;
              cells.push(
                <DiaCell key={`dia-${mesIdx}-${d}`} $cor={cor} title={tipo || ''}>
                  {d}
                </DiaCell>
              );
            }
            // Completa até múltiplo de 7 (opcional)
            while (cells.length % 7 !== 0) {
              cells.push(<DiaCell key={`fim-${mesIdx}-${cells.length}`} />);
            }

            return (
              <React.Fragment key={mesNome}>
                <MesCell>{mesNome}</MesCell>
                {cells}
              </React.Fragment>
            );
          })}
        </CalendarioGrid>

        <Legenda>
          {TIPOS.map((t) => (
            <LegendaItem key={t} $cor={CORES_POR_TIPO[t]}>
              {t}
            </LegendaItem>
          ))}
        </Legenda>

        {isAdmin && (
          <FormBox $isMobile={props.isMobile} onSubmit={handleSubmit}>
            <div>
              <label>Título</label>
              <input name="titulo" value={form.titulo} onChange={handleChange} required />
            </div>
            <div>
              <label>Tipo</label>
              <select name="tipo" value={form.tipo} onChange={handleChange}>
                {TIPOS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label>Início</label>
              <input type="date" name="dataInicio" value={form.dataInicio} onChange={handleChange} required />
            </div>
            <div>
              <label>Fim (opcional)</label>
              <input type="date" name="dataFim" value={form.dataFim} onChange={handleChange} />
            </div>
            <div>
              <label>Descrição</label>
              <input name="descricao" value={form.descricao} onChange={handleChange} />
            </div>
            <Botao type="submit">Adicionar</Botao>
          </FormBox>
        )}
      </Wrapper>
    </Container>
  );
}

export default PaginaCalendario;