import styled, { css } from 'styled-components';
import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 5%;
`;

const Formulario = styled.form`
  display: flex;
  background-color: #003466;
  width: ${({ $isMobile }) => ($isMobile ? '95%' : '800px')};
  border-radius: 8px;
  flex-direction: column;
  align-items: center;
  margin: 40px 0;
  padding: 20px 0;
`;

const Titulo = styled.h1`
  color: white;
  font-size: 32px;
  text-align: center;
`;

const Secao = styled.fieldset`
  border: 1px solid #265a9b;
  border-radius: 8px;
  width: 90%;
  margin: 15px 0;
  padding: 15px;
`;

const Legenda = styled.legend`
  color: #ffcc00;
  font-size: 18px;
  font-weight: 600;
  padding: 0 10px;
`;

const ContainerInput = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 10px 0;
`;

const Label = styled.label`
  color: white;
  font-size: 14px;
  font-weight: 600;
`;

const campoStyles = css`
  width: 100%;
  padding: 8px;
  border: none;
  border-radius: 4px;
  margin-top: 5px;
  height: 38px;
  font-size: 14px;
  background-color: #265a9b;
  color: white;
  outline: none;
  box-sizing: border-box;

  &:focus {
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.3);
  }
`;

const Input = styled.input`${campoStyles}`;
const Textarea = styled.textarea`${campoStyles} height: 70px; resize: vertical;`;
const Select = styled.select`${campoStyles}`;

const Botao = styled.button`
  width: 40%;
  border: none;
  border-radius: 8px;
  background-color: #ffcc00;
  font-size: 18px;
  font-weight: 600;
  color: #003466;
  height: 44px;
  margin: 20px 0;
  cursor: pointer;

  &:hover { color: #ffefd5; }
`;

const MensagemErro = styled.p`color: #ffcc00; font-size: 14px; margin-top: 10px;`;
const MensagemSucesso = styled.p`color: #7CFC00; font-size: 14px; margin-top: 10px;`;
const LinkLogin = styled.p`
  color: white; font-size: 14px; margin-bottom: 20px;
  a { color: #ffcc00; font-weight: 600; }
`;

