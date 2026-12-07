// server/models/users.js
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true, trim: true },
    sobrenome: { type: String, default: '', trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    senha: { type: String, required: true },
    tipo: {
      type: String,
      enum: ['aluno', 'professor', 'administrador'],
      required: true,
    },

    // ---- Aluno ----
    nomeSocial: { type: String, default: '' },
    celular: { type: String, default: '' },
    respostasQuestionario: { type: Object, default: {} },
    pontuacao: { type: Number, default: 0 },
    detalhesPontuacao: { type: Array, default: [] },
    statusListaEspera: {
      type: String,
      enum: ['pendente', 'aprovado', 'matriculado', 'rejeitado'],
      default: 'pendente',
    },

    // ---- Professor ----
    materiaProf: { type: String, default: '' },
    statusProfessor: {
      type: String,
      enum: ['pendente', 'aprovado', 'rejeitado'],
      default: 'pendente',
    },
  },
  { timestamps: true }
);

// Evita "OverwriteModelError" em hot reload
const User = mongoose.models.User || mongoose.model('User', UserSchema);

export default User;