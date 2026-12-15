// src/pages/PaginaCalendario.js
import React, { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../App';
import { API_URL } from '../services/api';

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

const EVENTOS_PADRAO = [
  { id: 'padrao-1', tipo: 'Semana Zero', inicio: '2026-01-05', fim: '2026-01-09', fixo: true },
  { id: 'padrao-2', tipo: 'Férias / Suspensão de Aulas', inicio: '2026-01-19', fim: '2026-01-19', fixo: true },
  { id: 'padrao-3', tipo: 'Formação de Docentes', inicio: '2026-02-02', fim: '2026-02-06', fixo: true },
  { id: 'padrao-4', tipo: 'Reunião de Gestão', inicio: '2026-02-10', fim: '2026-02-10', fixo: true },
  { id: 'padrao-5', tipo: 'Férias / Suspensão de Aulas', inicio: '2026-02-16', fim: '2026-02-21', fixo: true },
  { id: 'padrao-6', tipo: 'Quinzena Básica', inicio: '2026-02-23', fim: '2026-02-27', fixo: true },
  { id: 'padrao-7', tipo: 'Quinzena Básica', inicio: '2026-03-02', fim: '2026-03-06', fixo: true },
  { id: 'padrao-8', tipo: 'Reunião de Gestão', inicio: '2026-03-18', fim: '2026-03-18', fixo: true },
  { id: 'padrao-9', tipo: 'Férias / Suspensão de Aulas', inicio: '2026-04-03', fim: '2026-04-03', fixo: true },
  { id: 'padrao-10', tipo: 'Férias / Suspensão de Aulas', inicio: '2026-04-20', fim: '2026-04-21', fixo: true },
  { id: 'padrao-11', tipo: 'Férias / Suspensão de Aulas', inicio: '2026-04-30', fim: '2026-04-30', fixo: true },
  { id: 'padrao-12', tipo: 'Formação de Docentes', inicio: '2026-05-01', fim: '2026-05-01', fixo: true },
  { id: 'padrao-13', tipo: 'Quinzena Básica', inicio: '2026-05-25', fim: '2026-05-29', fixo: true },
  { id: 'padrao-14', tipo: 'Férias / Suspensão de Aulas', inicio: '2026-06-04', fim: '2026-06-05', fixo: true },
  { id: 'padrao-15', tipo: 'Férias / Suspensão de Aulas', inicio: '2026-06-19', fim: '2026-06-19', fixo: true },
  { id: 'padrao-16', tipo: 'Quinzena Básica', inicio: '2026-06-24', fim: '2026-06-30', fixo: true },
  { id: 'padrao-17', tipo: 'Férias / Suspensão de Aulas', inicio: '2026-07-09', fim: '2026-07-10', fixo: true },
  { id: 'padrao-18', tipo: 'Fórum e Sarau', inicio: '2026-07-13', fim: '2026-07-18', fixo: true },
  { id: 'padrao-19', tipo: 'Fórum e Sarau', inicio: '2026-07-27', fim: '2026-07-31', fixo: true },
  { id: 'padrao-20', tipo: 'Quinzena Básica', inicio: '2026-08-03', fim: '2026-08-03', fixo: true },
  { id: 'padrao-21', tipo: 'Simulados', inicio: '2026-08-26', fim: '2026-08-27', fixo: true },
  { id: 'padrao-22', tipo: 'Formação de Docentes', inicio: '2026-09-06', fim: '2026-09-06', fixo: true },
  { id: 'padrao-23', tipo: 'Crise Convida', inicio: '2026-09-14', fim: '2026-09-17', fixo: true },
  { id: 'padrao-24', tipo: 'Formação de Docentes', inicio: '2026-10-12', fim: '2026-10-12', fixo: true },
  { id: 'padrao-25', tipo: 'Crise Convida', inicio: '2026-10-22', fim: '2026-10-22', fixo: true },
  { id: 'padrao-26', tipo: 'Férias / Suspensão de Aulas', inicio: '2026-11-01', fim: '2026-11-02', fixo: true },
  { id: 'padrao-27', tipo: 'Quinzena Básica', inicio: '2026-11-03', fim: '2026-11-06', fixo: true },
  { id: 'padrao-28', tipo: 'Crise Convida', inicio: '2026-11-08', fim: '2026-11-12', fixo: true },
  { id: 'padrao-29', tipo: 'Fórum e Sarau', inicio: '2026-11-16', fim: '2026-11-18', fixo: true },
  { id: 'padrao-30', tipo: 'Férias / Suspensão de Aulas', inicio: '2026-12-01', fim: '2026-12-01', fixo: true },
  { id: 'padrao-31', tipo: 'Formação de Docentes', inicio: '2026-12-08', fim: '2026-12-09', fixo: true },
];

const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: #FAFAF5;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  box-sizing: border-box;
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1280px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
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
  margin: 0.5rem 0;

  button {
    background-color: #2E6B6B;
    color: #fff;
    border: none;
    border-radius: 6px;
    padding: 0.4rem 0.9rem;
    cursor: pointer;
    font-weight: 600;
    font-size: 1rem;

    &:hover {
      background-color: #1f4d4d;
    }
  }

  span {
    font-size: 1.3rem;
    font-weight: 700;
    color: #2E6B6B;
  }
`;

const CalendarioGrid = styled.div`
  display: grid;
  grid-template-columns: ${({ $isMobile }) => ($isMobile ? '1fr' : 'repeat(3, 1fr)')};
  gap: 1.5rem;
  width: 100%;
`;

const MesCard = styled.div`
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
`;

const MesHeader = styled.div`
  background-color: #2E6B6B;
  color: #fff;
  text-align: center;
  font-weight: 700;
  font-size: 1rem;
  padding: 0.6rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const SemanaHeader = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background-color: #f4f6fa;
  border-bottom: 1px solid #e0e0e0;
`;

const DiaSemanaCell = styled.div`
  text-align: center;
  font-weight: 700;
  font-size: 0.75rem;
  padding: 0.4rem 0;
  color: ${({ $fimSemana }) => ($fimSemana ? '#D32F2F' : '#555')};
`;

const DiasGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  padding: 0.5rem;
  gap: 2px;
`;

const DiaCell = styled.div`
  position: relative;
  background-color: ${({ $cor }) => $cor || 'transparent'};
  color: ${({ $cor }) => {
    if (!$cor) return '#000';
    if ($cor === '#1A1A1A' || $cor === '#7B4B2A' || $cor === '#E01414' || $cor === '#164B8B') return '#fff';
    return '#000';
  }};
  text-align: center;
  font-size: 0.8rem;
  min-height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${({ $cor }) => ($cor ? 700 : 400)};
  border-radius: 4px;
  cursor: ${({ $eventos }) => ($eventos ? 'pointer' : 'default')};
  transition: transform 0.1s;

  &:hover {
    transform: scale(1.05);
    z-index: 2;
  }

  &::after {
    content: ${({ $multiplos }) => ($multiplos ? '""' : 'none')};
    position: absolute;
    bottom: 2px;
    right: 2px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background-color: #000;
  }
`;

const Legenda = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
  justify-content: center;
`;

const LegendaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  background-color: ${({ $cor }) => $cor};
  color: ${({ $cor }) => ($cor === '#1A1A1A' || $cor === '#7B4B2A' || $cor === '#E01414' ? '#fff' : '#000')};
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  font-weight: 600;
  border: 1px solid #999;
`;

const FormBox = styled.form`
  background-color: #fff;
  border-top: 6px solid #68A84C;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: grid;
  grid-template-columns: ${({ $isMobile }) => ($isMobile ? '1fr' : '1fr 1fr 1fr 1fr 1fr auto')};
  gap: 0.5rem;
  align-items: end;
  width: 100%;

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
    background-color: #FAFAF5;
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
  transition: background 0.2s;

  &:hover {
    background-color: #1f4d4d;
  }
`;

const ListaEventosAdmin = styled.div`
  background-color: #fff;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-top: 1rem;

  h3 {
    margin: 0 0 0.8rem 0;
    color: #2E6B6B;
    font-size: 1rem;
  }
`;

const EventoItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
  border-bottom: 1px solid #eee;
  font-size: 0.85rem;

  &:last-child {
    border-bottom: none;
  }

  span {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .cor {
    width: 12px;
    height: 12px;
    border-radius: 3px;
    background-color: ${({ $cor }) => $cor};
    display: inline-block;
  }

  button {
    background-color: #E01414;
    color: #fff;
    border: none;
    border-radius: 4px;
    padding: 0.2rem 0.5rem;
    cursor: pointer;
    font-size: 0.75rem;
    font-weight: 600;

    &:hover {
      background-color: #b00f0f;
    }
  }
`;

function PaginaCalendario(props) {
  const authAxios = useContext(AuthContext);
  const [eventosBanco, setEventosBanco] = useState([]);
  const [eventosOcultos, setEventosOcultos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('eventosOcultos') || '[]');
    } catch {
      return [];
    }
  });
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
      const cargo = (decoded.role || decoded.tipo || decoded.perfil || decoded.cargo || '').toLowerCase();
      if (cargo === 'administrador' || cargo === 'admin') return true;
      if (decoded.isAdmin === true) return true;
      return false;
    } catch {
      return false;
    }
  })();

  useEffect(() => {
    localStorage.setItem('eventosOcultos', JSON.stringify(eventosOcultos));
  }, [eventosOcultos]);

  const carregarDoBanco = async () => {
    try {
      const response = await authAxios.get(`${API_URL}/calendario`);
      if (Array.isArray(response.data)) {
        setEventosBanco(response.data);
      }
    } catch {
      // mantém vazio
    }
  };

  useEffect(() => {
    carregarDoBanco();
  }, [authAxios]);

  // 🔹 Filtra eventos pelo ano selecionado
  const eventosAtivos = [
    ...EVENTOS_PADRAO.filter((ev) => !eventosOcultos.includes(ev.id)),
    ...eventosBanco.map((ev) => ({
      id: ev.id || ev._id,
      tipo: ev.tipo,
      inicio: ev.dataInicio?.slice(0, 10),
      fim: ev.dataFim ? ev.dataFim.slice(0, 10) : ev.dataInicio?.slice(0, 10),
      titulo: ev.titulo,
      descricao: ev.descricao,
      doBanco: true,
    })),
  ].filter((ev) => {
    if (!ev.inicio) return false;
    const anoEvento = Number(ev.inicio.slice(0, 4));
    return anoEvento === ano;
  });

  const diasNoMes = (ano, mes) => new Date(ano, mes + 1, 0).getDate();
  const primeiroDiaSemana = (ano, mes) => new Date(ano, mes, 1).getDay();

  const eventosNoDia = (ano, mes, dia) => {
    const data = new Date(ano, mes, dia);
    const encontrados = [];
    for (const ev of eventosAtivos) {
      if (!ev.inicio) continue;
      const inicio = new Date(ev.inicio + 'T00:00:00');
      const fim = ev.fim ? new Date(ev.fim + 'T00:00:00') : inicio;
      if (data >= inicio && data <= fim) {
        encontrados.push(ev);
      }
    }
    return encontrados;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await authAxios.post(`${API_URL}/calendario`, form);
      setForm({ titulo: '', tipo: 'Saída de Campus', dataInicio: '', dataFim: '', descricao: '' });
      await carregarDoBanco();
    } catch {
      alert('Não foi possível criar o evento.');
    }
  };

  const handleRemoverEvento = async (ev) => {
    if (ev.fixo) {
      if (window.confirm(`Ocultar o evento padrão "${ev.tipo}"?`)) {
        setEventosOcultos((prev) => [...prev, ev.id]);
      }
      return;
    }

    if (!window.confirm(`Remover o evento "${ev.titulo || ev.tipo}"?`)) return;

    try {
      await authAxios.delete(`${API_URL}/calendario/${ev.id}`);
      await carregarDoBanco();
    } catch {
      alert('Não foi possível remover o evento.');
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

        <CalendarioGrid $isMobile={props.isMobile}>
          {MESES.map((mesNome, mesIdx) => {
            const total = diasNoMes(ano, mesIdx);
            const offset = primeiroDiaSemana(ano, mesIdx);
            const cells = [];

            for (let i = 0; i < offset; i++) {
              cells.push(<div key={`vazio-${mesIdx}-${i}`} />);
            }

            for (let d = 1; d <= total; d++) {
              const evs = eventosNoDia(ano, mesIdx, d);
              const corPrincipal = evs.length > 0 ? CORES_POR_TIPO[evs[0].tipo] : null;
              const multiplos = evs.length > 1;

              const tooltip = evs
                .map((e) => `${e.tipo}${e.titulo ? `: ${e.titulo}` : ''}`)
                .join('\n');

              cells.push(
                <DiaCell
                  key={`dia-${mesIdx}-${d}`}
                  $cor={corPrincipal}
                  $multiplos={multiplos}
                  $eventos={evs.length > 0}
                  title={tooltip}
                >
                  {d}
                </DiaCell>
              );
            }

            while (cells.length % 7 !== 0) {
              cells.push(<div key={`fim-${mesIdx}-${cells.length}`} />);
            }

            return (
              <MesCard key={mesNome}>
                <MesHeader>{mesNome}</MesHeader>
                <SemanaHeader>
                  {DIAS_SEMANA.map((dia, idx) => (
                    <DiaSemanaCell key={idx} $fimSemana={idx === 0 || idx === 6}>
                      {dia}
                    </DiaSemanaCell>
                  ))}
                </SemanaHeader>
                <DiasGrid>{cells}</DiasGrid>
              </MesCard>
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
          <>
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

            <ListaEventosAdmin>
              <h3>Gerenciar Eventos de {ano} ({eventosAtivos.length})</h3>
              {eventosAtivos.length === 0 && (
                <p style={{ color: '#999', fontSize: '0.85rem' }}>Nenhum evento ativo em {ano}.</p>
              )}
              {eventosAtivos.map((ev) => (
                <EventoItem key={ev.id} $cor={CORES_POR_TIPO[ev.tipo] || '#ccc'}>
                  <span>
                    <span className="cor" />
                    <strong>{ev.tipo}</strong> — {ev.inicio} {ev.fim && ev.fim !== ev.inicio ? `até ${ev.fim}` : ''}
                    {ev.titulo ? ` (${ev.titulo})` : ''}
                  </span>
                  <button type="button" onClick={() => handleRemoverEvento(ev)}>
                    Remover
                  </button>
                </EventoItem>
              ))}
            </ListaEventosAdmin>
          </>
        )}
      </Wrapper>
    </Container>
  );
}

export default PaginaCalendario;