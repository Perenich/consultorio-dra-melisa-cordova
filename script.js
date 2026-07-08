// CARRITO DE COMPRAS
const carrito = [];

// Sección de productos
const seccionProductos = document.getElementById("productos");
const productosHTML = document.querySelectorAll("#productos .producto");

// Contenedor del carrito
const contenedorCarrito = document.getElementById("items-carrito");

// Subtotal y total
const subtotalElemento = document.querySelector(
    ".resumen-carrito p:first-child span:last-child"
);

const totalElemento = document.querySelector(
    ".resumen-carrito h3 span:last-child"
);

// Botón finalizar compra
const botonFinalizar = document.querySelector(".resumen-carrito > button");

// Crear botón para vaciar carrito completo
const botonVaciarCarrito = document.createElement("button");

botonVaciarCarrito.textContent = "Vaciar carrito";
botonVaciarCarrito.classList.add("vaciar-carrito");
botonVaciarCarrito.style.display = "none";

// Insertar botón vaciar antes de finalizar compra
botonFinalizar.parentNode.insertBefore(botonVaciarCarrito, botonFinalizar);

// OBTENER DATOS DEL PRODUCTO
function obtenerDatosProducto(tarjetaProducto) {

    const nombre = tarjetaProducto.querySelector("h3").textContent;

    const precioTexto = tarjetaProducto.querySelector(".precio").textContent;

    const precio = Number(
        precioTexto.replace(/[^\d]/g, "")
    );

    return {
        nombre,
        precio
    };

}

// BUSCAR PRODUCTO EN CARRITO
function buscarProducto(nombre) {

    return carrito.find(producto => producto.nombre === nombre);

}

// AGREGAR PRODUCTO
function agregarProducto(nombre, precio) {

    const productoExistente = buscarProducto(nombre);

    if (productoExistente) {

        productoExistente.cantidad++;

    } else {

        carrito.push({
            nombre,
            precio,
            cantidad: 1
        });

    }

    actualizarCarrito();
    actualizarBotonesProductos();

}


// DISMINUIR PRODUCTO
function disminuirProducto(nombre) {

    const productoExistente = buscarProducto(nombre);

    if (!productoExistente) {
        return;
    }

    if (productoExistente.cantidad > 1) {

        productoExistente.cantidad--;

    }

    actualizarCarrito();
    actualizarBotonesProductos();

}

// ELIMINAR PRODUCTO
function eliminarProducto(nombre) {

    const indice = carrito.findIndex(producto => producto.nombre === nombre);

    if (indice !== -1) {

        carrito.splice(indice, 1);

    }

    actualizarCarrito();
    actualizarBotonesProductos();

}

// VACIAR CARRITO COMPLETO
function vaciarCarrito() {

    carrito.length = 0;

    actualizarCarrito();
    actualizarBotonesProductos();

}

// ACTUALIZAR BOTONES DE PRODUCTOS
function actualizarBotonesProductos() {

    productosHTML.forEach(tarjetaProducto => {

        const productoInfo = tarjetaProducto.querySelector(".producto-info");

        const datosProducto = obtenerDatosProducto(tarjetaProducto);

        const productoEnCarrito = buscarProducto(datosProducto.nombre);

        const botonAnterior = productoInfo.querySelector("button");
        const controlesAnteriores = productoInfo.querySelector(".controles-producto");

        if (botonAnterior) {
            botonAnterior.remove();
        }

        if (controlesAnteriores) {
            controlesAnteriores.remove();
        }

        if (!productoEnCarrito) {

            const botonAgregar = document.createElement("button");

            botonAgregar.textContent = "Agregar al carrito";
            botonAgregar.classList.add("btn-agregar-producto");

            productoInfo.appendChild(botonAgregar);

        } else {

            const controles = document.createElement("div");

            controles.classList.add("controles-producto");

            controles.innerHTML = `
                <button class="btn-mas-producto">+</button>

                <span class="cantidad-producto">
                    ${productoEnCarrito.cantidad}
                </span>

                ${
                    productoEnCarrito.cantidad === 1
                    ? `<button class="btn-eliminar-producto">🗑️</button>`
                    : `<button class="btn-menos-producto">-</button>`
                }
            `;

            productoInfo.appendChild(controles);

        }

    });

}

