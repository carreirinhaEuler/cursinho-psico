// server/models/GE.js
import mongoose from 'mongoose';

const GESchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  link: { type: String, required: true },
  materia: { type: String, default: 'Geral' },
  ano: { type: Number, required: true, index: true },
  criadoPor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

export default mongoose.model('GE', GESchema);