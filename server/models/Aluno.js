// server/models/Aluno.js
import mongoose from 'mongoose';

const AlunoSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    telefone: { type: String },
    anoInteresse: { type: Number, required: true, index: true },
    sala: { type: String, default: '' }, // 🔹 Sala designada pelo ADM
    status: {
      type: String,
      enum: ['inscrito', 'em_espera', 'chamado', 'matriculado', 'inativo'],
      default: 'inscrito',
    },
    pontuacao: { type: Number, default: 0 },
    ordemEnvio: { type: Number, default: 0 },
    comprovanteUrl: { type: String, default: '' },
    respostas: [{ pergunta: String, resposta: String }],
    dataInscricao: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.Aluno || mongoose.model('Aluno', AlunoSchema);