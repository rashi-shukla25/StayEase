const mongoose = require('mongoose');

const homeSchema = new mongoose.Schema({
  houseName: { type: String, required: true },
  price: { type: String },
  location: { type: String },
  rating: { type: String },
  photourl: { type: String },
  isFavorite: { type: Boolean, default: false },
  legacyId: { type: Number }
}, { timestamps: true });

module.exports = mongoose.models.Home || mongoose.model('Home', homeSchema);
           