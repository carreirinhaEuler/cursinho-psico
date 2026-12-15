// server/controllers/materias.controller.js
import Materia from "../models/materias.models.js";

const anoAtual = () => new Date().getFullYear();
const extrairAno = (req) => Number(req.query.ano || req.body?.ano || anoAtual());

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
        res.status(201).send(materiaNova);
    } catch (err) {
        console.error('Error creating materia:', err);
        res.status(500).send({ error: 'Failed to create materia' });
    }
}

export async function listMaterias(req, res) {
    try {
        const ano = extrairAno(req);
        const materias = await Materia.find({ ano });
        res.status(200).send(materias);
    } catch (err) {
        res.status(500).send(err.message);
    }
}

export async function listMateriasByName(req, res) {
    try {
        const ano = extrairAno(req);
        const materias = await Materia.find({ nome: req.params.materia, ano });
        res.status(200).send(materias);
    } catch (err) {
        res.status(500).send(err.message);
    }
}

export async function listFrentes(req, res) {
    try {
        const ano = extrairAno(req);
        const materias = await Materia.find({ ano });
        res.status(200).send(materias.map(materia => materia.frentes));
    } catch (err) {
        res.status(500).send(err.message);
    }
}

export async function listFrentesByMateria(req, res) {
    try {
        const ano = extrairAno(req);
        const materias = await Materia.find({ nome: req.params.materia, ano });
        res.status(200).send(materias.map(materia => materia.frentes));
    } catch (err) {
        res.status(500).send(err.message);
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
            return res.status(404).send({ message: 'Matéria não encontrada para este ano' });
        }

        res.status(200).send(updatedMateria);
    } catch (err) {
        res.status(500).send(err.message);
    }
}

export async function createFrente(req, res) {
    try {
        const ano = extrairAno(req);
        const materia = await Materia.findOne({ nome: req.params.materia, ano });
        if (!materia) return res.status(404).send({ message: 'Matéria não encontrada' });

        materia.frentes.push({
            nomeFrente: req.body.nomeFrente,
            imgFrente: req.body.imgFrente || 'default',
        });
        await materia.save();
        res.status(200).send(materia);
    } catch (err) {
        res.status(500).send(err.message);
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
            res.status(200).send({ message: 'Materia deletada com sucesso' });
        } else {
            res.status(404).send({ message: 'Materia não encontrada' });
        }
    } catch (err) {
        res.status(500).send(err.message);
    }
}

export async function deleteFrente(req, res) {
    try {
        const ano = extrairAno(req);
        const materia = await Materia.findOne({ nome: req.params.materia, ano });

        if (materia) {
            const index = materia.frentes.findIndex(frente => frente.nomeFrente === req.params.frente);
            if (index !== -1) {
                materia.frentes.splice(index, 1);
                await materia.save();
                res.status(200).send({ message: 'Frente deleted successfully' });
            } else {
                res.status(404).send({ message: 'Frente not found' });
            }
        } else {
            res.status(404).send({ message: 'Materia not found' });
        }
    } catch (err) {
        res.status(500).send(err.message);
    }
}