function PaginaMatricula(props) {
  const navigate = useNavigate();
  const [feedbackErro, setFeedbackErro] = useState('');
  const [feedbackSucesso, setFeedbackSucesso] = useState('');

  // Estados dos campos (use um objeto para facilitar)
  const [form, setForm] = useState({
    // Acesso
    nome: '', sobrenome: '', email: '', senha: '', senhaConfirmada: '',
    // Dados pessoais
    nomeSocial: '', dataNascimento: '', nacionalidade: '', naturalidade: '',
    identidadeGenero: '', identidadeGeneroComplemento: '', racaEtnia: '',
    refugiado: '', familiarEgresso: '', deficiencia: '', condicaoMedica: '',
    fotoUrl: '',
    // Documentos
    numeroIdentidade: '', cpf: '',
    // Contato
    celular: '', telefoneFixo: '', outroTelefone: '',
    // Escolaridade
    escolaridadeAtual: '', localEstudos: '', anoConclusaoEM: '', escolaEM: '',
    trabalha: '', cursosPretendidos: '', vestibularesPretendidos: '',
    // Socioeconômico
    enderecoCompleto: '', custoTransporte: '', tempoTransporte: '',
    acessoInternet: '', plataformaEstudo: '', materiaisFisicos: '',
    ambienteEstudo: '', horasEstudoDiarias: '',
    // Sobre o cursinho
    instagram: '', comoSoube: '', anoExAluno: '', oQueSabeCursinho: '',
    participouColetivos: '', descricaoColetivos: '', sabeAutogestao: '',
    experienciaAutogestao: '', opiniaoColetivos: '',
    // LGPD
    lgpdAceite: false, cienteProcesso: false,
  });

  const set = (campo) => (e) => {
    const valor = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm(prev => ({ ...prev, [campo]: valor }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedbackErro(''); setFeedbackSucesso('');

    if (form.senha !== form.senhaConfirmada) {
      setFeedbackErro('As senhas não conferem');
      return;
    }
    if (!form.lgpdAceite) {
      setFeedbackErro('É necessário aceitar os termos da LGPD');
      return;
    }

    // Separa os dados de acesso dos dados da matrícula
    const { nome, sobrenome, email, senha, senhaConfirmada, lgpdAceite, cienteProcesso, ...matricula } = form;

    try {
      const response = await axios.post(
        'http://localhost:3003/user/matricula',
        {
          nome, sobrenome, email, senha, senhaConfirmada,
          matricula: { ...matricula, lgpdAceite, cienteProcesso }
        },
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.status === 201) {
        setFeedbackSucesso('Matrícula enviada! Aguarde o contato da coordenação.');
        setTimeout(() => navigate('/login'), 2500);
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Não foi possível conectar ao servidor.';
      setFeedbackErro(msg);
    }
  };

  return (
    <FormContainer>
      <Formulario $isMobile={props.isMobile} onSubmit={handleSubmit}>
        <Titulo>Matrícula — Cursinho Popular</Titulo>

        <Secao>
          <Legenda>Acesso</Legenda>
          <ContainerInput><Label>Nome *</Label><Input value={form.nome} onChange={set('nome')} required /></ContainerInput>
          <ContainerInput><Label>Sobrenome *</Label><Input value={form.sobrenome} onChange={set('sobrenome')} required /></ContainerInput>
          <ContainerInput><Label>Email *</Label><Input type="email" value={form.email} onChange={set('email')} required /></ContainerInput>
          <ContainerInput><Label>Senha *</Label><Input type="password" value={form.senha} onChange={set('senha')} required /></ContainerInput>
          <ContainerInput><Label>Confirmar senha *</Label><Input type="password" value={form.senhaConfirmada} onChange={set('senhaConfirmada')} required /></ContainerInput>
        </Secao>

        <Secao>
          <Legenda>Dados pessoais</Legenda>
          <ContainerInput><Label>Nome social (se houver)</Label><Input value={form.nomeSocial} onChange={set('nomeSocial')} /></ContainerInput>
          <ContainerInput><Label>Data de nascimento</Label><Input type="date" value={form.dataNascimento} onChange={set('dataNascimento')} /></ContainerInput>
          <ContainerInput><Label>Nacionalidade</Label><Input value={form.nacionalidade} onChange={set('nacionalidade')} /></ContainerInput>
          <ContainerInput><Label>Naturalidade</Label><Input value={form.naturalidade} onChange={set('naturalidade')} /></ContainerInput>
          <ContainerInput>
            <Label>Identidade de gênero</Label>
            <Select value={form.identidadeGenero} onChange={set('identidadeGenero')}>
              <option value="">Selecione</option>
              <option value="cis">Cis</option>
              <option value="trans">Trans</option>
              <option value="nao-binaria">Não-binária</option>
              <option value="outro">Outro / prefiro não responder</option>
            </Select>
          </ContainerInput>
          <ContainerInput><Label>Complemento identidade (opcional)</Label><Input value={form.identidadeGeneroComplemento} onChange={set('identidadeGeneroComplemento')} /></ContainerInput>
          <ContainerInput>
            <Label>Raça/etnia</Label>
            <Select value={form.racaEtnia} onChange={set('racaEtnia')}>
              <option value="">Selecione</option>
              <option value="branca">Branca</option>
              <option value="preta">Preta</option>
              <option value="parda">Parda</option>
              <option value="amarela">Amarela</option>
              <option value="indigena">Indígena</option>
              <option value="outra">Outra</option>
            </Select>
          </ContainerInput>
          <ContainerInput><Label>Refugiado(a) político(a)? De qual país?</Label><Input value={form.refugiado} onChange={set('refugiado')} /></ContainerInput>
          <ContainerInput><Label>Familiar egresso do sistema prisional?</Label><Input value={form.familiarEgresso} onChange={set('familiarEgresso')} /></ContainerInput>
          <ContainerInput><Label>Deficiência / recursos de acessibilidade</Label><Textarea value={form.deficiencia} onChange={set('deficiencia')} /></ContainerInput>
          <ContainerInput><Label>Doença / medicação / alergia grave</Label><Textarea value={form.condicaoMedica} onChange={set('condicaoMedica')} /></ContainerInput>
          <ContainerInput><Label>Foto 3x4 (link da foto)</Label><Input value={form.fotoUrl} onChange={set('fotoUrl')} placeholder="https://..." /></ContainerInput>
        </Secao>

        <Secao>
          <Legenda>Documentos e contato</Legenda>
          <ContainerInput><Label>Número de identidade</Label><Input value={form.numeroIdentidade} onChange={set('numeroIdentidade')} /></ContainerInput>
          <ContainerInput><Label>CPF</Label><Input value={form.cpf} onChange={set('cpf')} /></ContainerInput>
          <ContainerInput><Label>Celular</Label><Input value={form.celular} onChange={set('celular')} /></ContainerInput>
          <ContainerInput><Label>Telefone fixo</Label><Input value={form.telefoneFixo} onChange={set('telefoneFixo')} /></ContainerInput>
          <ContainerInput><Label>Outro telefone (contato + parentesco)</Label><Input value={form.outroTelefone} onChange={set('outroTelefone')} /></ContainerInput>
        </Secao>

        <Secao>
          <Legenda>Escolaridade e estudos</Legenda>
          <ContainerInput>
            <Label>Escolaridade atual</Label>
            <Select value={form.escolaridadeAtual} onChange={set('escolaridadeAtual')}>
              <option value="">Selecione</option>
              <option value="em-cursando">Ensino Médio cursando</option>
              <option value="em-completo">Ensino Médio completo</option>
              <option value="superior-cursando">Superior cursando</option>
              <option value="superior-completo">Superior completo</option>
            </Select>
          </ContainerInput>
          <ContainerInput><Label>Local onde realizou a maior parte dos estudos</Label><Input value={form.localEstudos} onChange={set('localEstudos')} /></ContainerInput>
          <ContainerInput><Label>Ano de conclusão do EM</Label><Input value={form.anoConclusaoEM} onChange={set('anoConclusaoEM')} /></ContainerInput>
          <ContainerInput><Label>Escola do EM</Label><Input value={form.escolaEM} onChange={set('escolaEM')} /></ContainerInput>
          <ContainerInput><Label>Trabalha? Profissão/área</Label><Input value={form.trabalha} onChange={set('trabalha')} /></ContainerInput>
          <ContainerInput><Label>Cursos que pretende cursar</Label><Input value={form.cursosPretendidos} onChange={set('cursosPretendidos')} /></ContainerInput>
          <ContainerInput><Label>Vestibulares que pretende prestar</Label><Input value={form.vestibularesPretendidos} onChange={set('vestibularesPretendidos')} /></ContainerInput>
        </Secao>

        <Secao>
          <Legenda>Socioeconômico</Legenda>
          <ContainerInput><Label>Endereço completo</Label><Textarea value={form.enderecoCompleto} onChange={set('enderecoCompleto')} /></ContainerInput>
          <ContainerInput><Label>Custo mensal com transporte (22 idas e voltas)</Label><Input value={form.custoTransporte} onChange={set('custoTransporte')} /></ContainerInput>
          <ContainerInput><Label>Tempo diário de deslocamento</Label><Input value={form.tempoTransporte} onChange={set('tempoTransporte')} /></ContainerInput>
          <ContainerInput><Label>Acesso à internet</Label><Input value={form.acessoInternet} onChange={set('acessoInternet')} /></ContainerInput>
          <ContainerInput><Label>Plataforma de acesso a materiais</Label><Input value={form.plataformaEstudo} onChange={set('plataformaEstudo')} /></ContainerInput>
          <ContainerInput><Label>Materiais físicos</Label><Input value={form.materiaisFisicos} onChange={set('materiaisFisicos')} /></ContainerInput>
          <ContainerInput><Label>Ambiente de estudo</Label><Input value={form.ambienteEstudo} onChange={set('ambienteEstudo')} /></ContainerInput>
          <ContainerInput><Label>Horas de estudo diárias fora do cursinho</Label><Input value={form.horasEstudoDiarias} onChange={set('horasEstudoDiarias')} /></ContainerInput>
        </Secao>

        <Secao>
          <Legenda>Sobre o cursinho</Legenda>
          <ContainerInput><Label>Instagram (@)</Label><Input value={form.instagram} onChange={set('instagram')} /></ContainerInput>
          <ContainerInput><Label>Como soube do cursinho?</Label><Input value={form.comoSoube} onChange={set('comoSoube')} /></ContainerInput>
          <ContainerInput><Label>Ano em que foi ex-aluno (se aplicável)</Label><Input value={form.anoExAluno} onChange={set('anoExAluno')} /></ContainerInput>
          <ContainerInput><Label>O que sabe/ouviu sobre o cursinho</Label><Textarea value={form.oQueSabeCursinho} onChange={set('oQueSabeCursinho')} /></ContainerInput>
          <ContainerInput><Label>Já participou de coletivos/projetos?</Label><Input value={form.participouColetivos} onChange={set('participouColetivos')} /></ContainerInput>
          <ContainerInput><Label>Descreva os coletivos</Label><Textarea value={form.descricaoColetivos} onChange={set('descricaoColetivos')} /></ContainerInput>
          <ContainerInput><Label>Sabe o que é autogestão?</Label><Input value={form.sabeAutogestao} onChange={set('sabeAutogestao')} /></ContainerInput>
          <ContainerInput><Label>Sua experiência/opinião sobre autogestão</Label><Textarea value={form.experienciaAutogestao} onChange={set('experienciaAutogestao')} /></ContainerInput>
          <ContainerInput><Label>Participação em coletivos colabora para a formação? Por quê?</Label><Textarea value={form.opiniaoColetivos} onChange={set('opiniaoColetivos')} /></ContainerInput>
        </Secao>

        <Secao>
          <Legenda>Termos</Legenda>
          <ContainerInput>
            <label style={{ color: 'white', fontSize: '13px' }}>
              <input type="checkbox" checked={form.lgpdAceite} onChange={set('lgpdAceite')} required />
              {' '}Declaro estar ciente e de acordo com a LGPD e com o uso dos meus dados para os fins do processo de matrícula.
            </label>
          </ContainerInput>
          <ContainerInput>
            <label style={{ color: 'white', fontSize: '13px' }}>
              <input type="checkbox" checked={form.cienteProcesso} onChange={set('cienteProcesso')} />
              {' '}Estou ciente do processo explicado acima.
            </label>
          </ContainerInput>
        </Secao>

        {feedbackErro && <MensagemErro>{feedbackErro}</MensagemErro>}
        {feedbackSucesso && <MensagemSucesso>{feedbackSucesso}</MensagemSucesso>}

        <Botao type="submit">Enviar matrícula</Botao>

        <LinkLogin>
          Já tem conta? <Link to="/login">Fazer login</Link>
        </LinkLogin>
      </Formulario>
    </FormContainer>
  );
}

export default PaginaMatricula;