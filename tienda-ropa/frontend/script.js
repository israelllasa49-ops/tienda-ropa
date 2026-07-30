const productos = [
    {
        id: 1,
        nombre: "Vestido Primavera",
        categoria: "vestidos",
        precio: 89.90,
        imagen: "imagenes/vestido.jpg",
        tallas: ["S", "M", "L"]
    },
    {
        id: 2,
        nombre: "Blusa Elegante",
        categoria: "blusas",
        precio: 59.90,
        imagen: "imagenes/blusa.jpg",
        tallas: ["S", "M", "L", "XL"]
    },
    {
        id: 3,
        nombre: "Pantalón Palazzo",
        categoria: "pantalones",
        precio: 79.90,
        imagen: "imagenes/pantalon.jpg",
        tallas: ["28", "30", "32", "34"]
    },
    {
        id: 4,
        nombre: "Vestido Floral",
        categoria: "vestidos",
        precio: 99.90,
        imagen: "imagenes/vestido-floral.jpg",
        tallas: ["S", "M", "L"]
    },
    {
        id: 5,
        nombre: "Blusa Casual",
        categoria: "blusas",
        precio: 49.90,
        imagen: "imagenes/blusa-casual.jpg",
        tallas: ["S", "M", "L"]
    },
    {
        id: 6,
        nombre: "Jean Clásico",
        categoria: "pantalones",
        precio: 109.90,
        imagen: "imagenes/jean.jpg",
        tallas: ["28", "30", "32", "34"]
    }
];

let carrito = [];

const contenedorProductos =
    document.getElementById("contenedor-productos");

const panelCarrito =
    document.getElementById("panel-carrito");

const fondoCarrito =
    document.getElementById("fondo-carrito");

const listaCarrito =
    document.getElementById("lista-carrito");

const cantidadCarrito =
    document.getElementById("cantidad-carrito");

const totalCarrito =
    document.getElementById("total-carrito");

function mostrarProductos(lista) {
    contenedorProductos.innerHTML = "";

    lista.forEach((producto) => {
        const tarjeta = document.createElement("article");

        tarjeta.className = "tarjeta-producto";

        const opcionesTallas = producto.tallas
            .map((talla) => {
                return `<option value="${talla}">${talla}</option>`;
            })
            .join("");

        tarjeta.innerHTML = `
            <img
                src="${producto.imagen}"
                alt="${producto.nombre}"
            >

            <div class="informacion-producto">
                <p class="categoria-producto">
                    ${producto.categoria}
                </p>

                <h3>${producto.nombre}</h3>

                <p class="precio">
                    S/ ${producto.precio.toFixed(2)}
                </p>

                <select
                    class="selector-talla"
                    id="talla-${producto.id}"
                    aria-label="Seleccionar talla"
                >
                    ${opcionesTallas}
                </select>

                <button
                    class="agregar-carrito"
                    type="button"
                    data-id="${producto.id}"
                >
                    Agregar al carrito
                </button>
            </div>
        `;

        contenedorProductos.appendChild(tarjeta);
    });

    configurarBotonesAgregar();
}

function configurarBotonesAgregar() {
    const botones =
        document.querySelectorAll(".agregar-carrito");

    botones.forEach((boton) => {
        boton.addEventListener("click", () => {
            const id = Number(boton.dataset.id);

            agregarAlCarrito(id);
        });
    });
}

function agregarAlCarrito(id) {
    const producto =
        productos.find((item) => item.id === id);

    const selector =
        document.getElementById(`talla-${id}`);

    const talla = selector.value;

    carrito.push({
        ...producto,
        talla,
        carritoId: Date.now()
    });

    actualizarCarrito();
    abrirCarrito();
}

function actualizarCarrito() {
    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {
        listaCarrito.innerHTML =
            "<p>Tu carrito está vacío.</p>";
    }

    carrito.forEach((producto) => {
        const item = document.createElement("div");

        item.className = "item-carrito";

        item.innerHTML = `
            <div>
                <strong>${producto.nombre}</strong>

                <p>
                    Talla: ${producto.talla}
                </p>

                <p>
                    S/ ${producto.precio.toFixed(2)}
                </p>
            </div>

            <button
                type="button"
                class="eliminar-producto"
                data-id="${producto.carritoId}"
            >
                Eliminar
            </button>
        `;

        listaCarrito.appendChild(item);
    });

    const total = carrito.reduce(
        (acumulado, producto) =>
            acumulado + producto.precio,
        0
    );

    cantidadCarrito.textContent = carrito.length;
    totalCarrito.textContent = `S/ ${total.toFixed(2)}`;

    configurarBotonesEliminar();
}

function configurarBotonesEliminar() {
    const botones =
        document.querySelectorAll(".eliminar-producto");

    botones.forEach((boton) => {
        boton.addEventListener("click", () => {
            const carritoId = Number(boton.dataset.id);

            carrito = carrito.filter(
                (producto) =>
                    producto.carritoId !== carritoId
            );

            actualizarCarrito();
        });
    });
}

function abrirCarrito() {
    panelCarrito.classList.add("abierto");
    fondoCarrito.classList.add("visible");
}

function cerrarCarrito() {
    panelCarrito.classList.remove("abierto");
    fondoCarrito.classList.remove("visible");
}

document
    .getElementById("boton-carrito")
    .addEventListener("click", abrirCarrito);

document
    .getElementById("cerrar-carrito")
    .addEventListener("click", cerrarCarrito);

fondoCarrito.addEventListener("click", cerrarCarrito);

document.querySelectorAll(".filtro").forEach((boton) => {
    boton.addEventListener("click", () => {
        document
            .querySelectorAll(".filtro")
            .forEach((filtro) =>
                filtro.classList.remove("activo")
            );

        boton.classList.add("activo");

        const categoria = boton.dataset.categoria;

        if (categoria === "todos") {
            mostrarProductos(productos);
            return;
        }

        const productosFiltrados =
            productos.filter(
                (producto) =>
                    producto.categoria === categoria
            );

        mostrarProductos(productosFiltrados);
    });
});

document
    .getElementById("comprar-whatsapp")
    .addEventListener("click", () => {
        if (carrito.length === 0) {
            alert("Agrega al menos un producto.");
            return;
        }

        const detalle = carrito
            .map((producto) => {
                return `- ${producto.nombre}, talla ${producto.talla}: S/ ${producto.precio.toFixed(2)}`;
            })
            .join("\n");

        const total = carrito.reduce(
            (acumulado, producto) =>
                acumulado + producto.precio,
            0
        );

        const mensaje = `
Hola, deseo realizar el siguiente pedido:

${detalle}

Total: S/ ${total.toFixed(2)}
        `.trim();

        const numeroWhatsApp = "51990164967";

        const enlace =
            `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

        window.open(enlace, "_blank");
    });

mostrarProductos(productos);
actualizarCarrito();