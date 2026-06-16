const express = require('express');
const app = express();
// Usamos el puerto que asigne Render, o el 3000 si estamos en local
const port = process.env.PORT || 3000;

// Ruta principal que devolverá los datos del Digital Twin
app.get('/api/estado', (req, res) => {
    res.json({
        "modoFabrica": "AUTOMATICO",
        "alarma": false,
        "puerta": {
            "estado": "CERRADA",
            "ultimoAcceso": "RFID"
        },
        "prensa": {
            "estado": "TRABAJANDO",
            "ciclos": 24
        },
        "generador": {
            "estado": "NORMAL",
            "consumo": 35,
            "nivelEnergia": 72
        }
    });
});

app.listen(port, () => {
    console.log(`Servidor de la fábrica corriendo en http://localhost:${port}`);
});