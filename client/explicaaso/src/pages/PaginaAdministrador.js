// client/src/pages/PaginaAdministrador.js
import styled from 'styled-components';
import Informacao from '../components/Administrador/Info';

const ContainerPag = styled.div`
    width: auto;
    height: 100%;
`

function PaginaAdmin(props) {
    return (
        <ContainerPag>
            <Informacao isMobile={props.isMobile} />
        </ContainerPag>
    );
}

export default PaginaAdmin;