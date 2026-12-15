// client/explicaaso/src/components/Professor/PerfilProfessor/index.js
import React, { useState, useEffect, useContext } from 'react';
import styled from 'styled-components';
import { jwtDecode } from 'jwt-decode';
import { AuthContext } from '../../../App';
import { API_URL } from '../../../services/api';
import { theme } from '../../../styles/theme';

const Container = styled.div`
  width: 100%;
  padding: ${theme.spacing.lg} 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Card = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.radii.lg};
  padding: 2rem;
  width: ${({ $isMobile }) => ($isMobile ? '100%' : '720px')};
  max-width: 100%;
  box-shadow: ${theme.shadows.sm};
  border-left: 6px solid ${theme.colors.primary};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  box-sizing: border-box;
`;

const Avatar = styled.img`
  width: 110px;
  height: 110px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid ${theme.colors.secondary};
`;

const BotaoUpload = styled.label`
  background: ${theme.colors.primary};
  color: #fff;
  padding: 0.5rem 1.1rem;
  border-radius: 999px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  transition: background 0.2s;

  &:hover { background: ${theme.colors.primaryDark}; }
  input { display: none; }
`;

const Campo = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

const Label = styled.label`
  color: ${theme.colors.primary};
  font-weight: 600;
  font-size: 0.9rem;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 100px;
  padding: 0.75rem;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  font-family: inherit;
  font-size: 0.9rem;
  color: ${theme.colors.text};
  background: ${theme.colors.background};
  resize: vertical;
  outline: none;
  box-sizing: border-box;

  &:focus {
    border-color: ${theme.colors.secondary};
    box-shadow: 0 0 0 3px rgba(104, 168, 76, 0.2);
  }
`;

const DisciplinaBox = styled.div`
  width: 100%;
  background: ${theme.colors.background};
  border: 1px solid ${theme.colors.border};
  border-left: 4px solid ${theme.colors.secondary};
  border-radius: ${theme.radii.md};
  padding: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const LinhaDisciplina = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  align-items: center;

  select {
    flex: 1;
    min-width: 150px;
    padding: 0.45rem;
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radii.sm};
    background: #fff;
  }
`;

const FrentesWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const ChipFrente = styled.button`
  border: 1px solid ${({ $ativo }) => ($ativo ? theme.colors.secondary : theme.colors.border)};
  background: ${({ $ativo }) => ($ativo ? theme.colors.secondary : '#fff')};
  color: ${({ $ativo }) => ($ativo ? '#fff' : theme.colors.primary)};
  border-radius: 999px;
  padding: 0.25rem 0.7rem;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
`;

const Botao = styled.button`
  background: ${({ $secundario }) => ($secundario ? theme.colors.beige : theme.colors.secondary)};
  color: ${({ $secundario }) => ($secundario ? theme.colors.primary : '#fff')};
  border: none;
  padding: 0.65rem 1.4rem;
  border-radius: ${theme.radii.md};
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: ${({ $secundario }) => ($secundario ? '#e6d8bd' : theme.colors.secondaryDark)};
  }
`;

