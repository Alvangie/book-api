const net = require('net');
const booksController = require('./controllers/booksController');
const authorsController = require('./controllers/authorsController');
const publishersController = require('./controllers/publishersController');

const server = net.createServer((socket) => {
    console.log('Cliente conectado');

    socket.on('data', (data) => {
        try {
            const input = data.toString().trim();
            const [command, payload] = input.split('|');
            
            let response;
            switch(command) {
                case 'GET BOOKS':
                    response = booksController.listBooks();
                    break;
                case 'ADD BOOK':
                    response = booksController.createBook(JSON.parse(payload || '{}'));
                    break;
                case 'GET AUTHORS':
                    response = authorsController.listAuthors();
                    break;
                case 'ADD AUTHOR':
                    response = authorsController.createAuthor(JSON.parse(payload || '{}'));
                    break;
                case 'GET PUBLISHERS':
                    response = publishersController.listPublishers();
                    break;
                case 'ADD PUBLISHER':
                    response = publishersController.createPublisher(JSON.parse(payload || '{}'));
                    break;
                    case 'SEARCH AUTHOR':
                    response = authorsController.findAuthors(JSON.parse(payload || '{}'));
                    break;
                case 'DELETE BOOK':
                    response = booksController.deleteBook(JSON.parse(payload || '{}'));
    break;
                default:
                    response = "Comando no reconocido. Formato: COMANDO|{json}";
            }
            socket.write(response + '\n');
        } catch (err) {
            socket.write("Error: Asegurate de enviar un JSON válido después del |. \n");
        }
    });
});

server.listen(8080, () => {
    console.log('Servidor TCP escuchando en puerto 8080'); // Requisito Punto 4.b 
});