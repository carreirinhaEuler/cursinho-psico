// client/src/components/Login/InputComponent/InputComponent.js
import styled from 'styled-components';

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 85%;
  margin: 15px 0 30px 0;
`;

const Label = styled.label`
  color: #2E6B6B;
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 6px;
`;

const Input = styled.input`
  width: 100%;
  padding: 0 12px;
  border: 2px solid #d0d7d7;
  border-radius: 8px;
  margin: 0;
  height: 44px;
  font-size: 16px;
  background-color: #FAFAF5;
  color: #333;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus {
    border-color: #68A84C;
    box-shadow: 0 0 0 3px rgba(104, 168, 76, 0.2);
  }
`;

function InputComponent(props) {
  return (
    <InputContainer>
      <Label htmlFor={props.id}>{props.label}</Label>
      <Input
        type={props.type}
        id={props.id}
        value={props.value}
        onChange={props.onChange}
        required={props.required}
        autoComplete={props.autoComplete}
      />
    </InputContainer>
  );
}

export default InputComponent;