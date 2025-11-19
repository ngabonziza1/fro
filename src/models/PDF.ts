import mongoose from 'mongoose';

const PDFSchema = new mongoose.Schema({
  title: String,
  level: String,
  type: { type: String, enum: ['curriculum', 'answers', 'summary'] },
  filePath: String,
}, { timestamps: true });

export default mongoose.model('PDF', PDFSchema);