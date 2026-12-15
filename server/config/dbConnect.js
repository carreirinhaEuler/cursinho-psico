// server/config/dbConnect.js
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import mongoose from 'mongoose';

// Carrega o .env com caminho absoluto (funciona de qualquer diretório)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const raizServer = path.resolve(__dirname, '..');
dotenv.config({ path: path.join(raizServer, '.env') });

export default async function db() {
  const uri = process.env.DB_CONNECTION_STRING || process.env.MONGO_URI;

  if (!uri) {
    throw new Error(
      'String de conexão não definida. Confira se server/.env existe e tem DB_CONNECTION_STRING=...'
    );
  }

  await mongoose.connect(uri);
  return mongoose.connection;   // ← retorna a CONEXÃO (tem .on, .once, etc.)
}