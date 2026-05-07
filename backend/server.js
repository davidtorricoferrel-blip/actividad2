const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/Imagenes1', express.static(path.join(__dirname, '..', 'Imagenes1')));
app.use('/Imagenes2', express.static(path.join(__dirname, '..', 'Imagenes2')));
app.use('/Imagenes3', express.static(path.join(__dirname, '..', 'Imagenes3')));
app.use('/Imagenes4', express.static(path.join(__dirname, '..', 'Imagenes4')));

app.use('/api/productos', require('./routes/productos'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));

const frontendPath = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(frontendPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log(`App: http://localhost:${PORT}`);
});
