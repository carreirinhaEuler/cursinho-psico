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
    // STATUS UNIFICADO
    // ═══════════════════════════════════════════════════
    status: {
      type: String,
      enum: ['pendente', 'aprovado', 'matriculado', 'rejeitado', 'inativo'],
      default: 'pendente',
    },

    // ---- Comum ----
    anoInteresse: { type: Number, default: () => new Date().getFullYear() },
    bio: { type: String, default: '' },
    fotoUrl: { type: String, default: '' },

    // ---- Aluno ----
    nomeSocial: { type: String, default: '' },
    celular: { type: String, default: '' },
    respostasQuestionario: { type: Object, default: {} },
    pontuacao: { type: Number, default: 0 },
    detalhesPontuacao: { type: Array, default: [] },

    // ---- Professor ----
    materiaProf: { type: String, default: '' }, // mantido por compatibilidade
    disciplinas: [
      {
        materia: { type: String, required: true },
        frentes: [{ type: String }],
      },
    ],
    gesIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'GE' }],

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

// ALIASES para retrocompatibilidade
UserSchema.virtual('statusListaEspera')
  .get(function () { return this.status; })
  .set(function (v) { this.status = v; });

UserSchema.virtual('statusProfessor')
  .get(function () { return this.status; })
  .set(function (v) { this.status = v; });

const User = mongoose.models.User || mongoose.model('User', UserSchema);

export default User;