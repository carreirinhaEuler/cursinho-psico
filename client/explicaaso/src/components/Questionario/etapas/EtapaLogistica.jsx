// client/src/components/Questionario/etapas/EtapaLogistica.jsx
import {
  EtapaContainer, EtapaTitulo, EtapaSubtitulo,
  Campo, Label, TextArea, Select, MensagemErro,
} from '../estilos';

function EtapaLogistica({ respostas, erros, atualizar, isMobile }) {
  return (
    <EtapaContainer $isMobile={isMobile}>
      <EtapaTitulo $isMobile={isMobile}>Logística e acesso</EtapaTitulo>
      <EtapaSubtitulo $isMobile={isMobile}>
        Considere sua realidade real de deslocamento e estudo.
      </EtapaSubtitulo>

      <Campo>
        <Label $isMobile={isMobile}>Endereço completo *</Label>
        <TextArea
          $isMobile={isMobile}
          placeholder="Rua, número, bairro, cidade"
          value={respostas.endereco || ''}
          onChange={(e) => atualizar('endereco', e.target.value)}
        />
        {erros.endereco && <MensagemErro>{erros.endereco}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Custo mensal com transporte (22 idas e voltas) *</Label>
        <Select
          $isMobile={isMobile}
          value={respostas.custoTransporte || ''}
          onChange={(e) => atualizar('custoTransporte', e.target.value)}
        >
          <option value="">Selecione</option>
          <option value="0-50">Entre R$ 0 e R$ 50</option>
          <option value="50-100">Entre R$ 50 e R$ 100</option>
          <option value="101-150">Entre R$ 101 e R$ 150</option>
          <option value="151-200">Entre R$ 151 e R$ 200</option>
          <option value="251-300">Entre R$ 251 e R$ 300</option>
          <option value="301-350">Entre R$ 301 e R$ 350</option>
          <option value="351+">Mais que R$ 351</option>
        </Select>
        {erros.custoTransporte && <MensagemErro>{erros.custoTransporte}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Tempo diário de ida e volta *</Label>
        <Select
          $isMobile={isMobile}
          value={respostas.tempoDeslocamento || ''}
          onChange={(e) => atualizar('tempoDeslocamento', e.target.value)}
        >
          <option value="">Selecione</option>
          <option value="0-30">Entre 0 e 30 minutos</option>
          <option value="31-60">Entre 31 minutos e 1 hora</option>
          <option value="1h-1h30">Entre 1 hora e 1 hora e meia</option>
          <option value="1h30-2h">Entre 1 hora e meia e 2 horas</option>
          <option value="2h30-3h">Entre 2 horas e meia e 3 horas</option>
          <option value="3h+">Mais que 3 horas</option>
        </Select>
        {erros.tempoDeslocamento && <MensagemErro>{erros.tempoDeslocamento}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Como é seu acesso à internet? *</Label>
        <Select
          $isMobile={isMobile}
          value={respostas.acessoInternet || ''}
          onChange={(e) => atualizar('acessoInternet', e.target.value)}
        >
          <option value="">Selecione</option>
          <option value="boa">Boa, consigo assistir aulas e baixar materiais</option>
          <option value="regular">Regular, às vezes cai</option>
          <option value="ruim">Ruim, só mensagens e textos</option>
          <option value="sem">Não tenho acesso em casa</option>
        </Select>
        {erros.acessoInternet && <MensagemErro>{erros.acessoInternet}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Plataforma de acesso a materiais virtuais</Label>
        <Select
          $isMobile={isMobile}
          value={respostas.plataformaAcesso || ''}
          onChange={(e) => atualizar('plataformaAcesso', e.target.value)}
        >
          <option value="">Selecione</option>
          <option value="celular">Celular</option>
          <option value="computador">Computador</option>
          <option value="tablet">Tablet</option>
          <option value="outro">Outro</option>
        </Select>
      </Campo>
    </EtapaContainer>
  );
}

export default EtapaLogistica;