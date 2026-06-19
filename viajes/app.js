
const { registrarDestino, mostrarItinerario } = require("./viajes");

const iniciarApp = () => {

    registrarDestino("Paris", "2026-06-15", "Avión");
    registrarDestino("Londres", "2026-07-01", "Tren");
    registrarDestino("New York", "2026-10-12", "Avión");
    registrarDestino("Japan", "2026-11-06", "Avión");

    mostrarItinerario();
};

iniciarApp();