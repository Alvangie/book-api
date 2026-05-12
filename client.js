const net = require('net');

// 1. Intentamos conectarnos al servidor en el puerto 8080
const client = net.createConnection({ port: 8080 }, () => {
    console.log('CONECTADO EXITOSAMENTE');
    console.log('Escribí un comando y dale a ENTER (ejemplo: GET BOOKS)');
});

// 2. Esta parte hace que lo que vos escribas en la terminal se envíe al servidor
process.stdin.on('data', (data) => {
    client.write(data.toString().trim());
});

// 3. Esta parte muestra en pantalla lo que el servidor nos responde
client.on('data', (data) => {
    console.log('\n--- RESPUESTA DEL SERVIDOR ---');
    console.log(data.toString());
    console.log('------------------------------\n');
});

// 4. Si el servidor se apaga o hay un error
client.on('error', (err) => {
    console.error('ERROR:', err.message);
    process.exit();
});

client.on('close', () => {
    console.log(' Conexión cerrada con el servidor');
    process.exit();
});
