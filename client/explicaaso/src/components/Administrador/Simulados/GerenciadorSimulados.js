// src/components/Administrador/Simulados/GerenciadorSimulados.js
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
  border-left: 6px solid ${theme.colors.primary};
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const Titulo = styled.h2`
  color: ${theme.colors.primary};
  font-family: ${theme.fonts.title};
  margin: 0;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: ${theme.colors.background};
  padding: 1rem;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: ${({ $cols }) => `repeat(${$cols || 2}, 1fr)`};
  gap: 0.75rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Campo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  label {
    font-size: 0.8rem;
    font-weight: 600;
    color: ${theme.colors.primary};
  }

  input, select {
    padding: 0.5rem;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radii.sm};
    background: #fff;
  }
`;

const GabaritoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(70px, 1fr));
  gap: 0.4rem;
  max-height: 260px;
  overflow-y: auto;
  padding: 0.5rem;
  background: #fff;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.sm};

  div {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 0.75rem;
  }

  select {
    width: 100%;
    padding: 0.2rem;
    text-align: center;
  }
`;

const DiscriminacaoBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const DiscriminacaoItem = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 0.5rem;
  align-items: center;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Botao = styled.button`
  background: ${({ $secundario }) => ($secundario ? theme.colors.beige : theme.colors.secondary)};
  color: ${({ $secundario }) => ($secundario ? theme.colors.primary : '#fff')};
  border: none;
  border-radius: ${theme.radii.md};
  padding: 0.55rem 1rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${({ $secundario }) => ($secundario ? '#e6d8bd' : theme.colors.secondaryDark)};
  }
`;

const BotaoRemover = styled.button`
  background: ${theme.colors.danger};
  color: #fff;
  border: none;
  border-radius: ${theme.radii.sm};
  padding: 0.4rem 0.7rem;
  cursor: pointer;
  font-weight: 600;
`;

const Lista = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const Item = styled.div`
  background: #fff;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 0.9rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;

  a {
    color: ${theme.colors.primary};
    font-weight: 600;
    text-decoration: none;
    margin-right: 0.75rem;
    font-size: 0.85rem;
  }
