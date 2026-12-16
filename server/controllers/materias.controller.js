// server/controllers/materias.controller.js
import Materia from '../models/materias.models.js';

const anoAtual = () => new Date().getFullYear();
const extrairAno = (req) => {
  const raw = req.query.ano ?? req.body?.ano;
  const n = Number(raw);
  return Number.isFinite(n) && n > 2000 ? n : anoAtual();
};

export async function createMateria(req, res) {
  try {
    const ano = extrairAno(req);

    const materiaNova = new Materia({
      nome: req.body.nome,
      frentes: req.body.frentes || [],
      imagem: req.body.imagem || 'default',
      ano,
    });

    await materiaNova.save();
    return res.status(201).json(materiaNova);
  } catch (err) {
    console.error('Error creating materia:', err);
    return res.status(500).json({ error: 'Failed to create materia' });
  }
}

export async function listMaterias(req, res) {
  try {
    const ano = extrairAno(req);
    const materias = await Materia.find({ ano }).sort({ nome: 1 });
    return res.status(200).json(materias);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

export async function listMateriasByName(req, res) {
  try {
    const ano = extrairAno(req);
    const materias = await Materia.find({ nome: req.params.materia, ano });
    return res.status(200).json(materias);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

export async function listFrentes(req, res) {
  try {
    const ano = extrairAno(req);
    const materias = await Materia.find({ ano });
    return res.status(200).json(materias.map((m) => m.frentes));
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

export async function listFrentesByMateria(req, res) {
  try {
    const ano = extrairAno(req);
    const materias = await Materia.find({ nome: req.params.materia, ano });
    return res.status(200).json(materias.map((m) => m.frentes));
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

export async function updateMateria(req, res) {
  try {
    const ano = extrairAno(req);
    const { nome, imagem, frentes } = req.body;

    const updateData = {};
    if (nome !== undefined) updateData.nome = nome;
    if (imagem !== undefined) updateData.imagem = imagem;
    if (frentes !== undefined) updateData.frentes = frentes;

    const updatedMateria = await Materia.findOneAndUpdate(
      { nome: req.params.materia, ano },
      updateData,
      { new: true }
    );

    if (!updatedMateria) {
      return res.status(404).json({ message: 'Matéria não encontrada para este ano' });
    }

    return res.status(200).json(updatedMateria);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

export async function createFrente(req, res) {
  try {
    const ano = extrairAno(req);
    const materia = await Materia.findOne({ nome: req.params.materia, ano });
    if (!materia) return res.status(404).json({ message: 'Matéria não encontrada' });

    materia.frentes.push({
      nomeFrente: req.body.nomeFrente,
      imgFrente: req.body.imgFrente || 'default',
    });

    await materia.save();
    return res.status(200).json(materia);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

export async function deleteMateria(req, res) {
  try {
    const ano = extrairAno(req);
    const deletedMateria = await Materia.findOneAndDelete({
      nome: req.params.materia,
      ano,
    });

    if (deletedMateria) {
      return res.status(200).json({ message: 'Materia deletada com sucesso' });
    }
    return res.status(404).json({ message: 'Materia não encontrada' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

export async function deleteFrente(req, res) {
  try {
    const ano = extrairAno(req);
    const materia = await Materia.findOne({ nome: req.params.materia, ano });

    if (materia) {
      const index = materia.frentes.findIndex(
        (frente) => frente.nomeFrente === req.params.frente
      );
      if (index !== -1) {
        materia.frentes.splice(index, 1);
        await materia.save();
        return res.status(200).json({ message: 'Frente deleted successfully' });
      }
      return res.status(404).json({ message: 'Frente not found' });
    }
    return res.status(404).json({ message: 'Materia not found' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}