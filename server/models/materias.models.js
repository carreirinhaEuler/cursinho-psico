// server/models/materias.models.js
import mongoose from "mongoose";

const materiaSchema = new mongoose.Schema({
    id: {
        type: mongoose.Schema.Types.ObjectId
    },
    nome: {
        type: String,
        required: true
    },
    imagem: {
        type: String,
        default: 'default'
    },
    ano: {
        type: Number,
        required: true,
        index: true,
        default: () => new Date().getFullYear()
    },
    frentes: {
        type: [{
            nomeFrente: String,
            imgFrente: String
        }]
    },
}, { versionKey: false });

// Índice composto para garantir que não existam duas matérias com o mesmo nome no mesmo ano
materiaSchema.index({ nome: 1, ano: 1 }, { unique: true });

const materia = mongoose.model('materia', materiaSchema);

export default materia;