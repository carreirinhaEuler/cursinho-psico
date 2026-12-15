// client/src/pages/PaginaEditarPost.js
import './postPlaceholder.css';

import { useEffect, useState, useContext } from "react";
import RichText from "../components/EditorTexto/RichText";
import styled from "styled-components";
import { useEditor } from "@tiptap/react";
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import { useNavigate, useParams } from "react-router-dom";
import { jwtDecode } from 'jwt-decode';
import { AuthContext } from '../App';
import { API_URL } from '../services/api';

const ContainerPag = styled.div`
    width: 100%;
    margin: ${({ $isMobile }) => ($isMobile ? '0 5%' : '0 15%')};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    padding: 2rem 1rem;
    box-sizing: border-box;
`;

const Titulo = styled.input`
    width: 100%;
    margin: 1% 0;
    border: 2px solid #d0d7d7;
    border-radius: 8px;
    background: #FAFAF5;
    font-size: 28px;
    display: flex;
    padding: 1.5% 2%;
    text-indent: 0;
    color: #333;
    box-sizing: border-box;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;

    &:focus {
        outline: none;
        border-color: #68A84C;
        box-shadow: 0 0 0 3px rgba(104, 168, 76, 0.2);
    }
`;

const ContainerBotao = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    margin-top: 1rem;
`;

const Botao = styled.button`
    width: ${({ $isMobile }) => ($isMobile ? '40%' : '20%')};
    border: none;
    border-radius: 8px;
    background-color: #2E6B6B;
    font-size: 24px;
    font-weight: 600;
    color: #fff;
    height: 50px;
    margin: 1% 0;
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15);
    transition: background-color 0.3s ease, box-shadow 0.3s ease;

    &:hover {
        background-color: #68A84C;
        box-shadow: 0px 8px 16px rgba(0, 0, 0, 0.2);
        cursor: pointer;
    }
`;

function PaginaEditarPost(props) {
    const { idPost } = useParams();
    const [titulo, setTitulo] = useState('');
    const [texto, setTexto] = useState('');
    const [autorUpdate, setAutor] = useState('');
    const [loaded, setLoaded] = useState(false);
    const navigate = useNavigate();
    const authAxios = useContext(AuthContext);

    const editor = useEditor({
        extensions: [
          StarterKit.configure({
            bulletList: {
              keepMarks: true,
              keepAttributes: false,
            },
            orderedList: {
              keepMarks: true,
              keepAttributes: false,
            },
          }),
          Underline,
          Placeholder.configure({
            emptyEditorClass: 'is-editor-empty',
            placeholder: 'Estou pensando em...'
          })
        ],
        onUpdate: ({ editor }) => {
          const html = editor.getHTML();
          setTexto(html);
        }
    });

    useEffect(() => {
      if (idPost && !loaded) {
        authAxios.get(`${API_URL}/blog/list/${idPost}`)
        .then(response => {
            setTitulo(response.data.titulo);
            setTexto(response.data.texto);
            setAutor(response.data.autor);
        })
        .catch(error => {
            console.error('Error fetching data', error);
        });
      }

      if (texto && !loaded && editor) {
        setLoaded(true);
        editor.chain().setContent(texto).run();
      }
    }, [idPost, editor, texto, loaded, authAxios]);

    const criarPost = async (e) => {
      e.preventDefault();
      const token = localStorage.getItem('token');
      const autor = jwtDecode(token).nome + ' ' + jwtDecode(token).sobrenome;

      await authAxios.post(
        `${API_URL}/blog/post`,
        {
          titulo: titulo,
          texto: texto,
          autor: autor,
          imagem: ''
        },
        {
          headers: {
            'Content-Type': 'application/json'
          },
        }
      )
        .then(() => {
          console.log('Feito o envio');
          navigate('/pagina-blog');
        })
        .catch((error) => {
          console.error('Error submitting post', error);
        });
    };

    const updatePost = async (e) => {
      e.preventDefault();

      await authAxios.patch(
        `${API_URL}/blog/update/${idPost}`,
        {
          titulo: titulo,
          texto: texto,
          autor: autorUpdate,
          imagem: ''
        },
        {
          headers: {
            'Content-Type': 'application/json'
          },
        }
      )
        .then(() => {
          console.log('Feito o update');
          navigate('/pagina-blog');
        })
        .catch((error) => {
          console.error('Error submitting post', error);
        });
    };

    return (
        <ContainerPag $isMobile={props.isMobile}>
          <Titulo
            placeholder="Título do Post"
            defaultValue={titulo}
            onChange={(e) => { setTitulo(e.target.value); }}
          />
          <RichText isMobile={props.isMobile} editor={editor} />
          <ContainerBotao>
            <Botao $isMobile={props.isMobile} onClick={idPost ? updatePost : criarPost}>
              Postar
            </Botao>
          </ContainerBotao>
        </ContainerPag>
    );
}

export default PaginaEditarPost;