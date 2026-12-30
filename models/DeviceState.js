import mongoose from 'mongoose';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const deviceStateSchema = new mongoose.Schema({
  led: { type: String, enum: ['on', 'off'], default: 'off' },
  camera: { type: Boolean, default: true },
  updatedAt: { type: Date, default: Date.now },
});

