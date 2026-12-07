// client/explicaaso/src/components/Professor/PerfilProfessor/index.js
import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { jwtDecode } from 'jwt-decode';

const Container = styled.div`
  width: 100%;
  padding: 40px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Card = styled.div`
  background: #FFFFFF;
  border-radius: 16px;
  padding: 32px;
  width: ${({ $isMobile }) => ($isMobile ? '95%' : '600px')};
  box-shadow: 0 4px 12px rgba(50, 45, 42, 0.10);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`;

const Avatar = styled.img`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #A73D4F;
`;

const BotaoUpload = styled.label`
  background: #60755B;
  color: #FFFFFF;
  padding: 10px 20px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: background 0.2s;

  &:hover { background: #4E6049; }

  input { display: none; }
`;

const Campo = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  color: #322D2A;
  font-weight: 600;
  font-size: 16px;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: 12px;
  border: 2px solid #E5DAD2;
  border-radius: 8px;
  font-family: inherit;
  font-size: 15px;
  color: #322D2A;
  resize: vertical;
  outline: none;

  &:focus {
    border-color: #A73D4F;
    box-shadow: 0 0 0 3px rgba(167, 61, 79, 0.15);
  }
`;

const BotaoSalvar = styled.button`
  background: #A73D4F;
  color: #FFFFFF;
  border: none;
  padding: 12px 28px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background: #8B2F40; }
`;

function PerfilProfessor({ isMobile }) {
  const [nome, setNome] = useState('');
  const [bio, setBio] = useState('');
  const [foto, setFoto] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const decoded = jwtDecode(token);
      setNome(decoded.nome || 'Professor');
      setBio(decoded.bio || '');
    }
  }, []);

  const handleFoto = (e) => {
    const arquivo = e.target.files[0];
    if (arquivo) {
      setFoto(URL.createObjectURL(arquivo));
      // TODO: enviar pro back-end (S3/Firebase)
    }
  };

  const handleSalvar = () => {
    // TODO: PUT /user/perfil quando a rota existir no back-end
    console.log('Salvar bio:', bio);
    alert('Perfil salvo localmente (mock). Back-end será plugado depois.');
  };

  return (
    <Container $isMobile={isMobile}>
      <Card $isMobile={isMobile}>
        <Avatar
          src={foto || require('../../../images/logos/perfil.jpg')}
          alt="Foto de perfil"
        />
        <BotaoUpload>
          Alterar foto
          <input type="file" accept="image/*" onChange={handleFoto} />
        </BotaoUpload>

        <Campo>
          <Label>Nome</Label>
          <span style={{ color: '#5C5551' }}>{nome}</span>
        </Campo>

        <Campo>
          <Label>Sobre você</Label>
          <TextArea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Conte um pouco sobre sua formação e experiência..."
          />
        </Campo>

        <BotaoSalvar onClick={handleSalvar}>Salvar alterações</BotaoSalvar>
      </Card>
    </Container>
  );
}

export default PerfilProfessor;