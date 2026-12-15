// server/models/MatriculaConfig.js
import mongoose from 'mongoose';

const MatriculaConfigSchema = new mongoose.Schema({
  ano: { type: Number, required: true, unique: true },
  inscricoesAbertas: { type: Boolean, default: true },
  dataAbertura: { type: Date, default: Date.now },
  dataEncerramento: { type: Date, required: true },
  modoPosEncerramento: {
    type: String,
    enum: ['pontuacao', 'lista_espera'],
    default: 'lista_espera',
  },
}, { timestamps: true });

export default mongoose.model('MatriculaConfig', MatriculaConfigSchema);