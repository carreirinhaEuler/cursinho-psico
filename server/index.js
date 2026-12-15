// server/index.js
import dotenv from 'dotenv';
dotenv.config(); // ⚠️ precisa vir ANTES de qualquer import que leia process.env no topo

import express from 'express';
import cors from 'cors';

import pdfRoutes from './routes/pdf.routes.js';
import userRoutes from './routes/user.js';
import blogRoutes from './routes/blog.routes.js';
import noticiaRoutes from './routes/noticia.routes.js';
import materiaRoutes from './routes/materia.routes.js';
import calendarioRoutes from './routes/calendario.routes.js';

import db from './config/dbConnect.js';

// ═══════════════════════════════════════════════════
// VALIDAÇÃO DE ENV (falha rápido se faltar)
// ═══════════════════════════════════════════════════
const obrigatorias = ['DB_CONNECTION_STRING', 'SECRET'];
const faltando = obrigatorias.filter((k) => !process.env[k]);
if (faltando.length) {
  console.error(`❌ Variáveis de ambiente faltando: ${faltando.join(', ')}`);
  process.exit(1);
}
if (process.env.SECRET.length < 16) {
  console.warn('⚠️  SECRET muito curta! Use pelo menos 32 caracteres em produção.');
}

// ═══════════════════════════════════════════════════
// BANCO DE DADOS
// ═══════════════════════════════════════════════════
async function conectaDB() {
  try {
    const conexao = await db();
    conexao.on('error', (erro) => console.error('Erro de conexão:', erro));
    conexao.once('open', () => console.log('✅ Conectado ao MongoDB'));
  } catch (erro) {
    console.error('❌ Falha ao conectar no MongoDB:', erro.message);
    process.exit(1);
  }
}
conectaDB();

// ═══════════════════════════════════════════════════
// APP
// ═══════════════════════════════════════════════════
const app = express();
const PORT = process.env.PORT || 3003;

// Suporta múltiplas origens separadas por vírgula no CORS_ORIGIN
const ORIGINS = (process.env.CORS_ORIGIN || 'http://localhost:3000,http://localhost:3001')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

// middlewares — ORDEM IMPORTA
app.use(cors({
  origin: (origin, callback) => {
    // Permite requisições sem origin (ex.: curl, Postman, health check)
    if (!origin) return callback(null, true);
    if (ORIGINS.includes(origin)) return callback(null, true);
    return callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static('public'));

// ═══════════════════════════════════════════════════
// HEALTH CHECK (útil para debug)
// ═══════════════════════════════════════════════════
app.get('/health', (_req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

// ═══════════════════════════════════════════════════
// ROTAS
// ═══════════════════════════════════════════════════
app.use('/pdf', pdfRoutes);
app.use('/user', userRoutes);
app.use('/blog', blogRoutes);
app.use('/noticia', noticiaRoutes);
app.use('/materias', materiaRoutes);
app.use('/calendario', calendarioRoutes);

// ═══════════════════════════════════════════════════
// 404 + error handler global
// ═══════════════════════════════════════════════════
app.use((req, res) => {
  res.status(404).json({ message: `Rota não encontrada: ${req.method} ${req.originalUrl}` });
});

app.use((err, _req, res, _next) => {
  console.error('Erro não tratado:', err);
  res.status(err.status || 500).json({ message: err.message || 'Erro interno' });
});

// ═══════════════════════════════════════════════════
// LISTEN — ajustado para produção (Render)
// ═══════════════════════════════════════════════════
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor ouvindo em http://0.0.0.0:${PORT}`);
});

// Adicione estas linhas para corrigir o 502 intermitente
server.keepAliveTimeout = 120000; // 120 segundos
server.headersTimeout = 120000;   // 120 segundos