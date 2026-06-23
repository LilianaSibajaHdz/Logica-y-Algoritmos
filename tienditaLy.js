const productos = [
    { nombre: "Camiseta", precio: 155, categoria: "Ropa" },
    { nombre: "Laptop", precio: 800, categoria: "Electrónica" },
    { nombre: "Libro", precio: 55, categoria: "Educación" },
    { nombre: "Zapatos", precio: 50, categoria: "Ropa" },
    { nombre: "Celular", precio: 600, categoria: "Electrónica" },
    { nombre: "Tablet", precio: 700, categoria: "Electrónica" },
    { nombre: "Cinturon", precio: 100, categoria: "Accesorio" },
    { nombre: "Llavero de Hello Kitty", precio: 30, categoria: "Electrónica" },
];

console.log("===== TIENDITALY =====");
console.log("Catálogo inicial:", productos);


//filter(): Obtener productos con precio menor a $100
const listaFiltrada = productos.filter((prod) => {
    return prod.precio < 100;
});

console.log("\n⬇️ Menos de $100 (filter):");
console.log(listaFiltrada);


// sort(): Ordenar alfabéticamente por el nombre
const listaOrdenada = [...listaFiltrada].sort((a, b) => {
    return a.nombre.localeCompare(b.nombre);
});

console.log("\nOrdenados A-Z (sort):");
console.log(listaOrdenada);

//map(): Generar arreglo con los nombres
const listaNombres = listaOrdenada.map((prod) => {
    return prod.nombre;
});

console.log("\n Solo nombres (map):");
console.log(listaNombres);


console.log("\n🔍 ===== RETOS ADICIONALES =====");

// Calcular el costo total de la lista
const costoTotal = listaFiltrada.reduce((total, prod) => {
    return total + prod.precio;
}, 0);

console.log(`💰 Costo total de económicos: $${costoTotal}`);

const precioValido = productos.every((prod) => {
    return prod.precio > 0;
});

console.log(`✅ ¿Todos tienen precio mayor a $0?: ${precioValido ? "Sí" : "No"}`);