const listaDeCompras = [];
 
const agregarProducto = (producto) => {
    const productoLimpio = producto.trim();

    // .includes() revisa si el producto ya existe
    if (listaDeCompras.includes(productoLimpio)) {
        console.log(`El producto "${productoLimpio}" ya está en la lista.`);
    } else {
        listaDeCompras.push(productoLimpio); 
        console.log(`✅ "${productoLimpio}" agregado.`);
    }
};

//Función eliminar un producto de la lista
const eliminarProducto = (producto) => {
    const productoLimpio = producto.trim();
    
    // .indexOf() busca la posición
    const indice = listaDeCompras.indexOf(productoLimpio);

    if (indice !== -1) {
        listaDeCompras.splice(indice, 1);
        console.log(`❌ "${productoLimpio}" ha sido eliminado de la lista.`);
    } else {
        console.log(`No se encontró "${productoLimpio}" en la lista, no se pudo eliminar.`);
    }
};

//Función para imprimir la lista
const mostrarLista = () => {
    console.log("\n--- Mi Lista de Compras ---");
     
    if (listaDeCompras.length === 0) {
        console.log("Tu lista está vacía actualmente.");
    } else {
        listaDeCompras.forEach((producto, posicion) => {
            console.log(`${posicion + 1}. ${producto}`);
        });
    }
    console.log("---------------------------\n");
};

// PRUEBAS PARA CORRER EL PROGRAMA

mostrarLista(); 

agregarProducto("Manzanas");
agregarProducto("Leche");
agregarProducto("Pan");
agregarProducto("Pan");//Duplicado
agregarProducto("Mantequilla");
agregarProducto("Galleta");
agregarProducto("Cereal");
agregarProducto("Leche"); //Duplicado 

mostrarLista(); 

eliminarProducto("Cereal"); 
eliminarProducto("Arroz"); // Intenta eliminar algo que no existe

mostrarLista();