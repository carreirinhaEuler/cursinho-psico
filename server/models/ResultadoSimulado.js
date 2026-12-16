// server/models/ResultadoSimulado.js
import mongoose from 'mongoose';

const ResultadoSimuladoSchema = new mongoose.Schema(
  {
    alunoEmail: { type: String, required: true, index: true },
    sala: { type: String, default: '' },
    simuladoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Simulado',
      required: true,
    },
    ano: { type: Number, required: true },
    materia: { type: String, required: true },
    imagemUrl: { type: String, default: '' },
    nota: { type: Number, default: 0 },
    notaMaxima: { type: Number, default: 100 },
    respostasMarcadas: { type: String, default: '' },
    porMateria: { type: Object, default: {} },
  },
  { timestamps: true }
);

export default mongoose.models.ResultadoSimulado ||
  mongoose.model('ResultadoSimulado', ResultadoSimuladoSchema);