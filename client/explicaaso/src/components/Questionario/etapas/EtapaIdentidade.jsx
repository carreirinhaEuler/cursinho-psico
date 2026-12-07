// client/src/components/Questionario/etapas/EtapaIdentidade.jsx
import {
  EtapaContainer, EtapaTitulo, EtapaSubtitulo,
  Campo, Label, TextArea, GrupoOpcoes, OpcaoRadio, MensagemErro,
} from '../estilos';

function GrupoRadio({ opcoes, campo, respostas, atualizar, isMobile }) {
  return (
    <GrupoOpcoes $isMobile={isMobile}>
      {opcoes.map((op) => (
        <OpcaoRadio
          key={op.valor}
          $isMobile={isMobile}
          $selecionado={respostas[campo] === op.valor}
        >
          <input
            type="radio"
            name={campo}
            value={op.valor}
            checked={respostas[campo] === op.valor}
            onChange={() => atualizar(campo, op.valor)}
          />
          {op.label}
        </OpcaoRadio>
      ))}
    </GrupoOpcoes>
  );
}

function EtapaIdentidade({ respostas, erros, atualizar, isMobile }) {
  return (
    <EtapaContainer $isMobile={isMobile}>
      <EtapaTitulo $isMobile={isMobile}>Identidade e diversidade</EtapaTitulo>
      <EtapaSubtitulo $isMobile={isMobile}>
        Suas respostas são confidenciais e ajudam na priorização da lista de espera.
      </EtapaSubtitulo>

      <Campo>
        <Label $isMobile={isMobile}>Você é uma pessoa cis, trans ou não-binária? *</Label>
        <GrupoRadio
          campo="identidadeGenero"
          respostas={respostas}
          atualizar={atualizar}
          isMobile={isMobile}
          opcoes={[
            { valor: 'cis', label: 'Cis' },
            { valor: 'trans', label: 'Trans' },
            { valor: 'nao-binaria', label: 'Não-binária' },
            { valor: 'prefiro-nao-dizer', label: 'Prefiro não dizer' },
          ]}
        />
        {erros.identidadeGenero && <MensagemErro>{erros.identidadeGenero}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Em relação a raça/etnia, como você se declara? *</Label>
        <GrupoRadio
          campo="racaEtnia"
          respostas={respostas}
          atualizar={atualizar}
          isMobile={isMobile}
          opcoes={[
            { valor: 'branca', label: 'Branca' },
            { valor: 'preta', label: 'Preta' },
            { valor: 'parda', label: 'Parda' },
            { valor: 'amarela', label: 'Amarela' },
            { valor: 'indigena', label: 'Indígena' },
          ]}
        />
        {erros.racaEtnia && <MensagemErro>{erros.racaEtnia}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Você é refugiado(a) político(a)? *</Label>
        <GrupoRadio
          campo="refugiado"
          respostas={respostas}
          atualizar={atualizar}
          isMobile={isMobile}
          opcoes={[
            { valor: 'nao', label: 'Não' },
            { valor: 'sim', label: 'Sim' },
          ]}
        />
        {respostas.refugiado === 'sim' && (
          <TextArea
            $isMobile={isMobile}
            placeholder="De qual país?"
            value={respostas.refugiadoPais || ''}
            onChange={(e) => atualizar('refugiadoPais', e.target.value)}
          />
        )}
        {erros.refugiado && <MensagemErro>{erros.refugiado}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Possui algum tipo de deficiência? *</Label>
        <GrupoRadio
          campo="deficiencia"
          respostas={respostas}
          atualizar={atualizar}
          isMobile={isMobile}
          opcoes={[
            { valor: 'nao', label: 'Não' },
            { valor: 'sim', label: 'Sim' },
          ]}
        />
        {respostas.deficiencia === 'sim' && (
          <TextArea
            $isMobile={isMobile}
            placeholder="Descreva a deficiência e recursos de acessibilidade necessários"
            value={respostas.deficienciaDescricao || ''}
            onChange={(e) => atualizar('deficienciaDescricao', e.target.value)}
          />
        )}
        {erros.deficiencia && <MensagemErro>{erros.deficiencia}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Doenças, transtornos ou condições médicas sensíveis</Label>
        <TextArea
          $isMobile={isMobile}
          placeholder="Uso de medicamentos controlados, alergias graves... (opcional)"
          value={respostas.condicaoSaude || ''}
          onChange={(e) => atualizar('condicaoSaude', e.target.value)}
        />
      </Campo>
    </EtapaContainer>
  );
}

export default EtapaIdentidade;