const express = require('express');
const morgan = require('morgan');
const cors = require('cors'); 
const app = express();

const { mongoose } = require('./database');

app.set('port', process.env.PORT || 3000);

app.use(morgan('dev'));
app.use(express.json());
app.use(cors());

app.use('/api/empleados', require('./Routers/empleados.js'));
app.use(express.static('Frontend'));

app.listen(app.get('port'), () => {

    console.log('Servidor activo en el puerto', app.get('port'));

});