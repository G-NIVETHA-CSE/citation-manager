import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  citationId: String,
  title: String,
  status: { type: String, default: 'Active' },
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
