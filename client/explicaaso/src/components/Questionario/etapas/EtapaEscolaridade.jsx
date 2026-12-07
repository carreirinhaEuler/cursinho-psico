// client/src/components/Questionario/etapas/EtapaEscolaridade.jsx
import {
  EtapaContainer, EtapaTitulo, EtapaSubtitulo,
  Campo, Label, Input, Select, GrupoOpcoes, OpcaoRadio, MensagemErro, LinhaDupla,
} from '../estilos';

function EtapaEscolaridade({ respostas, erros, atualizar, isMobile }) {
  return (
    <EtapaContainer $isMobile={isMobile}>
      <EtapaTitulo $isMobile={isMobile}>Escolaridade</EtapaTitulo>
      <EtapaSubtitulo $isMobile={isMobile}>
        Onde você estudou influencia na pontuação da lista de espera.
      </EtapaSubtitulo>

      <Campo>
        <Label $isMobile={isMobile}>Tipo de escola onde fez a maior parte do Ensino Médio *</Label>
        <Select
          $isMobile={isMobile}
          value={respostas.tipoEscola || ''}
          onChange={(e) => atualizar('tipoEscola', e.target.value)}
        >
          <option value="">Selecione</option>
          <option value="regular_privado">Ensino Médio Regular — Privado</option>
          <option value="tecnico_privado">Ensino Médio Técnico — Privado</option>
          <option value="regular_publico">Ensino Médio Regular — Público</option>
          <option value="tecnico_publico">Ensino Médio Técnico — Público</option>
          <option value="supletivo_publico">Supletivo Público (EJA/CIEJA)</option>
        </Select>
        {erros.tipoEscola && <MensagemErro>{erros.tipoEscola}</MensagemErro>}
      </Campo>

      <LinhaDupla $isMobile={isMobile}>
        <Campo>
          <Label $isMobile={isMobile}>Ano de conclusão do Ensino Médio *</Label>
          <Input
            $isMobile={isMobile}
            type="number"
            inputMode="numeric"
            value={respostas.anoConclusao || ''}
            onChange={(e) => atualizar('anoConclusao', e.target.value)}
          />
          {erros.anoConclusao && <MensagemErro>{erros.anoConclusao}</MensagemErro>}
        </Campo>

        <Campo>
          <Label $isMobile={isMobile}>Escola onde concluiu/completará</Label>
          <Input
            $isMobile={isMobile}
            type="text"
            value={respostas.escola || ''}
            onChange={(e) => atualizar('escola', e.target.value)}
          />
        </Campo>
      </LinhaDupla>

      <Campo>
        <Label $isMobile={isMobile}>Situação atual de escolaridade</Label>
        <Select
          $isMobile={isMobile}
          value={respostas.situacaoAtual || ''}
          onChange={(e) => atualizar('situacaoAtual', e.target.value)}
        >
          <option value="">Selecione</option>
          <option value="concluido">Ensino Médio concluído</option>
          <option value="cursando">Cursando Ensino Médio</option>
          <option value="cursando_faculdade">Cursando faculdade</option>
          <option value="faculdade_concluida">Faculdade concluída</option>
        </Select>
      </Campo>
    </EtapaContainer>
  );
}

export default EtapaEscolaridade;