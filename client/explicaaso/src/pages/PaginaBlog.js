// client/src/pages/PaginaBlog.js
import ContainerInfo from "../components/Blog/ContainerInfo";
import styled from 'styled-components';
import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from '../services/api';

const ContainerPag = styled.div`
    width: 100%;
`

function PaginaBlog(props) {
    const [blogPosts, setBlogPosts] = useState([]);

    useEffect(() => {
        axios.get(`${API_URL}/blog/list`)
        .then(response => {
            setBlogPosts(response.data);
        })
        .catch(error => {
            console.error('Error fetching data', error);
        });
    }, []);

    return (
        <ContainerPag>
            <ContainerInfo isMobile={props.isMobile} blogPosts={blogPosts}/>
        </ContainerPag>
    );
}

export default PaginaBlog;