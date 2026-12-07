// client/src/components/Questionario/etapas/EtapaEstudos.jsx
import {
  EtapaContainer, EtapaTitulo, EtapaSubtitulo,
  Campo, Label, Select, TextArea, MensagemErro,
} from '../estilos';

function EtapaEstudos({ respostas, erros, atualizar, isMobile }) {
  return (
    <EtapaContainer $isMobile={isMobile}>
      <EtapaTitulo $isMobile={isMobile}>Rotina de estudos</EtapaTitulo>
      <EtapaSubtitulo $isMobile={isMobile}>
        Queremos entender sua disponibilidade para planejar as turmas.
      </EtapaSubtitulo>

      <Campo>
        <Label $isMobile={isMobile}>Horas por dia de estudo fora do cursinho *</Label>
        <Select
          $isMobile={isMobile}
          value={respostas.horasEstudo || ''}
          onChange={(e) => atualizar('horasEstudo', e.target.value)}
        >
          <option value="">Selecione</option>
          <option value="menos-1">Menos de 1 hora</option>
          <option value="1-2">Entre 1 e 2 horas</option>
          <option value="2-3">Entre 2 e 3 horas</option>
          <option value="3-4">Entre 3 e 4 horas</option>
          <option value="4+">Mais de 4 horas</option>
        </Select>
        {erros.horasEstudo && <MensagemErro>{erros.horasEstudo}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Ambiente de estudo fora do cursinho *</Label>
        <Select
          $isMobile={isMobile}
          value={respostas.ambienteEstudo || ''}
          onChange={(e) => atualizar('ambienteEstudo', e.target.value)}
        >
          <option value="">Selecione</option>
          <option value="individual">Quarto/espaço individual com mesa</option>
          <option value="compartilhado">Espaço compartilhado</option>
          <option value="biblioteca">Biblioteca ou espaço público</option>
          <option value="sem-espaco">Não tenho espaço fixo</option>
        </Select>
        {erros.ambienteEstudo && <MensagemErro>{erros.ambienteEstudo}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Você trabalha? Qual sua profissão/área?</Label>
        <TextArea
          $isMobile={isMobile}
          placeholder="Se não trabalha, deixe em branco."
          value={respostas.trabalho || ''}
          onChange={(e) => atualizar('trabalho', e.target.value)}
        />
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Cursos que pretende cursar</Label>
        <TextArea
          $isMobile={isMobile}
          value={respostas.cursosPretendidos || ''}
          onChange={(e) => atualizar('cursosPretendidos', e.target.value)}
        />
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Vestibulares que pretende prestar</Label>
        <TextArea
          $isMobile={isMobile}
          value={respostas.vestibulares || ''}
          onChange={(e) => atualizar('vestibulares', e.target.value)}
        />
      </Campo>
    </EtapaContainer>
  );
}

export default EtapaEstudos;