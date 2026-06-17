const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

let datosFabrica = {
    modoFabrica: "PRODUCCION",
    alarma: false,
    puerta: { estado: "CERRADA", ultimoAcceso: "10:30 AM" },
    prensa: { estado: "TRABAJANDO", ciclos: 142 },
    generador: { estado: "NORMAL", nivelEnergia: 100, consumo: 450 } // Consumo añadido
};

app.get('/api/estado', (req, res) => {
    res.json(datosFabrica);
});

// Panel Web Actualizado
app.get('/', (req, res) => {
    res.send(`
        <html>
            <head>
                <title>Panel de Control - Gemelo Digital</title>
                <style>
                    body { font-family: Arial, sans-serif; background-color: #1e1e1e; color: white; text-align: center; padding: 50px; }
                    button { padding: 15px 25px; margin: 10px; font-size: 16px; cursor: pointer; border: none; border-radius: 5px; font-weight: bold; transition: 0.3s; }
                    button:hover { opacity: 0.8; }
                    .btn-red { background-color: #ff4c4c; color: white; }
                    .btn-green { background-color: #4CAF50; color: white; }
                    .btn-blue { background-color: #2196F3; color: white; }
                    .btn-orange { background-color: #ff9800; color: white; }
                    .btn-yellow { background-color: #f1c40f; color: black; }
                    .panel { background: #333; padding: 20px; border-radius: 10px; display: inline-block; box-shadow: 0 4px 8px rgba(0,0,0,0.5); }
                </style>
            </head>
            <body>
                <div class="panel">
                    <h1>🎛️ Centro de Mando Industrial</h1>
                    
                    <hr style="border-color: #555; margin: 20px 0;">
                    <h3>🚨 Alarma General</h3>
                    <button class="btn-red" onclick="fetch('/api/control/alarma/on')">Activar Alarma</button>
                    <button class="btn-green" onclick="fetch('/api/control/alarma/off')">Apagar Alarma</button>
                    
                    <hr style="border-color: #555; margin: 20px 0;">
                    <h3>⚙️ Máquina 1: Prensa</h3>
                    <button class="btn-orange" onclick="fetch('/api/control/prensa/error')">Forzar Error</button>
                    <button class="btn-blue" onclick="fetch('/api/control/prensa/trabajando')">Reparar y Arrancar</button>

                    <hr style="border-color: #555; margin: 20px 0;">
                    <h3>⚡ Máquina 2: Generador Eléctrico</h3>
                    <button class="btn-green" onclick="fetch('/api/control/generador/normal')">Nivel: 100% (NORMAL)</button>
                    <button class="btn-yellow" onclick="fetch('/api/control/generador/bajo')">Nivel: 40% (BAJO_CONSUMO)</button>
                    <button class="btn-red" onclick="fetch('/api/control/generador/critico')">Nivel: 15% (CRITICO)</button>
                </div>

                <script>
                    document.querySelectorAll('button').forEach(btn => {
                        btn.addEventListener('click', () => {
                            let originalText = btn.innerText;
                            btn.innerText = "¡Enviado!";
                            setTimeout(() => btn.innerText = originalText, 1000);
                        });
                    });
                </script>
            </body>
        </html>
    `);
});

// Rutas de Control Originales
app.get('/api/control/alarma/:estado', (req, res) => {
    datosFabrica.alarma = req.params.estado === 'on';
    res.send("Alarma actualizada");
});

app.get('/api/control/prensa/:estado', (req, res) => {
    datosFabrica.prensa.estado = req.params.estado.toUpperCase();
    res.send("Prensa actualizada");
});

// NUEVAS: Rutas de control del Generador
app.get('/api/control/generador/:modo', (req, res) => {
    if (req.params.modo === 'normal') {
        datosFabrica.generador = { estado: "NORMAL", nivelEnergia: 100, consumo: 450 };
    } else if (req.params.modo === 'bajo') {
        datosFabrica.generador = { estado: "BAJO_CONSUMO", nivelEnergia: 40, consumo: 210 };
    } else if (req.params.modo === 'critico') {
        datosFabrica.generador = { estado: "CRITICO", nivelEnergia: 15, consumo: 85 };
    }
    res.send("Generador actualizado");
});

app.listen(port, () => {
    console.log(`Servidor web corriendo en puerto ${port}`);
});