function PerfilProfessor({ isMobile }) {
  const authAxios = useContext(AuthContext);
  const [nome, setNome] = useState('Professor');
  const [bio, setBio] = useState('');
  const [foto, setFoto] = useState(null);
  const [materiasDisponiveis, setMateriasDisponiveis] = useState([]);
  // Cada item: { materia: 'Matemática', frentes: ['Álgebra', 'Geometria'] }
  const [disciplinas, setDisciplinas] = useState([]);
  const [ano, setAno] = useState(new Date().getFullYear());

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const decoded = jwtDecode(token);
      setNome(decoded.nome || 'Professor');
      setBio(decoded.bio || '');
      if (decoded.anoInteresse) setAno(decoded.anoInteresse);
      if (Array.isArray(decoded.disciplinas)) setDisciplinas(decoded.disciplinas);
    }

    const carregarMaterias = async () => {
      try {
        const res = await authAxios.get(`${API_URL}/materias/listMat`, { params: { ano } });
        setMateriasDisponiveis(res.data || []);
      } catch {
        setMateriasDisponiveis([]);
      }
    };
    carregarMaterias();
  }, [authAxios, ano]);

  const handleFoto = (e) => {
    const arquivo = e.target.files[0];
    if (arquivo) setFoto(URL.createObjectURL(arquivo));
  };

  const adicionarDisciplina = () => {
    setDisciplinas((prev) => [...prev, { materia: '', frentes: [] }]);
  };

  const removerDisciplina = (idx) => {
    setDisciplinas((prev) => prev.filter((_, i) => i !== idx));
  };

  const alterarMateria = (idx, materiaNome) => {
    setDisciplinas((prev) => {
      const copia = [...prev];
      copia[idx] = { materia: materiaNome, frentes: [] };
      return copia;
    });
  };

  const toggleFrente = (idx, nomeFrente) => {
    setDisciplinas((prev) => {
      const copia = [...prev];
      const atual = copia[idx].frentes || [];
      copia[idx].frentes = atual.includes(nomeFrente)
        ? atual.filter((f) => f !== nomeFrente)
        : [...atual, nomeFrente];
      return copia;
    });
  };

  const handleSalvar = async () => {
    try {
      await authAxios.put(`${API_URL}/user/perfil-professor`, {
        bio,
        disciplinas,
        anoInteresse: ano,
      });
      alert('Perfil e disciplinas atualizados com sucesso!');
    } catch {
      alert('Não foi possível salvar o perfil. Verifique se a rota existe no backend.');
    }
  };

  return (
    <Container $isMobile={isMobile}>
      <Card $isMobile={isMobile}>
        <Avatar
          src={foto || require('../../../images/logos/perfil.jpg')}
          alt="Foto de perfil"
        />
        <BotaoUpload>
          Alterar foto
          <input type="file" accept="image/*" onChange={handleFoto} />
        </BotaoUpload>

        <Campo>
          <Label>Nome</Label>
          <span style={{ color: theme.colors.textMuted }}>{nome}</span>
        </Campo>

        <Campo>
          <Label>Sobre você</Label>
          <TextArea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Conte um pouco sobre sua formação e experiência..."
          />
        </Campo>

        <Campo>
          <Label>Disciplinas e Frentes que leciona ({ano})</Label>
          {disciplinas.length === 0 && (
            <p style={{ fontSize: '0.85rem', color: theme.colors.textMuted }}>
              Nenhuma disciplina vinculada. Clique em "Adicionar disciplina".
            </p>
          )}

          {disciplinas.map((d, idx) => {
            const materiaObj = materiasDisponiveis.find((m) => m.nome === d.materia);
            const frentesDaMateria = materiaObj?.frentes || [];

            return (
              <DisciplinaBox key={idx}>
                <LinhaDisciplina>
                  <select
                    value={d.materia}
                    onChange={(e) => alterarMateria(idx, e.target.value)}
                  >
                    <option value="">Selecione a matéria</option>
                    {materiasDisponiveis.map((m) => (
                      <option key={m._id || m.nome} value={m.nome}>
                        {m.nome}
                      </option>
                    ))}
                  </select>
                  <Botao type="button" $secundario onClick={() => removerDisciplina(idx)}>
                    Remover
                  </Botao>
                </LinhaDisciplina>

                {frentesDaMateria.length > 0 && (
                  <FrentesWrap>
                    {frentesDaMateria.map((f) => (
                      <ChipFrente
                        key={f.nomeFrente}
                        type="button"
                        $ativo={(d.frentes || []).includes(f.nomeFrente)}
                        onClick={() => toggleFrente(idx, f.nomeFrente)}
                      >
                        {f.nomeFrente}
                      </ChipFrente>
                    ))}
                  </FrentesWrap>
                )}
              </DisciplinaBox>
            );
          })}

          <Botao type="button" $secundario onClick={adicionarDisciplina}>
            + Adicionar disciplina
          </Botao>
        </Campo>

        <Botao onClick={handleSalvar}>Salvar alterações</Botao>
      </Card>
    </Container>
  );
}

export default PerfilProfessor;