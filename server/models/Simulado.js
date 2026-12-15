// server/models/Simulado.js
import mongoose from 'mongoose';

const SimuladoSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  materia: { type: String, required: true },
  ano: { type: Number, required: true, index: true },
  gabaritoOficial: { type: String, default: '' }, // ex: "ABCDEABCDE..."
  notaMaxima: { type: Number, default: 100 },
  data: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model('Simulado', SimuladoSchema);