//Modulos

const express = require('express');
const router = express.Router();
const empleadoCtrl = require('../Controllers/empleados.controller.js');

router.get('/', empleadoCtrl.getEmpleados); //(obtener empleados)
router.post('/', empleadoCtrl.createEmpleado); // guardar
router.get('/:id', empleadoCtrl.getUnicoEmpleado); // único empleado
router.put('/:id', empleadoCtrl.editarEmpleado); // Actualizar datos (uno a la vez)
router.delete('/:id', empleadoCtrl.eliminarEmpleado);

module.exports = router;