// client/src/components/Questionario/etapas/EtapaSocioCultural.jsx
import {
  EtapaContainer, EtapaTitulo, EtapaSubtitulo,
  Campo, Label, Select, TextArea, GrupoOpcoes, OpcaoRadio, MensagemErro,
} from '../estilos';

function EtapaSocioCultural({ respostas, erros, atualizar, isMobile }) {
  return (
    <EtapaContainer $isMobile={isMobile}>
      <EtapaTitulo $isMobile={isMobile}>Sobre o cursinho e coletividade</EtapaTitulo>

      <Campo>
        <Label $isMobile={isMobile}>Como ficou sabendo sobre o cursinho? *</Label>
        <Select
          $isMobile={isMobile}
          value={respostas.comoSoube || ''}
          onChange={(e) => atualizar('comoSoube', e.target.value)}
        >
          <option value="">Selecione</option>
          <option value="instagram">Instagram</option>
          <option value="amigos">Amigos/família</option>
          <option value="escola">Escola</option>
          <option value="ex-aluno">Ex-aluno</option>
          <option value="outro">Outro</option>
        </Select>
        {erros.comoSoube && <MensagemErro>{erros.comoSoube}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Você já participou de coletivos/projetos? *</Label>
        <GrupoOpcoes $isMobile={isMobile}>
          {[
            { valor: 'nao', label: 'Não' },
            { valor: 'sim', label: 'Sim' },
          ].map((op) => (
            <OpcaoRadio
              key={op.valor}
              $isMobile={isMobile}
              $selecionado={respostas.participouColetivos === op.valor}
            >
              <input
                type="radio"
                name="participouColetivos"
                value={op.valor}
                checked={respostas.participouColetivos === op.valor}
                onChange={() => atualizar('participouColetivos', op.valor)}
              />
              {op.label}
            </OpcaoRadio>
          ))}
        </GrupoOpcoes>
        {respostas.participouColetivos === 'sim' && (
          <TextArea
            $isMobile={isMobile}
            placeholder="Descreva brevemente sua participação"
            value={respostas.coletivosDescricao || ''}
            onChange={(e) => atualizar('coletivosDescricao', e.target.value)}
          />
        )}
        {erros.participouColetivos && <MensagemErro>{erros.participouColetivos}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>O que sabe sobre autogestão?</Label>
        <TextArea
          $isMobile={isMobile}
          value={respostas.autogestao || ''}
          onChange={(e) => atualizar('autogestao', e.target.value)}
        />
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Participação em coletivos colabora para a formação? Por quê?</Label>
        <TextArea
          $isMobile={isMobile}
          value={respostas.participacaoFormacao || ''}
          onChange={(e) => atualizar('participacaoFormacao', e.target.value)}
        />
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Instagram (opcional)</Label>
        <TextArea
          $isMobile={isMobile}
          placeholder="@seu_perfil"
          value={respostas.instagram || ''}
          onChange={(e) => atualizar('instagram', e.target.value)}
        />
      </Campo>
    </EtapaContainer>
  );
}

export default EtapaSocioCultural;