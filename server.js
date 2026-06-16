const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http, {
    cors: { origin: "*" }
});

app.use(express.static(__dirname));

io.on('connection', (socket) => {
    socket.on('chat message', (msg) => {
        io.emit('chat message', msg);
    });

    socket.on('chat image', (imgData) => {
        io.emit('chat image', imgData);
    });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log(`¡Servidor listo! Corriendo en: http://localhost:${PORT}`);
});