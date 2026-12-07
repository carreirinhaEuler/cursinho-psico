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

    // ═══════════════════════════════════════════════════
    // STATUS UNIFICADO (substitui statusListaEspera e statusProfessor)
    // ═══════════════════════════════════════════════════
    status: {
      type: String,
      enum: ['pendente', 'aprovado', 'matriculado', 'rejeitado', 'inativo'],
      default: 'pendente',
    },

    // ---- Aluno ----
    nomeSocial: { type: String, default: '' },
    celular: { type: String, default: '' },
    respostasQuestionario: { type: Object, default: {} },
    pontuacao: { type: Number, default: 0 },
    detalhesPontuacao: { type: Array, default: [] },

    // ---- Professor ----
    materiaProf: { type: String, default: '' },

    // ---- Recuperação de senha ----
    resetToken: { type: String, default: null, select: false },
    resetTokenExpira: { type: Date, default: null, select: false },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ─────────────────────────────────────────────────────────────
// ALIASES para retrocompatibilidade (frontend que usa statusListaEspera)
// ─────────────────────────────────────────────────────────────
UserSchema.virtual('statusListaEspera')
  .get(function () { return this.status; })
  .set(function (v) { this.status = v; });

UserSchema.virtual('statusProfessor')
  .get(function () { return this.status; })
  .set(function (v) { this.status = v; });

// Evita OverwriteModelError em hot reload
const User = mongoose.models.User || mongoose.model('User', UserSchema);

export default User;