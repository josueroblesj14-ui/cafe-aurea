const express = require('express');
const path = require('path');

const app = express();
const PUERTO = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const productos = [
  {
    id: 1,
    nombre: 'Cappuccino Italiano',
    descripcion: 'Balance perfecto entre espresso, leche cremada y espuma abundante.',
    precio: 3.50,
    categoria: 'Bebidas Calientes'
  },
  {
    id: 2,
    nombre: 'Mochaccino Supremo',
    descripcion: 'Espresso con chocolate artesanal y leche al vapor.',
    precio: 4.25,
    categoria: 'Bebidas Calientes'
  },
  {
    id: 3,
    nombre: 'Cold Brew',
    descripcion: 'Infusión en frío durante 18 horas para menor acidez.',
    precio: 4.00,
    categoria: 'Bebidas Frías'
  },
  {
    id: 4,
    nombre: 'Croissant de Mantequilla',
    descripcion: 'Hojaldre crujiente horneado diariamente.',
    precio: 2.75,
    categoria: 'Panadería'
  }
];

const mensajes = [];

app.get('/api/menu', (req, res) => {
  res.json(productos);
});

app.post('/api/contacto', (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !correo || !correo.includes('@') || !mensaje) {
    return res.status(400).json({
      error: 'Por favor completa todos los campos y asegúrate de que el correo incluya "@".'
    });
  }

  const nuevoMensaje = {
    nombre: nombre.trim(),
    correo: correo.trim(),
    mensaje: mensaje.trim(),
    fecha: new Date().toISOString()
  };

  mensajes.push(nuevoMensaje);
  console.log('Nuevo mensaje en /api/contacto:', nuevoMensaje);

  res.status(201).json({
    texto: `¡Gracias, ${nuevoMensaje.nombre}! Hemos recibido tu mensaje correctamente.`
  });
});

app.get('/api/mensajes', (req, res) => {
  res.json(mensajes);
});

app.listen(PUERTO, () => {
  console.log(`Servidor listo en http://localhost:${PUERTO}`);
});
