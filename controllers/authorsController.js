const authorsModel = require('../models/authorsModel');
const responseFormatter = require('../views/responseFormatter');

const authorsController = {
    listAuthors: () => {
        try {
            const authors = authorsModel.getAll();
            return responseFormatter.formatSuccess("Lista de autores", authors);
        } catch (err) { return responseFormatter.formatError("Error"); }
    },
    createAuthor: (data) => {
        try {
            const newAuthor = authorsModel.add(data);
            return responseFormatter.formatSuccess("Autor creado", newAuthor);
        } catch (err) { return responseFormatter.formatError("Error"); }
    },
    
   findAuthors: (criterio) => {
    try {
        // VALIDACIÓN: Si el JSON está vacío o no tiene nombre ni nacionalidad
        if (Object.keys(criterio).length === 0) {
            return responseFormatter.formatError("Debes proveer al menos un criterio de búsqueda (name o nacionalidad).");
        }

        const authors = authorsModel.getAll();
        const filtered = authors.filter(a => 
            (criterio.name && a.name.toLowerCase().includes(criterio.name.toLowerCase())) ||
            (criterio.nacionalidad && a.nacionalidad.toLowerCase() === criterio.nacionalidad.toLowerCase())
        );
        
        return responseFormatter.formatSuccess("Resultados de búsqueda", filtered);
    } catch (err) {
        return responseFormatter.formatError("Error en la búsqueda");
    }
}
};

module.exports = authorsController;