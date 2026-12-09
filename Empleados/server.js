const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('¡Servidor de Empleados encendido y volando!');
});

app.listen(port, () => {
    console.log(`Servidor corriendo con éxito en http://localhost:${port}`);
});
