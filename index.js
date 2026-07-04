const express = require('express');
const conectarDB = require('./config/db');
const productoRoutes = require('./routes/productoRoutes');

const app = express();


conectarDB();


app.use(express.json());


app.use('/api/productos', productoRoutes);


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor de la API corriendo en http://localhost:${PORT}`);
});