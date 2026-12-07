// server/utils/pontuacao.js

const PONTOS_TRANSPORTE = {
  '0-50': 3,
  '50-100': 3,
  '101-150': 3,
  '151-200': 2,
  '251-300': 2,
  '301-350': 1,
  '351+': 1,
};

const PONTOS_TEMPO = {
  '0-30': 5,
  '31-60': 5,
  '1h-1h30': 5,
  '1h30-2h': 4,
  '2h30-3h': 2,
  '3h+': 1,
};

const PONTOS_ESCOLA = {
  regular_privado: 0,
  tecnico_privado: 0,
  regular_publico: 5,
  tecnico_publico: 5,
  supletivo_publico: 5,
};

export function calcularPontuacao(respostas = {}) {
  const detalhes = [];
  const add = (id, descricao, pontos) => {
    if (pontos > 0) detalhes.push({ id, descricao, pontos });
  };

  if (['trans', 'nao-binaria'].includes(respostas.identidadeGenero)) {
    add('identidadeGenero', `Identidade de gênero (${respostas.identidadeGenero})`, 100);
  }

  if (respostas.refugiado === 'sim') {
    add('refugiado', 'Refugiado(a) político(a)', 100);
  }

  if (respostas.participouColetivos === 'sim') {
    add('participouColetivos', 'Participação em coletivos/projetos', 100);
  }

  const pontosEscola = PONTOS_ESCOLA[respostas.tipoEscola] ?? 0;
  if (pontosEscola > 0) {
    add('tipoEscola', `Escola (${respostas.tipoEscola})`, pontosEscola);
  }

  const pontosTransporte = PONTOS_TRANSPORTE[respostas.custoTransporte] ?? 0;
  if (pontosTransporte > 0) {
    add('custoTransporte', `Custo de transporte (${respostas.custoTransporte})`, pontosTransporte);
  }

  const pontosTempo = PONTOS_TEMPO[respostas.tempoDeslocamento] ?? 0;
  if (pontosTempo > 0) {
    add('tempoDeslocamento', `Tempo de deslocamento (${respostas.tempoDeslocamento})`, pontosTempo);
  }

  const total = detalhes.reduce((acc, d) => acc + d.pontos, 0);
  return { total, detalhes };
}

export { PONTOS_TRANSPORTE, PONTOS_TEMPO, PONTOS_ESCOLA };