const API_URL = 'http://localhost:3000/api/empleados';

// DOM
const form = document.getElementById('empleadoForm');
const tabla = document.getElementById('tablaEmpleados');
const empleadoIdInput = document.getElementById('empleadoId');
const formTitle = document.getElementById('formTitle');
const btnGuardar = document.getElementById('btnGuardar');

// mostrar empleados GET
async function cargarEmpleados() {
    try {
        const respuesta = await fetch(API_URL);
        const empleados = await respuesta.json();

        tabla.innerHTML = '';

        if (empleados.length === 0) {
            tabla.innerHTML = '<tr><td colspan="5" class="text-center">No hay empleados registrados</td></tr>';
            return;
        }

        empleados.forEach(emp => {
            tabla.innerHTML += `
                <tr>
                    <td>${emp.name}</td>
                    <td>${emp.position}</td>
                    <td>${emp.office}</td>
                    <td>$${emp.salary.toLocaleString()}</td>
                    <td>
                        <button class="btn btn-warning btn-sm" onclick="cargarParaEditar('${emp._id}', '${emp.name}', '${emp.position}', '${emp.office}', ${emp.salary})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="eliminarEmpleado('${emp._id}')">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error("Error al cargar empleados:", error);
        tabla.innerHTML = '<tr><td colspan="5" class="text-center text-danger">Error al conectar con el servidor</td></tr>';
    }
}

// editar
function cargarParaEditar(id, nombre, cargo, oficina, salario) {

    empleadoIdInput.value = id;
    document.getElementById('name').value = nombre;
    document.getElementById('position').value = cargo;
    document.getElementById('office').value = oficina;
    document.getElementById('salary').value = salario;

    //txts  visuales
    formTitle.textContent = 'Editar Empleado';
    btnGuardar.textContent = 'Actualizar';
    btnGuardar.classList.replace('btn-primary', 'btn-warning');
}

// crear y para Editar
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = empleadoIdInput.value; // ID vacio = crear  ID existente = editar

    const datosEmpleado = {
        name: document.getElementById('name').value,
        position: document.getElementById('position').value,
        office: document.getElementById('office').value,
        salary: parseInt(document.getElementById('salary').value)
    };

    try {
        let respuesta;

        if (id) {
            // PUT
            respuesta = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datosEmpleado)
            });
        } else {
            // POST
            respuesta = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datosEmpleado)
            });
        }

        if (respuesta.ok) {
            alert(id ? 'Empleado actualizado' : 'Empleado guardado');

            form.reset();
            empleadoIdInput.value = '';
            formTitle.textContent = 'Registrar Nuevo Empleado';
            btnGuardar.textContent = 'Guardar';
            btnGuardar.classList.replace('btn-warning', 'btn-primary');

            cargarEmpleados();
        } else {
            alert('Error al procesar la solicitud');
        }
    } catch (error) {
        console.error("Error al guardar/actualizar:", error);
    }
});

// eliminar empleado
async function eliminarEmpleado(id) {
    if (!confirm('Estás seguro de eliminar este empleado?')) return;

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (respuesta.ok) {
            alert('Empleado eliminado');
            cargarEmpleados();
        }
    } catch (error) {
        console.error("Error al eliminar:", error);
    }
}

// Recargar empleados
document.addEventListener('DOMContentLoaded', cargarEmpleados);