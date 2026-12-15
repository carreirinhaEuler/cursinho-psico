// server/scripts/seedCalendario.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Evento from '../models/Evento.js';

dotenv.config();

const EVENTOS_PADRAO = [
  { tipo: 'Semana Zero', dataInicio: '2026-01-05', dataFim: '2026-01-09' },
  // ... cole aqui todos os 31 eventos (convertendo inicio/fim para dataInicio/dataFim)
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Evento.deleteMany({});
  await Evento.insertMany(
    EVENTOS_PADRAO.map((ev) => ({
      titulo: ev.tipo,
      tipo: ev.tipo,
      dataInicio: new Date(ev.dataInicio),
      dataFim: ev.dataFim ? new Date(ev.dataFim) : null,
      descricao: 'Evento padrão do calendário',
    }))
  );
  console.log('Seed do calendário concluído!');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});