`;

function GerenciadorSimulados({ ano }) {
  const authAxios = useContext(AuthContext);
  const [simulados, setSimulados] = useState([]);
  const [materias, setMaterias] = useState([]);

  const [titulo, setTitulo] = useState('');
  const [numeroQuestoes, setNumeroQuestoes] = useState(70);
  const [gabarito, setGabarito] = useState(Array(70).fill(''));
  const [provaFile, setProvaFile] = useState(null);
  const [gabComentadoFile, setGabComentadoFile] = useState(null);
  const [discriminacao, setDiscriminacao] = useState([
    { materia: '', inicio: 1, fim: 10 },
  ]);

  const carregarSimulados = async () => {
    try {
      const simRes = await authAxios.get(`${API_URL}/simulados/admin`, {
        params: { ano },
      });
      setSimulados(simRes.data || []);
    } catch (err) {
      console.error('Erro ao carregar simulados:', err);
      setSimulados([]);
    }
  };

  const carregarMaterias = async () => {
    try {
      const matRes = await authAxios.get(`${API_URL}/materias/listMat`, {
        params: { ano },
      });
      console.log('Matérias carregadas para o ano', ano, ':', matRes.data);
      setMaterias(matRes.data || []);
    } catch (err) {
      console.error('Erro ao carregar matérias:', err);
      setMaterias([]);
    }
  };

  useEffect(() => {
    carregarSimulados();
    carregarMaterias();
  }, [ano]);

  // Ajusta o array do gabarito conforme o número de questões
  useEffect(() => {
    setGabarito((prev) => {
      const novo = [...prev];
      if (numeroQuestoes > prev.length) {
        while (novo.length < numeroQuestoes) novo.push('');
      } else {
        novo.length = numeroQuestoes;
      }
      return novo;
    });
  }, [numeroQuestoes]);

  const alterarGabarito = (idx, valor) => {
    const copia = [...gabarito];
    copia[idx] = valor;
    setGabarito(copia);
  };

  const adicionarBloco = () => {
    setDiscriminacao((prev) => [
      ...prev,
      { materia: '', inicio: 1, fim: numeroQuestoes },
    ]);
  };

  const alterarBloco = (idx, campo, valor) => {
    const copia = [...discriminacao];
    copia[idx][campo] = valor;
    setDiscriminacao(copia);
  };

  const removerBloco = (idx) => {
    setDiscriminacao((prev) => prev.filter((_, i) => i !== idx));
  };

  const enviar = async (e) => {
    e.preventDefault();

    if (!titulo.trim()) return alert('Informe o título do simulado.');

    // Valida se todos os blocos de discriminação têm matéria selecionada
    const blocoInvalido = discriminacao.some((b) => !b.materia);
    if (blocoInvalido) {
      return alert('Selecione a matéria em todos os blocos da discriminação.');
    }

    const formData = new FormData();
    formData.append('titulo', titulo);
    formData.append('ano', ano);
    formData.append('numeroQuestoes', numeroQuestoes);
    formData.append('gabaritoOficial', JSON.stringify(gabarito));
    formData.append('discriminacao', JSON.stringify(discriminacao));
    if (provaFile) formData.append('prova', provaFile);
    if (gabComentadoFile) formData.append('gabaritoComentado', gabComentadoFile);

    try {
      await authAxios.post(`${API_URL}/simulados/create`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setTitulo('');
      setProvaFile(null);
      setGabComentadoFile(null);
      setGabarito(Array(numeroQuestoes).fill(''));
      setDiscriminacao([{ materia: '', inicio: 1, fim: 10 }]);
      carregarSimulados();
      alert('Simulado cadastrado com sucesso!');
    } catch (err) {
      console.error('Erro ao cadastrar simulado:', err);
      alert(
        err.response?.data?.message ||
          'Erro ao cadastrar simulado. Verifique o console.'
      );
    }
  };

  const remover = async (id) => {
    if (!window.confirm('Remover este simulado?')) return;
    try {
      await authAxios.delete(`${API_URL}/simulados/${id}`);
      carregarSimulados();
    } catch {
      alert('Erro ao remover simulado.');
    }
  };

  return (
    <Box>
      <Titulo>Simulados — {ano}</Titulo>

      <Form onSubmit={enviar}>
        <Row $cols={3}>
          <Campo>
            <label>Título do Simulado</label>
            <input
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </Campo>
          <Campo>
            <label>Número de Questões</label>
            <input
              type="number"
              min={1}
              max={200}
              value={numeroQuestoes}
              onChange={(e) => setNumeroQuestoes(Number(e.target.value))}
            />
          </Campo>
          <Campo>
            <label>PDF da Prova</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setProvaFile(e.target.files[0])}
            />
          </Campo>
        </Row>

        <Campo>
          <label>PDF do Gabarito Comentado</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setGabComentadoFile(e.target.files[0])}
          />
        </Campo>

        <Campo>
          <label>
            Gabarito Oficial (1 a {numeroQuestoes})
          </label>
          <GabaritoGrid>
            {gabarito.map((resp, idx) => (
              <div key={idx}>
                <span>{idx + 1}</span>
                <select
                  value={resp}
                  onChange={(e) => alterarGabarito(idx, e.target.value)}
                >
                  <option value="">-</option>
                  {['A', 'B', 'C', 'D', 'E'].map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </GabaritoGrid>
        </Campo>

        <DiscriminacaoBox>
          <label style={{ fontWeight: 600, color: theme.colors.primary }}>
            Discriminação por Matéria ({ano})
          </label>

          {materias.length === 0 && (
            <p style={{ fontSize: '0.85rem', color: theme.colors.textMuted }}>
              Nenhuma matéria cadastrada para {ano}. Cadastre matérias na aba
              "Matérias" primeiro.
            </p>
          )}

          {discriminacao.map((bloco, idx) => (
            <DiscriminacaoItem key={idx}>
              <select
                value={bloco.materia}
                onChange={(e) => alterarBloco(idx, 'materia', e.target.value)}
                required
              >
                <option value="">Selecione a matéria</option>
                {materias.map((m) => (
                  <option key={m._id || m.nome} value={m.nome}>
                    {m.nome}
                  </option>
                ))}
              </select>

              <input
                type="number"
                min={1}
                max={numeroQuestoes}
                value={bloco.inicio}
                onChange={(e) =>
                  alterarBloco(idx, 'inicio', Number(e.target.value))
                }
                placeholder="Início"
              />

              <input
                type="number"
                min={1}
                max={numeroQuestoes}
                value={bloco.fim}
                onChange={(e) =>
                  alterarBloco(idx, 'fim', Number(e.target.value))
                }
                placeholder="Fim"
              />

              <BotaoRemover type="button" onClick={() => removerBloco(idx)}>
                ×
              </BotaoRemover>
            </DiscriminacaoItem>
          ))}

          <Botao type="button" $secundario onClick={adicionarBloco}>
            + Adicionar matéria
          </Botao>
        </DiscriminacaoBox>

        <Botao type="submit">Salvar Simulado</Botao>
      </Form>

      <Lista>
        {simulados.map((s) => (
          <Item key={s._id}>
            <div>
              <strong>{s.titulo}</strong> — {s.numeroQuestoes} questões
              <div style={{ marginTop: '0.3rem' }}>
                {s.arquivoProvaUrl && (
                  <a
                    href={`${API_URL}${s.arquivoProvaUrl}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Baixar Prova (PDF)
                  </a>
                )}
                {s.arquivoGabaritoUrl && (
                  <a
                    href={`${API_URL}${s.arquivoGabaritoUrl}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Baixar Gabarito Comentado (PDF)
                  </a>
                )}
              </div>
            </div>
            <BotaoRemover onClick={() => remover(s._id)}>Remover</BotaoRemover>
          </Item>
        ))}
      </Lista>
    </Box>
  );
}

export default GerenciadorSimulados;