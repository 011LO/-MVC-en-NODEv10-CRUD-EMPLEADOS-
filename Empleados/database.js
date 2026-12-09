const mongoose = require('mongoose');

const URI = 'mongodb://127.0.0.1:27017/empleados';

mongoose.connect(URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,
    //...
    serverSelectionTimeoutMS: 5000,

})
    .then(() => console.log('¡Conectado a Mongo 8 con éxito!'))
    .catch(err => console.error('Error de conexión:', err));