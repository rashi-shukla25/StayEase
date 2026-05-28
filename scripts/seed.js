require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { connectDB } = require('../utils/db');
const Home = require('../models/home');

async function seed() {
  try {
    await connectDB();
    const filePath = path.join(__dirname, '..', 'data', 'homes.json');
    const raw = fs.readFileSync(filePath, 'utf8');
    const homes = JSON.parse(raw);
    // Map to model objects - preserve legacy numeric id in legacyId
    // ensure each seeded home has a photourl; use local placeholders when missing
    const placeholderDir = '/images';
    const docs = homes.map((h, idx) => {
      // take the provided photourl verbatim; if it's empty we'll substitute
      // a placeholder during insertion but we don't try to validate it here.
      let url = h.photourl && h.photourl.length ? h.photourl : '';
      return {
        houseName: h.houseName,
        price: h.price,
        location: h.location,
        rating: h.rating,
        photourl: url || `${placeholderDir}/placeholder-${(idx % 10) + 1}.svg`,
        legacyId: h.id
      };
    });
    // Clear existing collection then insert
    await Home.deleteMany({});
    await Home.insertMany(docs);
    console.log('Seeded homes:', docs.length);
    process.exit(0);
  } catch (err) {
    console.error('Seed error', err);
    process.exit(1);
  }
}

seed();
