# Actividad 2.2: Páginas dinámicas en modelo 3 capas

Este proyecto implementa una solución web aplicando el modelo de 3 capas (Presentación, Negocio y Datos) utilizando **Node.js** y **Express**. El objetivo es demostrar el flujo completo desde el envío de un formulario hasta la persistencia de datos y la respuesta al usuario.

## Estructura del Proyecto (3 Capas)
* **Capa de Presentación (`public/index.html`)**: Formulario HTML con validaciones básicas de campos requeridos para capturar la solicitud del usuario.
* **Capa de Negocio (`server.js` - Controladores)**: Servidor Express que recibe la petición `POST`, valida que los campos no estén vacíos, normaliza los datos (limpieza de espacios y conversión a minúsculas) y gestiona los errores.
* **Capa de Datos (`datos.json` / `server.js` - Rutas)**: Simulación de persistencia a través de un archivo JSON que actúa como base de datos local para guardar y listar los registros.
