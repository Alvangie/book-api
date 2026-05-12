const authorsModel = require('../models/authorsModel');
const responseFormatter = require('../views/responseFormatter');

const authorsController = {
    listAuthors: () => {
        const authors = authorsModel.getAll();
        return responseFormatter.formatSuccess("Lista de autores", authors);
    },
    createAuthor: (data) => {
        if (!data.name) return responseFormatter.formatError("El nombre es obligatorio");
        const newAuthor = authorsModel.add(data);
        return responseFormatter.formatSuccess("Autor creado", newAuthor);
    },
    findAuthors: (criterio) => {
        const authors = authorsModel.getAll();
        const filtered = authors.filter(a => 
            (criterio.name && a.name.toLowerCase().includes(criterio.name.toLowerCase())) ||
            (criterio.nacionalidad && a.nacionalidad.toLowerCase() === criterio.nacionalidad.toLowerCase())
        );
        return responseFormatter.formatSuccess("Resultados", filtered);
    }
};

module.exports = authorsController;