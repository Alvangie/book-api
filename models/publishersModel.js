const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid'); 

const filePath = path.join(__dirname, '../data/publishers.json');

const publishersModel = {
    getAll: () => {
        const data = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(data);
    },
    add: (pubData) => {
        const publishers = publishersModel.getAll();
        const newPub = { id: uuidv4(), ...pubData };
        publishers.push(newPub);
        fs.writeFileSync(filePath, JSON.stringify(publishers, null, 2));
        return newPub;
    }
};

module.exports = publishersModel;