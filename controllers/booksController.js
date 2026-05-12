const booksModel = require('../models/booksModel');
const responseFormatter = require('../views/responseFormatter');

const booksController = {
    listBooks: () => {
        try {
            const books = booksModel.getAll();
            return responseFormatter.formatSuccess("Libros encontrados", books);
        } catch (err) {
            return responseFormatter.formatError("Error al obtener libros");
        }
    },
    createBook: (bookData) => {
        try {
            // 1. Validación de campo obligatorio [cite: 80]
            if (!bookData.title) {
                return responseFormatter.formatError("El título es requerido");
            }

            // 2. LÓGICA ANTI-REPETIDOS
            // Traemos todos los libros para comparar
            const books = booksModel.getAll();
            
            // Buscamos si ya existe uno con el mismo título (ignorando mayúsculas)
            const existe = books.find(b => b.title.toLowerCase() === bookData.title.toLowerCase());

            if (existe) {
                return responseFormatter.formatError(`El libro "${bookData.title}" ya existe en la biblioteca.`);
            }

            // 3. Si no existe, lo agregamos [cite: 80]
            const newBook = booksModel.add(bookData);
            return responseFormatter.formatSuccess("Libro creado", newBook);

        } catch (err) {
            // Manejo de errores claro para el usuario [cite: 100]
            return responseFormatter.formatError("Error al crear libro: " + err.message);
        }
    },

    deleteBook: (data) => {
        try {
            if (!data.id) return responseFormatter.formatError("Se requiere el ID para borrar.");
            
            booksModel.remove(data.id);
            return responseFormatter.formatSuccess(`Libro con ID ${data.id} borrado exitosamente.`);
        } catch (err) {
            return responseFormatter.formatError("Error al borrar: " + err.message);
        }
    }
    
};

module.exports = booksController;