const listaInvitados = ["Ana", "Carlos", "lecilia", "Daniel", "Diana", "Eduardo", "Elena",];

const encontrarPareja = (arr) => {
    let p1 = 0; 
    let p2 = 1; 

    // El ciclo se ejecuta mientras el segundo puntero no se salga del arreglo
    while (p2 < arr.length) {
        const nom1 = arr[p1];
        const nom2 = arr[p2];

        const inicial1 = nom1[0].toLowerCase();
        const inicial2 = nom2[0].toLowerCase();

        //Comparamos si las iniciales coinciden
        if (inicial1 === inicial2) {
            return [nom1, nom2];
        }

        p1++;
        p2++;
    }

    //Si el ciclo termina y no encontró nada, devuelve null
    return null;
};

console.log("===== ORGANIZADOR DE MESAS =====");
console.log("Lista de invitados:", listaInvitados);

const parejaEncontrada = encontrarPareja(listaInvitados);

console.log("\n Buscando primer par con la misma inicial...");
if (parejaEncontrada) {
    console.log(`✅ ¡Pareja ideal encontrada!: [ "${parejaEncontrada[0]}", "${parejaEncontrada[1]}" ]`);
} else {
    console.log("🚫 No se encontró ninguna pareja con la misma inicial.");
}