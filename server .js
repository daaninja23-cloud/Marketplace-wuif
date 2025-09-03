const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Esta línea permite que tu servidor lea y escriba JSON (necesario para la API)
app.use(express.json());

// Esta línea hace que tu servidor pueda mostrar los archivos de tu frontend (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// --- Simulación de una base de datos ---
// En un proyecto real, esto se conectaría a un servicio como MongoDB.
let products = [];

// --- APIs para tu Marketplace ---

// API para obtener todos los productos
app.get('/api/products', (req, res) => {
    res.json(products);
});

// API para recibir un nuevo producto
app.post('/api/products', (req, res) => {
    const newProduct = req.body;
    products.push(newProduct);
    res.status(201).json({ message: 'Producto publicado con éxito.', product: newProduct });
});

// Ruta para servir el archivo index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// Inicia el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});