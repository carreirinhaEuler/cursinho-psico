// src/components/Administrador/Materias/index.js
import React, { useEffect, useState, useContext } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../../App';
import { API_URL } from '../../../services/api';
import { IoMdTrash, IoMdAddCircle, IoMdImage, IoMdArrowDropdown, IoMdArrowDropright } from 'react-icons/io';
import imgMateriaPadrao from '../../../images/logos/quero_quero.png';

const Container = styled.div`
  width: 100%;
  padding: 1.5rem;
  box-sizing: border-box;
`;

const HeaderLinha = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const Titulo = styled.h2`
  color: #2E6B6B;
  font-family: 'Crete Round', serif;
  margin: 0;
`;

const BadgeAno = styled.span`
  background-color: #2E6B6B;
  color: #fff;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.3rem 0.7rem;
  border-radius: 6px;
`;

const Lista = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const MateriaCard = styled.div`
  background-color: #fff;
  border-left: 6px solid #68A84C;
  border-radius: 10px;
  padding: 1rem 1.25rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const MateriaLinha = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const MateriaInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const MateriaImg = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 8px;
  object-fit: cover;
  background-color: #f0f0f0;
  border: 2px solid #68A84C;
`;

const MateriaNome = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
`;

const BadgeFrentes = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  background-color: #F2E8D5;
  color: #2E6B6B;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  margin-left: 0.5rem;
`;

const Acoes = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const BotaoLink = styled(Link)`
  text-decoration: none;
  background-color: #2E6B6B;
  color: #fff;
  border-radius: 6px;
  padding: 0.5rem 0.9rem;
  font-size: 0.85rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  transition: background-color 0.2s;

  &:hover {
    background-color: #1f4d4d;
  }
`;

const BotaoAcao = styled.button`
  background-color: #F2E8D5;
  color: #2E6B6B;
  border: none;
  border-radius: 6px;
  padding: 0.5rem 0.8rem;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  transition: background-color 0.2s;

  &:hover {
    background-color: #e6d8bd;
  }
`;

const BotaoRemover = styled.button`
  background-color: #dc3545;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.5rem 0.8rem;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  transition: background-color 0.2s;

  &:hover {
    background-color: #c82333;
  }
`;

const BotaoAdicionar = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background-color: #68A84C;
  color: #fff;
  text-decoration: none;
  padding: 0.7rem 1.2rem;
  border-radius: 8px;
  font-weight: 600;
  transition: background-color 0.2s;

  &:hover {
    background-color: #56913d;
  }
`;

const Vazio = styled.p`
  color: #828282;
  font-style: italic;
`;

const FrentesLista = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0.5rem 0 0 0;
  border-top: 1px dashed #d9c7a7;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const FrenteItem = styled.li`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: #555;
`;

const FrenteImg = styled.img`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid #68A84C;
`;

const ToggleFrentes = styled.button`
  background: none;
  border: none;
  color: #2E6B6B;
  cursor: pointer;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.85rem;
  padding: 0;

  &:hover {
    color: #68A84C;
  }
