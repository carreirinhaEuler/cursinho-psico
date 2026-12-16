// server/models/noticiaPost.models.js
import mongoose from 'mongoose';

const noticiaPostSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true },
    texto: { type: String, required: true },
    autor: { type: String, default: '' },
    data: { type: Date, default: Date.now },
    imagem: { type: String, default: '' },
    ano: {
      type: Number,
      index: true,
      default: () => new Date().getFullYear(),
    },
  },
  { versionKey: false, timestamps: true }
);

const noticiaPost =
  mongoose.models.noticiaPost || mongoose.model('noticiaPost', noticiaPostSchema);

export default noticiaPost;