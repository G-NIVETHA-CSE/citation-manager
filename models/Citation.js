import mongoose from 'mongoose';

const CitationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  source: { type: String, required: true },
  year: { type: Number, required: true },
}, { timestamps: true });

export default mongoose.models.Citation || mongoose.model('Citation', CitationSchema);
