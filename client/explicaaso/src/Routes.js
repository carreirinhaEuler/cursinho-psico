// client/explicaaso/src/Routes.js
import React from "react";
import { Routes, Route } from "react-router-dom";

import PaginaSobreNos from './pages/PaginaSobreNos';
import PaginaNoticias from './pages/PaginaNoticias';
import PaginaCriarNoticia from './pages/PaginaCriarNoticia';
import PaginaEditarPostNoticia from './pages/PaginaEditarPostNoticia';
import PaginaLogin from './pages/PaginaLogin';
import PaginaContato from './pages/PaginaContato';
import PaginaBlog from './pages/PaginaBlog';
import PaginaAluno from './pages/PaginaAluno';
import PaginaInicial from './pages/PaginaInicial';
import PaginaAdministrador from './pages/PaginaAdministrador';
import PaginaDisciplina from './pages/PaginaDisciplina';
import PaginaCadastro from './pages/PaginaCadastro';
import PaginaBlogPost from "./pages/PaginaBlogPostagem";
import PaginaNoticiaPost from "./pages/PaginaNoticiaPostagem";
import PaginaEditarPost from './pages/PaginaEditarPost';
import Frentes from "./components/Disciplina/Frentes";
import ProtectedRouteAdmin from "./ProtectedRoutes/ProtectedRouteAdmin";
import ProtectedRouteProfessor from "./ProtectedRoutes/ProtectedRouteProfessor";
import ProtectedRouteNoticias from "./ProtectedRoutes/ProtectedRouteNoticias";
import PaginaCadastroFrente from "./pages/PaginaCadastroFrente";
import PaginaCadastroMaterias from './pages/PaginaCadastroMateria';
import PaginaMatricula from './pages/PaginaMatricula';
import PaginaProfessor from './pages/PaginaProfessor';

import CadastroAluno from './pages/Cadastro/CadastroAluno';
import CadastroProfessor from './pages/Cadastro/CadastroProfessor';
import PaginaListaEspera from './pages/Admin/PaginaListaEspera';
import PaginaAprovacaoProfessores from './pages/Admin/PaginaAprovacaoProfessores';
import PaginaAprovacaoAlunos from './pages/Admin/PaginaAprovacaoAlunos';

// ─────────────────────────────────────────────────────────────
// NOVAS PÁGINAS
// ─────────────────────────────────────────────────────────────
import PaginaEsqueciSenha from './pages/PaginaEsqueciSenha';
import PaginaResetSenha from './pages/PaginaResetSenha';
import PaginaPerfilAluno from './pages/Aluno/PaginaPerfil';
import PaginaFrequenciaAluno from './pages/Aluno/PaginaFrequencia';
import PaginaPerfilProfessor from './components/Professor/Perfil';
import PaginaSimuladosProfessor from './components/Professor/Simulados';
import PaginaCalendario from './pages/PaginaCalendario';

function Roteador(props) {
  return (
    <Routes>
      {/* ═══════════════════════════════════════════════════ */}
      {/* PÚBLICAS                                            */}
      {/* ═══════════════════════════════════════════════════ */}

      <Route path='/' element={<PaginaInicial isMobile={props.isMobile} />} />
      <Route path='/pagina-sobre-nos' element={<PaginaSobreNos isMobile={props.isMobile} />} />
      <Route path='/pagina-contato' element={<PaginaContato isMobile={props.isMobile} />} />
      <Route path="/pagina-calendario" element={<PaginaCalendario isMobile={props.isMobile} />} />

      {/* ---------- Notícias ---------- */}
      <Route path='/pagina-noticias' element={<PaginaNoticias isMobile={props.isMobile} />} />

      <Route element={<ProtectedRouteNoticias />}>
        <Route
          path='/pagina-noticias/criar-post'
          element={<PaginaCriarNoticia isMobile={props.isMobile} />}
        />
        <Route
          path='/pagina-noticias/editar-post/:idPost'
          element={<PaginaEditarPostNoticia isMobile={props.isMobile} />}
        />
      </Route>

      {/* ---------- Autenticação ---------- */}
      <Route path='/login' element={<PaginaLogin isMobile={props.isMobile} />} />
      <Route path='/esqueci-senha' element={<PaginaEsqueciSenha isMobile={props.isMobile} />} />
      <Route path='/reset-senha' element={<PaginaResetSenha isMobile={props.isMobile} />} />

      {/* ---------- Cadastro público ---------- */}
      <Route path='/cadastro' element={<PaginaCadastro isMobile={props.isMobile} />} />
      <Route path='/cadastro/aluno' element={<CadastroAluno isMobile={props.isMobile} />} />
      <Route path='/cadastro/professor' element={<CadastroProfessor isMobile={props.isMobile} />} />
      <Route path='/matricula' element={<PaginaMatricula isMobile={props.isMobile} />} />

      {/* ═══════════════════════════════════════════════════ */}
      {/* ALUNO                                               */}
      {/* ═══════════════════════════════════════════════════ */}

      <Route path='/pagina-aluno' element={<PaginaAluno isMobile={props.isMobile} />} />
      <Route path='/pagina-aluno/perfil' element={<PaginaPerfilAluno isMobile={props.isMobile} />} />
      <Route path='/pagina-aluno/frequencia' element={<PaginaFrequenciaAluno isMobile={props.isMobile} />} />

      <Route path='/pagina-aluno/:materias' element={<Frentes isMobile={props.isMobile} />} />
      <Route path='/pagina-provas' element={<PaginaDisciplina isMobile={props.isMobile} prova={true} />} />
      <Route path='/pagina-aluno/:materias/:frente' element={<PaginaDisciplina isMobile={props.isMobile} />} />

      {/* ---------- Posts ---------- */}
      <Route path='/pagina-blog/post/:idPost' element={<PaginaBlogPost isMobile={props.isMobile} />} />
      <Route path='/pagina-noticias/post/:idPost' element={<PaginaNoticiaPost isMobile={props.isMobile} />} />

      {/* ═══════════════════════════════════════════════════ */}
      {/* PROFESSOR                                           */}
      {/* ═══════════════════════════════════════════════════ */}

      <Route element={<ProtectedRouteProfessor />}>
        <Route path='/pagina-professor' element={<PaginaProfessor isMobile={props.isMobile} />} />
        <Route path='/pagina-professor/perfil' element={<PaginaPerfilProfessor isMobile={props.isMobile} />} />
        <Route path='/pagina-professor/simulados' element={<PaginaSimuladosProfessor isMobile={props.isMobile} />} />
      </Route>

      {/* ═══════════════════════════════════════════════════ */}
      {/* ADMINISTRADOR                                       */}
      {/* ═══════════════════════════════════════════════════ */}

      <Route element={<ProtectedRouteAdmin />}>
        <Route path='/pagina-administrador' element={<PaginaAdministrador isMobile={props.isMobile} />} />
        <Route path='/pagina-cadastro-frentes/:materia/:adicionar' element={<PaginaCadastroFrente isMobile={props.isMobile} />} />
        <Route path='/pagina-cadastro-materia' element={<PaginaCadastroMaterias isMobile={props.isMobile} />} />
        <Route path='/pagina-administrador/cadastro' element={<PaginaCadastro isMobile={props.isMobile} />} />
        <Route path='/admin/lista-espera' element={<PaginaListaEspera isMobile={props.isMobile} />} />
        <Route path='/admin/professores' element={<PaginaAprovacaoProfessores isMobile={props.isMobile} />} />
        <Route path='/admin/alunos' element={<PaginaAprovacaoAlunos isMobile={props.isMobile} />} />
      </Route>
    </Routes>
  );
}

export default Roteador;