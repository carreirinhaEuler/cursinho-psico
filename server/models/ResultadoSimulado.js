// server/models/ResultadoSimulado.js
import mongoose from 'mongoose';

const ResultadoSimuladoSchema = new mongoose.Schema({
  alunoEmail: { type: String, required: true, index: true },
  simuladoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Simulado', required: true },
  ano: { type: Number, required: true },
  materia: { type: String, required: true },
  imagemUrl: { type: String, default: '' },
  nota: { type: Number, default: 0 },
  respostasMarcadas: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model('ResultadoSimulado', ResultadoSimuladoSchema);