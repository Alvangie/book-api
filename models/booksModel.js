const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid'); 

// Definimos la ruta al archivo JSON
const filePath = path.join(__dirname, '../data/books.json');

const getAll = () => {
    try {
        // si el archivo no existe, devolvemos una lista vacía
        if (!fs.existsSync(filePath)) return [];
        
        const data = fs.readFileSync(filePath, 'utf-8');
        // si el archivo está vacío, devolvemos [] para que JSON.parse no explote
        return JSON.parse(data || '[]'); 
    } catch (error) {
        return [];
    }
};

// models/booksModel.js
// 

const add = (bookData) => {
    const books = getAll(); // Leemos lo que ya hay en el JSON [cite: 62]
    
    // Buscamos si existe un título igual (usamos toLowerCase para que "Libro" y "libro" sean lo mismo)
    const libroRepetido = books.find(b => b.title.toLowerCase() === bookData.title.toLowerCase());
    
    if (libroRepetido) {
        // Al lanzar este error, el controlador lo atrapa y le avisa al cliente [cite: 70, 100]
        throw new Error(`El libro "${bookData.title}" ya está registrado en la biblioteca.`);
    }

    const newBook = { id: uuidv4(), ...bookData }; // Punto 1.c del PDF [cite: 37]
    books.push(newBook);
    fs.writeFileSync(filePath, JSON.stringify(books, null, 2));
    return newBook;
};

const remove = (id) => {
    const books = getAll();
    // filtramos para dejar todos los libros menos el que tiene el ID que queremos borrar
    const nuevosLibros = books.filter(b => b.id !== id);
    
    if (books.length === nuevosLibros.length) {
        throw new Error("No se encontró ningún libro con ese ID.");
    }

    fs.writeFileSync(filePath, JSON.stringify(nuevosLibros, null, 2));
    return true;
};

module.exports = { 
    getAll, 
    add, 
    remove
};