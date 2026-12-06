
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/data.json');

// LEER BASE DE DATOS JSON
function leerDB() {
  try {
    const contenido = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(contenido);
  } catch (error) {
    console.error('Error al leer data.json:', error.message);
    throw new Error('No se pudo leer la base de datos');
  }
}

// GUARDAR BASE DE DATOS JSON
function guardarDB(datos) {
  try {
    fs.writeFileSync(
      DB_PATH,
      JSON.stringify(datos, null, 2),
      'utf8'
    );

    return true;
  } catch (error) {
    console.error('Error al guardar data.json:', error.message);
    throw new Error('No se pudo guardar la base de datos');
  }
}

module.exports = {
  leerDB,
  guardarDB
};
