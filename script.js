const productosDisponibles = [
    { nombre: "perfume", precio: 2500 },
    { nombre: "esmalte", precio: 3800 },
    { nombre: "labial", precio: 5000 },
    { nombre: "shampoo", precio: 950 },
    { nombre: "tintura", precio: 450 }
];

const LIMITE_DESCUENTO = 8000;
const PRECIO_DESCUENTO = 0.8; // 20% de descuento

let carrito = [];
let totalCompra = 0;

function iniciarSimulador() {
    const nombreUsuario = prompt("Por favor, ingresa tu nombre");
    alert("¡Bienvenido a GLOVER " + nombreUsuario + ", un simulador de compras!");

    let continuarComprando = true;

    while (continuarComprando) {
        const listaProductos = productosDisponibles.map((producto, index) => {
            return `${index + 1}. ${producto.nombre} ($${producto.precio})`;
        }).join("\n");

        const opcionMenu = prompt("Elige una opción:\n\n1. Ver lista de productos y agregar\n2. Ver carrito\n3. Finalizar compra").toLowerCase();

        switch (opcionMenu) {
            case '1':
                let productoElegido = prompt("¿Qué producto deseas agregar? Elige un número o escribe el producto. O escribe 'salir' para volver al menú.\n\n" + listaProductos).toLowerCase();
                if (productoElegido === 'salir') {
                    continue;
                }
                agregarProducto(productoElegido);
                break;
            case '2':
                mostrarCarrito();
                break;
            case '3':
                finalizarCompra(nombreUsuario);
                continuarComprando = false;
                break;
            default:
                alert("Opción no válida. Por favor, elige una opción del menú.");
                break;
        }
    }
}

function agregarProducto(productoElegido) {
    let productoEncontrado = null;
    const esNumero = !isNaN(productoElegido) && !isNaN(parseFloat(productoElegido));

    if (esNumero) {
        const indice = parseInt(productoElegido) - 1;
        if (indice >= 0 && indice < productosDisponibles.length) {
            productoEncontrado = productosDisponibles[indice];
        }
    } else {
        productoEncontrado = productosDisponibles.find(producto => producto.nombre === productoElegido);
    }

    if (productoEncontrado) {
        const itemEnCarrito = carrito.find(item => item.producto.nombre === productoEncontrado.nombre);
        if (itemEnCarrito) {
            itemEnCarrito.cantidad++;
        } else {
            carrito.push({ producto: productoEncontrado, cantidad: 1 });
        }
        totalCompra += productoEncontrado.precio;
        console.log(`Producto "${productoEncontrado.nombre}" ($${productoEncontrado.precio}) agregado. Carrito actual:`, carrito);
        alert(`¡"${productoEncontrado.nombre}" agregado! El total actual es: $${totalCompra}`);
    } else {
        alert("Lo siento, ese producto no está disponible. Por favor, elige uno de la lista.");
        console.error(`Intento de agregar un producto inválido: "${productoElegido}"`);
    }
}

function mostrarCarrito() {
    if (carrito.length > 0) {
        const listaCarrito = carrito.map((item, index) => {
            return `${index + 1}. ${item.producto.nombre} (x${item.cantidad}) - Total: $${item.producto.precio * item.cantidad}`;
        }).join("\n");

        const opcionEliminar = prompt("Tu carrito de compras:\n\n" + listaCarrito + `\n\nTotal actual: $${totalCompra}\n\nEscribe el número del producto que deseas eliminar o 'salir' para volver al menú.`);

        if (opcionEliminar !== 'salir' && opcionEliminar !== null) {
            const indiceEliminar = parseInt(opcionEliminar) - 1;
            eliminarProducto(indiceEliminar);
        }
    } else {
        alert("Tu carrito está vacío.");
    }
}

function eliminarProducto(indice) {
    if (indice >= 0 && indice < carrito.length) {
        const itemEliminado = carrito[indice];
        if (itemEliminado.cantidad > 1) {
            itemEliminado.cantidad--;
            totalCompra -= itemEliminado.producto.precio;
            alert(`Se ha eliminado una unidad de "${itemEliminado.producto.nombre}". El total actual es: $${totalCompra}`);
        } else {
            carrito.splice(indice, 1);
            totalCompra -= itemEliminado.producto.precio;
            alert(`"${itemEliminado.producto.nombre}" ha sido eliminado del carrito. El total actual es: $${totalCompra}`);
        }
        console.log(`Producto "${itemEliminado.producto.nombre}" eliminado. Carrito actual:`, carrito);
    } else {
        alert("Número de producto no válido.");
    }
}

function finalizarCompra(nombreUsuario) {
    if (totalCompra >= LIMITE_DESCUENTO) {
        let totalConDescuento = totalCompra * PRECIO_DESCUENTO;
        alert(`¡Felicitaciones! Tu compra es de $${totalCompra}. Por superar los $${LIMITE_DESCUENTO}, tienes un 20% de descuento. El total a pagar es: $${totalConDescuento}`);
        console.log(`Total original: $${totalCompra}. Total con descuento: $${totalConDescuento}`);
    } else {
        alert(`El total de tu compra es de: $${totalCompra}`);
        console.log(`Total del descuento: $${totalCompra}`);
    }

    alert("¡Gracias por tu compra " + nombreUsuario + "! ¡Vuelve pronto!");
}

iniciarSimulador();