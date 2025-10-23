const fs = require('fs/promises');
const path = require('path');

const readData = async (fileName) => {
    try {
        let data = await fs.readFile(path.join(process.cwd(), 'db', fileName), 'utf-8');
        return JSON.parse(data)
    } catch (error) {
        return [];
    }
};

module.exports = readData;