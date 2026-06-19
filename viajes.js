// 1. Reemplazamos 'var' por 'const'
const destinos = [];

// 2. Convertimos la función a Función Flecha (Arrow Function)
const calcularCosto = (destino, transporte) => {
    // Usamos 'let' porque 'costoBase' va a cambiar su valor a lo largo de la función
    let costoBase = 0;

    if (destino === "Paris") {
        costoBase = 500;
    } else if (destino === "Londres") {
        costoBase = 400;
    } else if (destino === "New York") {
        costoBase = 600;
    } else if (destino === "Japan") {
        costoBase = 800;
    }
    

    if (transporte === "Avión") {
        costoBase += 200;
    } else if (transporte === "Tren") {
        costoBase += 100;
    }

    return costoBase;
};

// 2. Convertimos a Función Flecha
const registrarDestino = (destino, fecha, transporte) => {
    // Reemplazamos 'var' por 'const' 
    const nuevoViaje = {
        destino: destino,
        fecha: fecha,
        transporte: transporte,
        costo: calcularCosto(destino, transporte)
    };

    destinos.push(nuevoViaje);
};

// 2. usamos arreglos (forEach)
const mostrarItinerario = () => {
    console.log("=========================================");
    console.log("✈️       ITINERARIO DE TUS VIAJES        ✈️");
    console.log("=========================================");


    destinos.forEach((viaje) => {
        // Usamos Template Literals (` `) en lugar de concatenar con '+'
        console.log(`Destino:    ${viaje.destino}`);
        console.log(`Fecha:      ${viaje.fecha}`);
        console.log(`Transporte: ${viaje.transporte}`);
        console.log(`Costo:      $${viaje.costo}`);
        console.log("-----------------------------------------");
    });
};

module.exports = {
    registrarDestino,
    mostrarItinerario
};