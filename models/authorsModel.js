const fs = require('fs');
const path = require('path');
// Importamos uuid para generar los IDs únicos requeridos
const { v4: uuidv4 } = require('uuid'); 

// Ruta al archivo de datos
const filePath = path.join(__dirname, '../data/authors.json');

const authorsModel = {
    getAll: () => {
        try {
            // Verificamos si el archivo existe antes de leerlo
            if (!fs.existsSync(filePath)) {
                return [];
            }
            const data = fs.readFileSync(filePath, 'utf-8');
            // Si el archivo está vacío, devolvemos un array vacío
            return JSON.parse(data || '[]'); 
        } catch (error) {
            console.error("Error al leer autores:", error.message);
            return [];
        }
    },
    
    add: (authorData) => {
        const authors = authorsModel.getAll();
        // Creamos el nuevo autor con un ID único (Punto 1.c del PDF) [cite: 37]
        const newAuthor = { id: uuidv4(), ...authorData };
        authors.push(newAuthor);
        
        // Guardamos los cambios en el archivo JSON (Punto 3.b del PDF) [cite: 62]
        fs.writeFileSync(filePath, JSON.stringify(authors, null, 2));
        return newAuthor;
    }
};

module.exports = authorsModel;