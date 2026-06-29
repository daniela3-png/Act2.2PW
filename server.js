const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware para leer datos del formulario y servir archivos estáticos
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const DATA_FILE = path.join(__dirname, 'datos.json');

// --- CAPA DE NEGOCIO Y DATOS ---

// Ruta POST para recibir el formulario (Controlador)
app.post('/api/tickets', (req, res) => {
    const { nombre, correo, mensaje } = req.body;

    // Regla de Negocio: Validación mínima
    if (!nombre || !correo || !mensaje) {
        return res.status(400).send('<h1>Error:</h1><p>Todos los campos son obligatorios.</p><a href="/">Volver</a>');
    }

    // Normalización de datos
    const nuevoTicket = {
        id: Date.now(),
        nombre: nombre.trim(),
        correo: correo.toLowerCase().trim(),
        mensaje: mensaje.trim(),
        fecha: new Date().toISOString()
    };

    // Capa de Datos: Guardar en el archivo JSON
    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        let tickets = [];
        if (!err && data) {
            tickets = JSON.parse(data);
        }

        tickets.push(nuevoTicket);

        fs.writeFile(DATA_FILE, JSON.stringify(tickets, null, 2), (writeErr) => {
            if (writeErr) {
                return res.status(500).send('<h1>Error interno</h1><p>No se pudo guardar el ticket.</p>');
            }
            
            // Respuesta de éxito al usuario (Presentación dinámica)
            res.send(`
                <h1>¡Ticket Registrado con Éxito!</h1>
                <p>Gracias ${nuevoTicket.nombre}, hemos recibido tu solicitud.</p>
                <a href="/">Enviar otro ticket</a> | <a href="/api/tickets">Ver todos los registros (BD)</a>
            `);
        });
    });
});

// Ruta GET para listar (Simula el SELECT de la BD)
app.get('/api/tickets', (req, res) => {
    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error al leer los datos.');
        res.setHeader('Content-Type', 'application/json');
        res.send(data);
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});