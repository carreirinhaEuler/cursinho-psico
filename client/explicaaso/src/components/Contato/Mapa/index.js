import styled from 'styled-components';

const CONTAINERMAPA = styled.div`
    height: 100%;
    width: 100%;
`;

const DSKMAP = styled.div`
    iframe {
        height: 65vh;
        margin-top: 10vh;
        width: 40vw;
    }
`;

const MOBMAP = styled.div`
    iframe {
        width: 100%;
        height: 100%;
        border: 0;
    }
`;


function Mapa(props) {
    const MAPS_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.3598877333247!2d-46.72950714826586!3d-23.555514689124685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce563e9e87ac29%3A0x90ad5e1df0120935!2sInstituto%20de%20Psicologia%20da%20Universidade%20de%20S%C3%A3o%20Paulo%20(IPUSP)!5e0!3m2!1spt-BR!2sbr!4v1792779082947!5m2!1spt-BR!2sbr";

    return (
        <CONTAINERMAPA>

            {/* Disposição mobile da página */}
            {props.isMobile &&
                <MOBMAP>
                    <iframe
                        src={MAPS_URL}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        title="Localização do Cursinho da Psico - IPUSP"
                    />
                </MOBMAP>
            }

            {/* Disposição desktop da página */}
            {!props.isMobile &&
                <DSKMAP>
                    <iframe
                        src={MAPS_URL}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        title="Localização do Cursinho da Psico - IPUSP"
                    />
                </DSKMAP>
            }

        </CONTAINERMAPA>
    );
}

export default Mapa;
