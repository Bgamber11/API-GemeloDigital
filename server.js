const express = require('express');
const app = express();
// Render usa puertos dinámicos, esto asegura que no falle
const port = process.env.PORT || 3000;

// Cambiamos 'const' por 'let' para que la memoria se pueda modificar en tiempo real
let datosFabrica = {
    modoFabrica: "PRODUCCION",
    alarma: false,
    puerta: { estado: "CERRADA", ultimoAcceso: "10:30 AM" },
    prensa: { estado: "TRABAJANDO", ciclos: 142 },
    generador: { estado: "NORMAL", nivelEnergia: 85 }
};

// 1. La ruta original que lee Unity cada 5 segundos
app.get('/api/estado', (req, res) => {
    res.json(datosFabrica);
});

// 2. ¡NUEVO! La Interfaz Gráfica (Panel de Control)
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
                    .panel { background: #333; padding: 20px; border-radius: 10px; display: inline-block; box-shadow: 0 4px 8px rgba(0,0,0,0.5); }
                </style>
            </head>
            <body>
                <div class="panel">
                    <h1>🎛️ Centro de Mando Industrial</h1>
                    <p>Envía comandos a Unity en tiempo real</p>
                    
                    <hr style="border-color: #555; margin: 20px 0;">
                    
                    <h3>🚨 Alarma General (Afecta Puerta y Generador)</h3>
                    <button class="btn-red" onclick="fetch('/api/control/alarma/on')">Activar Alarma</button>
                    <button class="btn-green" onclick="fetch('/api/control/alarma/off')">Apagar Alarma</button>
                    
                    <hr style="border-color: #555; margin: 20px 0;">

                    <h3>⚙️ Máquina 1: Prensa</h3>
                    <button class="btn-orange" onclick="fetch('/api/control/prensa/error')">Forzar Error</button>
                    <button class="btn-blue" onclick="fetch('/api/control/prensa/trabajando')">Reparar y Arrancar</button>
                </div>

                <script>
                    // Pequeño aviso visual para confirmar que el clic funcionó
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

// 3. ¡NUEVO! Rutas de Acción (Las que ejecutan los botones en secreto)
app.get('/api/control/alarma/:estado', (req, res) => {
    datosFabrica.alarma = req.params.estado === 'on';
    res.send("Alarma actualizada");
});

app.get('/api/control/prensa/:estado', (req, res) => {
    datosFabrica.prensa.estado = req.params.estado.toUpperCase();
    res.send("Prensa actualizada");
});

app.listen(port, () => {
    console.log(\`Servidor web y API corriendo en el puerto \${port}\`);
});