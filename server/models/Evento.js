// server/models/Evento.js
import mongoose from 'mongoose';

const EventoSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  tipo: { type: String, required: true },
  dataInicio: { type: Date, required: true },
  dataFim: { type: Date, default: null },
  descricao: { type: String, default: '' },
  ano: { type: Number, required: true, index: true }, // 🔹 Novo campo
}, { timestamps: true });

export default mongoose.model('Evento', EventoSchema);