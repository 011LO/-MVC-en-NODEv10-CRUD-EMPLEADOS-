# Evidencia Backend + Frontend: API REST de Empleados en arquitectura MVC

Esta actividad es una aplicación web completa desarrollada en Node.js, Express y JavaScript (Vanilla). Incluye un Backend con arquitectura MVC (Modelo-Vista-Controlador) conectado a MongoDB, y un Frontend ligero que consume la API para gestionar "empleados".

## Descripción
El sistema permite realizar un CRUD completo (Crear, Leer, Actualizar y Eliminar) de empleados. Fue desarrollado como parte de las actividades del SENA (GA8-220501096-AA1-EV02 Módulos integrados), enfrentando el reto de implementarlo en un entorno de hardware limitado (4GB de RAM), comodidad y absordo del uso de VSCode (porque personalmente no me gusta) y utilizando herramientas de desarrollo con más de 10 años de antigüedad.

La solución se dividió en dos partes independientes:
1.  **Backend (Puerto 3000):** API RESTful con Node.js, Express, Mongoose y MongoDB.
2.  **Frontend (Puerto 5500):** Interfaz web con HTML, CSS (CDN) y JavaScript puro. Se sirve usando el módulo "http.server" de Python para evitar problemas de CORS con archivos locales (`file:///`).

## Entorno de Desarrollo
Para que este proyecto funcione correctamente en este hardware específico, se requirió adaptar las versiones y herramientas:

*   **IDE:** Visual Studio 2017 (64 bits).
*   **Entorno de ejecución:** Node.js v10.24.1 (versión adaptada para VS 2017).
*   **Framework Backend:** Express 4.17.1.
*   **Base de Datos:** MongoDB Server 5.0 (Community Edition).
*   **ODM:** Mongoose 5.13.20 (Estrictamente necesario para la compatibilidad con Node 10 y Mongo 5.0).
*   **Herramienta de Pruebas API:** HTTPie CLI (instalado vía Python) como reemplazo ligero de Postman.
*   **Servidor Frontend:** Python `http.server` (nativo, sin instalaciones extra).
*   **Cliente de Base de Datos:** MongoDB Compass.

## Estructura del Proyecto

**Backend (Carpeta `Empleados`):**
```text
Empleados/
├── Controllers/       # Logica (empleados.controller.js)
├── Models/            # Esquemas Mongoose (empleados.js)
├── Routers/           # Rutas de la API (empleados.js)
├── database.js        # Configuracion de conexión a Mongo
├── index.js           # Punto de entrada del servidor
└──  package.json       # Dependencias y scripts
```

**Frontend (Empleados.Frontend):**
```text
Frontend/
├── index.html         # formulario y la tabla
└── app.js             # fetch
```

## Instrucciones de Ejecución
Para probar este proyecto, siga los siguientes pasos:

1. Iniciar MongoDB (en una CMD):
Asegúrese de tener MongoDB corriendo en el puerto 27017.

```bash
cd "C:\Program Files\MongoDB\Server\5.0\bin"
mongod --dbpath "C:\data\db_mongo5"
```

2. Abra una terminal en la carpeta del backend (donde está el package.json (Empleados/)) y ejecute:

```bash
npm run dev
```

3. Iniciar el Frontend (en una tercera CMD):
Abra una terminal en la carpeta Frontend (donde está el index.html) y ejecute:

```bash
py -m http.server 5500
```

4. Abrir la aplicación:
Abra en su navegador http://localhost:5500. Ahí podrá crear, listar, editar y eliminar empleados.


## Pruebas de los Endpoints (con HTTPie CLI)
El backend fue probado con HTTPie. Ejemplos:

* **GET (Listar):** `http GET http://localhost:3000/api/empleados`
* **POST (Crear):** `http POST http://localhost:3000/api/empleados name="Juan" position="Dev" office="SENA" salary:=3000000`
* **PUT (Actualizar):** `http PUT http://localhost:3000/api/empleados/ID name="Juan Editado" position="Senior" office="SENA" salary:=5000000`
* **DELETE (Eliminar):** `http DELETE http://localhost:3000/api/empleados/ID`


## Notas de Desarrollador (Retos Técnicos Superados)

* **El problema del .lock:** Cerrar MongoDB abruptamente genera un archivo mongod.lock que impide el arranque. Se soluciona eliminando dicho archivo o cerrando siempre el servidor con Ctrl + C.
* **Mongoose y Mongo 8.2:** La versión moderna de MongoDB (8.2) exige instrucciones de CPU (AVX2) que en este hardware genera algunos problemas de inestabilidad con los DB. Por ello, se optó por MongoDB 5.0, que es estable y compatible con Node 10, Mongoose 5 y el IDE de VS2017 (mayor estabilidad y confianza).


