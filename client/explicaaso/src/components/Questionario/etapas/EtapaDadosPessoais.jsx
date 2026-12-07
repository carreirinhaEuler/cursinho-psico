// client/src/components/Questionario/etapas/EtapaDadosPessoais.jsx
import {
  EtapaContainer, EtapaTitulo, EtapaSubtitulo,
  Campo, Label, Input, MensagemErro, LinhaDupla,
} from '../estilos';

function EtapaDadosPessoais({ respostas, erros, atualizar, isMobile }) {
  return (
    <EtapaContainer $isMobile={isMobile}>
      <EtapaTitulo $isMobile={isMobile}>Dados pessoais</EtapaTitulo>
      <EtapaSubtitulo $isMobile={isMobile}>
        Preencha com atenção. Esses dados serão usados para contato e matrícula.
      </EtapaSubtitulo>

      <Campo>
        <Label $isMobile={isMobile}>Nome social (se houver)</Label>
        <Input
          $isMobile={isMobile}
          type="text"
          value={respostas.nomeSocial || ''}
          onChange={(e) => atualizar('nomeSocial', e.target.value)}
          placeholder="Como você quer ser chamado(a)"
        />
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Nome completo *</Label>
        <Input
          $isMobile={isMobile}
          type="text"
          value={respostas.nome || ''}
          onChange={(e) => atualizar('nome', e.target.value)}
        />
        {erros.nome && <MensagemErro>{erros.nome}</MensagemErro>}
      </Campo>

      <Campo>
        <Label $isMobile={isMobile}>Email *</Label>
        <Input
          $isMobile={isMobile}
          type="email"
          inputMode="email"
          value={respostas.email || ''}
          onChange={(e) => atualizar('email', e.target.value)}
        />
        {erros.email && <MensagemErro>{erros.email}</MensagemErro>}
      </Campo>

      <LinhaDupla $isMobile={isMobile}>
        <Campo>
          <Label $isMobile={isMobile}>Celular *</Label>
          <Input
            $isMobile={isMobile}
            type="tel"
            inputMode="tel"
            value={respostas.celular || ''}
            onChange={(e) => atualizar('celular', e.target.value)}
            placeholder="(11) 91234-5678"
          />
          {erros.celular && <MensagemErro>{erros.celular}</MensagemErro>}
        </Campo>

        <Campo>
          <Label $isMobile={isMobile}>Data de nascimento *</Label>
          <Input
            $isMobile={isMobile}
            type="date"
            value={respostas.dataNascimento || ''}
            onChange={(e) => atualizar('dataNascimento', e.target.value)}
          />
          {erros.dataNascimento && <MensagemErro>{erros.dataNascimento}</MensagemErro>}
        </Campo>
      </LinhaDupla>

      <LinhaDupla $isMobile={isMobile}>
        <Campo>
          <Label $isMobile={isMobile}>CPF</Label>
          <Input
            $isMobile={isMobile}
            type="text"
            inputMode="numeric"
            value={respostas.cpf || ''}
            onChange={(e) => atualizar('cpf', e.target.value)}
          />
        </Campo>

        <Campo>
          <Label $isMobile={isMobile}>Nacionalidade</Label>
          <Input
            $isMobile={isMobile}
            type="text"
            value={respostas.nacionalidade || ''}
            onChange={(e) => atualizar('nacionalidade', e.target.value)}
          />
        </Campo>
      </LinhaDupla>
    </EtapaContainer>
  );
}

export default EtapaDadosPessoais;