`;

function AdminMaterias({ ano = new Date().getFullYear() }) {
  const authAxios = useContext(AuthContext);
  const [materias, setMaterias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [expandidas, setExpandidas] = useState({});

  const carregar = async () => {
    setCarregando(true);
    try {
      const res = await authAxios.get(`${API_URL}/materias/listMat`, {
        params: { ano },
      });
      setMaterias(res.data || []);
    } catch (err) {
      console.error('Erro ao listar matérias:', err);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregar();
  }, [ano]);

  const removerMateria = async (nome) => {
    if (!window.confirm(`Remover a matéria "${nome}" (ano ${ano}) e todas as suas frentes/PDFs?`)) return;
    try {
      await authAxios.delete(`${API_URL}/materias/delete/${nome}`, {
        params: { ano },
      });
      carregar();
    } catch (err) {
      console.error('Erro ao remover matéria:', err);
      alert('Não foi possível remover a matéria.');
    }
  };

  const alterarImagem = async (mat) => {
    const nova = window.prompt(
      `Novo link da imagem para "${mat.nome}" (deixe vazio para usar o padrão Quero-Quero):`,
      mat.imagem && mat.imagem !== 'default' ? mat.imagem : ''
    );
    if (nova === null) return;
    try {
      await authAxios.put(`${API_URL}/materias/update/${mat.nome}`, {
        imagem: nova.trim() || 'default',
        ano,
      });
      carregar();
    } catch (err) {
      console.error('Erro ao atualizar imagem:', err);
      alert('Não foi possível atualizar a imagem.');
    }
  };

  const toggleExpandir = (nome) => {
    setExpandidas((prev) => ({ ...prev, [nome]: !prev[nome] }));
  };

  const resolverImagem = (img) =>
    !img || img === 'default' ? imgMateriaPadrao : img;

  return (
    <Container>
      <HeaderLinha>
        <Titulo>Matérias cadastradas</Titulo>
        <BadgeAno>Ano: {ano}</BadgeAno>
      </HeaderLinha>

      <BotaoAdicionar to={`/pagina-cadastro-materia?ano=${ano}`}>
        <IoMdAddCircle size={18} /> Cadastrar nova matéria ({ano})
      </BotaoAdicionar>

      {carregando ? (
        <Vazio>Carregando matérias...</Vazio>
      ) : materias.length === 0 ? (
        <Vazio>Nenhuma matéria cadastrada para {ano} ainda.</Vazio>
      ) : (
        <Lista>
          {materias.map((mat) => {
            const totalFrentes = (mat.frentes || []).length;
            const expandida = !!expandidas[mat.nome];

            return (
              <MateriaCard key={mat._id || mat.nome}>
                <MateriaLinha>
                  <MateriaInfo>
                    <MateriaImg src={resolverImagem(mat.imagem)} alt={mat.nome} />
                    <MateriaNome>
                      {mat.nome}
                      <BadgeFrentes>
                        {totalFrentes} frente{totalFrentes !== 1 ? 's' : ''}
                      </BadgeFrentes>
                    </MateriaNome>
                  </MateriaInfo>
                  <Acoes>
                    <BotaoLink to={`/pagina-aluno/${mat.nome}?ano=${ano}`}>
                      Ver frentes / PDFs
                    </BotaoLink>
                    <BotaoLink to={`/pagina-cadastro-frentes/${mat.nome}/adicionar?ano=${ano}`}>
                      + Frente
                    </BotaoLink>
                    <BotaoAcao onClick={() => alterarImagem(mat)}>
                      <IoMdImage /> Alterar imagem
                    </BotaoAcao>
                    <BotaoRemover onClick={() => removerMateria(mat.nome)}>
                      <IoMdTrash /> Remover
                    </BotaoRemover>
                  </Acoes>
                </MateriaLinha>

                {totalFrentes > 0 && (
                  <>
                    <ToggleFrentes onClick={() => toggleExpandir(mat.nome)}>
                      {expandida ? <IoMdArrowDropdown /> : <IoMdArrowDropright />}
                      {expandida ? 'Ocultar frentes' : 'Ver frentes cadastradas'}
                    </ToggleFrentes>

                    {expandida && (
                      <FrentesLista>
                        {(mat.frentes || []).map((frente) => (
                          <FrenteItem key={frente.nomeFrente}>
                            <FrenteImg
                              src={resolverImagem(frente.imgFrente)}
                              alt={frente.nomeFrente}
                            />
                            {frente.nomeFrente}
                          </FrenteItem>
                        ))}
                      </FrentesLista>
                    )}
                  </>
                )}
              </MateriaCard>
            );
          })}
        </Lista>
      )}
    </Container>
  );
}

export default AdminMaterias;