//Variables indispensables para el funcionamiento de la app.
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// WebSocket: enviar alertas simuladas, aunque la misma API ya te da esta info
wss.on('connection', (ws) => {
    console.log("🌐 Cliente WebSocket conectado");

    const sendAlert = () => {
        const alertas = [
            "⚠️ Lluvia fuerte en tu zona.",
            "☀️ Temperaturas elevadas detectadas.",
            "🌪️ Posible tormenta cercana.",
            "❄️ Bajada brusca de temperatura.",
            "🌬️ Vientos intensos pronosticados."
        ];
        const alerta = alertas[Math.floor(Math.random() * alertas.length)];
        ws.send(alerta);
    };

    const interval = setInterval(sendAlert, 5000); // cada 15 segundos

    ws.on('close', () => {
        console.log("🔌 Cliente WebSocket desconectado");
        clearInterval(interval);
    }); //indicación de ws desconectado
});

const PORT = process.env.PORT || 3000; // este puerto es el que me funciona mejor
server.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