// EVENTOS EN PRODUCTOS
seccionProductos.addEventListener("click", (e) => {

    const tarjetaProducto = e.target.closest(".producto");

    if (!tarjetaProducto) {
        return;
    }

    const datosProducto = obtenerDatosProducto(tarjetaProducto);

    if (e.target.classList.contains("btn-agregar-producto")) {

        agregarProducto(datosProducto.nombre, datosProducto.precio);

    }

    if (e.target.classList.contains("btn-mas-producto")) {

        agregarProducto(datosProducto.nombre, datosProducto.precio);

    }

    if (e.target.classList.contains("btn-menos-producto")) {

        disminuirProducto(datosProducto.nombre);

    }

    if (e.target.classList.contains("btn-eliminar-producto")) {

        eliminarProducto(datosProducto.nombre);

    }

});

// ACTUALIZAR CARRITO
function actualizarCarrito() {

    contenedorCarrito.innerHTML = "";

    let subtotal = 0;

    if (carrito.length === 0) {

        contenedorCarrito.innerHTML = `
            <div class="item-carrito">
                <span>Los productos seleccionados aparecerán aquí</span>
            </div>
        `;

        botonVaciarCarrito.style.display = "none";

    } else {

        botonVaciarCarrito.style.display = "block";

        carrito.forEach((producto) => {

            const totalProducto = producto.precio * producto.cantidad;

            subtotal += totalProducto;

            const itemCarrito = document.createElement("div");

            itemCarrito.classList.add("item-carrito");

            itemCarrito.innerHTML = `
                <div class="item-info">
                    <strong>${producto.nombre}</strong>
                    <span>Cantidad: ${producto.cantidad}</span>
                </div>

                <div class="item-controles">

                    <span class="item-precio">
                        $${totalProducto.toLocaleString("es-AR")}
                    </span>

                    <button class="btn-mas" data-nombre="${producto.nombre}">
                        +
                    </button>

                    ${
                        producto.cantidad === 1
                        ? `
                            <button class="btn-eliminar" data-nombre="${producto.nombre}">
                                🗑️
                            </button>
                          `
                        : `
                            <button class="btn-menos" data-nombre="${producto.nombre}">
                                -
                            </button>
                          `
                    }

                </div>
            `;

            contenedorCarrito.appendChild(itemCarrito);

        });

    }

    subtotalElemento.textContent = "$" + subtotal.toLocaleString("es-AR");
    totalElemento.textContent = "$" + subtotal.toLocaleString("es-AR");

}

// EVENTOS EN CARRITO
contenedorCarrito.addEventListener("click", (e) => {

    const nombreProducto = e.target.dataset.nombre;

    if (!nombreProducto) {
        return;
    }

    const producto = buscarProducto(nombreProducto);

    if (!producto) {
        return;
    }

    if (e.target.classList.contains("btn-mas")) {

        agregarProducto(producto.nombre, producto.precio);

    }

    if (e.target.classList.contains("btn-menos")) {

        disminuirProducto(producto.nombre);

    }

    if (e.target.classList.contains("btn-eliminar")) {

        eliminarProducto(producto.nombre);

    }

});

// BOTÓN VACIAR CARRITO
botonVaciarCarrito.addEventListener("click", () => {

    vaciarCarrito();

});

// FINALIZAR COMPRA
botonFinalizar.addEventListener("click", () => {

    if (carrito.length === 0) {

        alert("Tu carrito está vacío.");

        return;

    }

    let resumen = "Resumen de compra:\n\n";

    carrito.forEach(producto => {

        resumen += `${producto.nombre} x ${producto.cantidad} - $${(producto.precio * producto.cantidad).toLocaleString("es-AR")}\n`;

    });

    resumen += `\nTotal: ${totalElemento.textContent}`;

    alert(resumen);

});

actualizarCarrito();
actualizarBotonesProductos();