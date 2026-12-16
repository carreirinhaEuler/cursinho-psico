// server/controllers/noticiaPost.controller.js
import noticiaPost from '../models/noticiaPost.models.js';

export const createnoticiaPost = async (req, res) => {
  try {
    const ano = Number(req.body.ano) || new Date().getFullYear();
    const texto = req.body.texto || req.body.conteudo || '';

    if (!req.body.titulo || !texto) {
      return res.status(400).json({ message: 'Título e texto são obrigatórios.' });
    }

    const postNovo = new noticiaPost({
      titulo: req.body.titulo,
      texto,
      autor: req.body.autor || '',
      data: req.body.data || new Date(),
      imagem: req.body.imagem || '',
      ano,
    });

    await postNovo.save();
    return res.status(201).json(postNovo);
  } catch (error) {
    console.error('Error creating post:', error);
    return res.status(500).json({ error: error.message || 'Failed to create post' });
  }
};

export async function listnoticiaPosts(req, res) {
  try {
    const { ano } = req.query;
    const filtro = {};
    if (ano) filtro.ano = Number(ano);

    const posts = await noticiaPost.find(filtro).sort({ data: -1 });
    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function listnoticiaPostById(req, res) {
  try {
    const post = await noticiaPost.findById(req.params.idnoticiaPost);
    if (!post) return res.status(404).json({ message: 'Postagem não encontrada' });
    return res.status(200).json(post);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function updatenoticiaPost(req, res) {
  try {
    const dados = { ...req.body };
    if (dados.conteudo && !dados.texto) dados.texto = dados.conteudo;
    if (dados.ano !== undefined) dados.ano = Number(dados.ano);

    const atualizado = await noticiaPost.findByIdAndUpdate(
      req.params.idnoticiaPost,
      dados,
      { new: true }
    );

    if (!atualizado) {
      return res.status(404).json({ message: 'Postagem não encontrada' });
    }

    return res.status(200).json({
      message: 'Postagem de noticia modificada com sucesso',
      post: atualizado,
    });
  } catch (error) {
    console.error('Erro ao atualizar notícia:', error);
    return res.status(500).json({ message: error.message });
  }
}

export async function deletenoticiaPost(req, res) {
  try {
    await noticiaPost.findByIdAndDelete(req.params.idnoticiaPost);
    return res.status(200).json({ message: 'Postagem de noticia deletada com sucesso' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}