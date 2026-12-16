// src/components/EditorTexto/RichText/index.js
import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { theme } from '../../../styles/theme';

const Wrapper = styled.div`
  width: 100%;
  border: 2px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  overflow: hidden;
  background: ${theme.colors.surface};
  box-sizing: border-box;
`;

const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  background: ${theme.colors.primary};
  padding: 0.5rem;
`;

const ToolButton = styled.button`
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 4px;
  padding: 0.3rem 0.55rem;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
`;

const EditorArea = styled.div`
  min-height: 240px;
  max-height: 500px;
  overflow-y: auto;
  padding: 1rem;
  outline: none;
  font-family: ${theme.fonts.body};
  font-size: 1rem;
  line-height: 1.6;
  color: ${theme.colors.text};
  word-break: break-word;
  overflow-wrap: break-word;

  &:empty:before {
    content: attr(data-placeholder);
    color: #999;
  }

  /* 🔹 Corrige listas dentro do contentEditable (o GlobalStyle global zera list-style) */
  ul,
  ol {
    margin: 0.5rem 0;
    padding-left: 1.6rem;
  }

  ul {
    list-style: disc !important;
  }

  ol {
    list-style: decimal !important;
  }

  ul li,
  ol li {
    list-style: inherit !important;
    display: list-item !important;
    margin: 0.25rem 0;
  }

  h1, h2, h3 {
    margin: 0.5rem 0;
    font-family: ${theme.fonts.title};
    color: ${theme.colors.primary};
  }

  p {
    margin: 0.4rem 0;
  }

  a {
    color: ${theme.colors.primary};
    text-decoration: underline;
  }
`;

export default function RichText({ value, initialContent, onChange, onChangeHTML }) {
  const editorRef = useRef(null);

  useEffect(() => {
    if (editorRef.current) {
      const content = value ?? initialContent ?? '';
      if (editorRef.current.innerHTML !== content) {
        editorRef.current.innerHTML = content;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialContent]);

  const emitChange = () => {
    const html = editorRef.current?.innerHTML || '';
    onChange?.(html);
    onChangeHTML?.(html);
  };

  const exec = (command, arg = null) => {
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    emitChange();
  };

  return (
    <Wrapper>
      <Toolbar>
        <ToolButton type="button" onClick={() => exec('bold')} title="Negrito">
          B
        </ToolButton>
        <ToolButton type="button" onClick={() => exec('italic')} title="Itálico">
          I
        </ToolButton>
        <ToolButton type="button" onClick={() => exec('underline')} title="Sublinhado">
          U
        </ToolButton>
        <ToolButton type="button" onClick={() => exec('formatBlock', 'H3')} title="Título">
          H
        </ToolButton>
        <ToolButton
          type="button"
          onClick={() => exec('insertUnorderedList')}
          title="Lista com marcadores"
        >
          • Lista
        </ToolButton>
        <ToolButton
          type="button"
          onClick={() => exec('insertOrderedList')}
          title="Lista numerada"
        >
          1. Lista
        </ToolButton>
        <ToolButton
          type="button"
          onClick={() => {
            const url = window.prompt('URL do link:');
            if (url) exec('createLink', url);
          }}
          title="Link"
        >
          Link
        </ToolButton>
        <ToolButton type="button" onClick={() => exec('removeFormat')} title="Limpar formatação">
          Limpar
        </ToolButton>
      </Toolbar>

      <EditorArea
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        data-placeholder="Estou pensando em..."
        onInput={emitChange}
        onBlur={emitChange}
      />
    </Wrapper>
  );
}