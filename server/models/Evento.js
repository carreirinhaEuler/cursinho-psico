// server/models/Evento.js
import mongoose from 'mongoose';

const EventoSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true },
    tipo: {
      type: String,
      required: true,
      enum: [
        'Saída de Campus',
        'Férias',
        'Formação de Docentes',
        'Semana Zero',
        'Quinzena Básica',
        'Reunião de Gestão',
        'Crise Convida',
        'Simulado',
        'Fórum',
        'Sarau',
        'Outro',
      ],
    },
    dataInicio: { type: Date, required: true },
    dataFim: { type: Date }, // opcional, para eventos de vários dias
    descricao: { type: String, default: '' },
    criadoPor: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
  },
  { timestamps: true }
);

export default mongoose.model('Evento', EventoSchema);