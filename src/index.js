const prompt = require('prompt-sync')();

const fecha = prompt('Ingrese una fecha (aaaa-mm-dd): ');
const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${fecha}/v1/currencies/eur.json`;

async function obtenerDatos() {
    let response = await fetch(url);
    let datos = await response.json();

    console.log(`La cotizacion en Argentina fue: $${datos.eur.ars} en el dia (${fecha})`)
}
 
obtenerDatos()