const mongoose = require('mongoose');

const conectarDB = async () => {
  try {
    const MONGO_URI = 'mongodb://127.0.0.1:27017/inventario_powerfit'; 
    await mongoose.connect(MONGO_URI);
    console.log('Sincronizado con MongoDB con éxito');
  } catch (err) {
    console.error('Error al conectar MongoDB:', err);
    process.exit(1); // Corta la app si no se puede conectar
  }
};

module.exports = conectarDB;