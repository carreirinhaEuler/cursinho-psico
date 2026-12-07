// client/src/components/Questionario/validacoes.js

export function validarEtapa(idEtapa, respostas) {
  const erros = {};

  switch (idEtapa) {
    case 'dadosPessoais':
      if (!respostas.nome?.trim()) erros.nome = 'Informe seu nome.';
      if (!respostas.email?.trim()) erros.email = 'Informe seu email.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(respostas.email))
        erros.email = 'Email inválido.';
      if (!respostas.celular?.trim()) erros.celular = 'Informe seu celular.';
      if (!respostas.dataNascimento) erros.dataNascimento = 'Informe a data de nascimento.';
      break;

    case 'identidade':
      if (!respostas.identidadeGenero) erros.identidadeGenero = 'Selecione uma opção.';
      if (!respostas.racaEtnia) erros.racaEtnia = 'Selecione uma opção.';
      if (!respostas.refugiado) erros.refugiado = 'Selecione uma opção.';
      if (!respostas.deficiencia) erros.deficiencia = 'Selecione uma opção.';
      break;

    case 'escolaridade':
      if (!respostas.tipoEscola) erros.tipoEscola = 'Selecione o tipo de escola.';
      if (!respostas.anoConclusao) erros.anoConclusao = 'Informe o ano de conclusão.';
      break;

    case 'logistica':
      if (!respostas.endereco?.trim()) erros.endereco = 'Informe seu endereço.';
      if (!respostas.custoTransporte) erros.custoTransporte = 'Selecione uma faixa.';
      if (!respostas.tempoDeslocamento) erros.tempoDeslocamento = 'Selecione uma faixa.';
      if (!respostas.acessoInternet) erros.acessoInternet = 'Selecione uma opção.';
      break;

    case 'estudos':
      if (!respostas.horasEstudo) erros.horasEstudo = 'Selecione uma opção.';
      if (!respostas.ambienteEstudo) erros.ambienteEstudo = 'Selecione uma opção.';
      break;

    case 'socioCultural':
      if (!respostas.comoSoube) erros.comoSoube = 'Selecione uma opção.';
      if (!respostas.participouColetivos) erros.participouColetivos = 'Selecione uma opção.';
      break;

    default:
      break;
  }

  return erros;
}

export function temErros(erros) {
  return Object.keys(erros).length > 0;
}