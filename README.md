# API de Gestión de Biblioteca (TCP Server)

## Cómo ejecutar el proyecto
1. Instalar dependencias: `npm install`
2. Iniciar el servidor: `npm start`
3. Iniciar el cliente: `node client.js`

## Comandos Disponibles
Debes escribir el comando en el cliente siguiendo el formato `COMANDO|{"propiedad": "valor"}`.

| Acción | Comando |
| :--- | :--- |
| **Listar Libros** | `GET BOOKS` |
| **Añadir Libro** | `ADD BOOK|{"title": "Ficciones", "author": "Borges"}` |
| **Listar Autores** | `GET AUTHORS` |
| **Buscar Autor** | `SEARCH AUTHOR|{"nacionalidad": "Argentina"}` |
| **Añadir Editorial**| `ADD PUBLISHER|{"name": "Sudamericana"}` |

## Tecnologías
Node.js (Módulo NET y FS)
Patrón MVC
UUID para identificadores únicos