// server/models/Simulado.js
import mongoose from 'mongoose';

const DiscriminacaoSchema = new mongoose.Schema(
  {
    materia: { type: String, required: true },
    inicio: { type: Number, required: true },
    fim: { type: Number, required: true },
  },
  { _id: false }
);

const SimuladoSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true },
    materia: { type: String, default: 'Geral' },
    ano: { type: Number, required: true, index: true },
    numeroQuestoes: { type: Number, default: 70 },
    gabaritoOficial: { type: [String], default: [] }, // ex: ['A','B','C',...]
    discriminacao: { type: [DiscriminacaoSchema], default: [] },
    arquivoProvaUrl: { type: String, default: '' },
    arquivoGabaritoUrl: { type: String, default: '' },
    notaMaxima: { type: Number, default: 100 },
    data: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.Simulado || mongoose.model('Simulado', SimuladoSchema);