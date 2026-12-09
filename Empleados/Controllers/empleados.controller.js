const Empleado = require('../Models/empleados.js');

const empleadoCtrl = {};

// Tener Empleados
empleadoCtrl.getEmpleados = async (req, res) => {
    try {
        const empleados = await Empleado.find();
        res.json(empleados);
    } catch (error) {
        res.status(500).json({
            status: 'Error',
            message: 'No se pudieron obtener los empleados',
            error: error.message
        });
    }
}

// Crear empleado
empleadoCtrl.createEmpleado = async (req, res) => {

    try {
        const emp = new Empleado(req.body);
        await emp.save();
        res.json({
            status: 'Empleado guardado',
            data: emp
        });
    }

    catch (error) {
        res.status(400).json({
            status: 'Error',
            message: 'No se pudo guardar el empleado',
            error: error.message
        });
    }
}

// conseguir empleado unico
empleadoCtrl.getUnicoEmpleado = async (req, res) => {

    try {
        const empleadoUnico = await Empleado.findById(req.params.id);

            
        if (!empleadoUnico) {
            return res.status(404).json({ message: 'Empleado no encontrado' }); //devuelve null si el Id no esta en la base de datos empleados
        }

        res.json(empleadoUnico);
    }

    catch (error) {

            //solo si el Id es invalido, mongoose lanza error

        res.status(500).json({
            status: 'Error',
            message: 'ID inválido o error de servidor',
            error: error.message
        });
    }
}

// Actualizar empleado
empleadoCtrl.editarEmpleado = async (req, res) => {

    try {
        const { id } = req.params;
        const empleadoEdit = {
            name: req.body.name,
            position: req.body.position,
            office: req.body.office,
            salary: req.body.salary
        };
        const empleadoActualizado = await Empleado.findByIdAndUpdate(id, { $set: empleadoEdit }, { new: true });

        if (!empleadoActualizado) {
            return res.status(404).json({ message: 'Empleado no encontrado para actualizar' });
        }
        res.json({ status: 'Empleado Actualizado', data: empleadoActualizado });
    }

    catch (error) {
        res.status(500).json({
            status: 'Error',
            message: 'No se pudo actualizar el empleado',
            error: error.message
        });
    }
}

// eliminar empleado
empleadoCtrl.eliminarEmpleado = async (req, res) => {
    try {
        const empleadoEliminado = await Empleado.findByIdAndDelete(req.params.id);

        if (!empleadoEliminado) {
            return res.status(404).json({ message: 'Empleado no encontrado para eliminar' });
        }

        res.json({ status: 'Empleado Eliminado' });
    } catch (error) {
        res.status(500).json({
            status: 'Error',
            message: 'No se pudo eliminar el empleado',
            error: error.message
        });
    }
}

//estructura Try-Cacht para no embarrar el servidor y seguir operativo :v

module.exports = empleadoCtrl;