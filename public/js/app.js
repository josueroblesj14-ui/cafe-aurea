// ==========================================================================
// CAFÉ AUREA - SCRIPT PRINCIPAL UNIFICADO
// ==========================================================================

// PARTE A: MENÚ HAMBURGUESA
const botonMenu = document.querySelector('.menu-toggle');
const navLista = document.querySelector('.nav-links');

if (botonMenu && navLista) {
    botonMenu.addEventListener('click', () => {
        navLista.classList.toggle('activo');
    });
}

// CONTENIDO DINÁMICO DEL MENÚ Y CARRITO DE COMPRAS
const productosDinamicos = [
    {
        nombre: "Cappuccino Italiano",
        descripcion: "Balance perfecto entre espresso, leche cremada y espuma abundante.",
        precio: 3.50,
        imagen: "cappuccino.jpg"
    },
    {
        nombre: "Mochaccino Supremo",
        descripcion: "Espresso con chocolate artesanal y leche al vapor.",
        precio: 4.25,
        imagen: "mochaccino.jpg"
    }
];

const contenedorMenu = document.querySelector('#menu .row') || document.querySelector('.menu-grid');

if (contenedorMenu) {
    productosDinamicos.forEach((producto) => {
        const precioFormateado = Number(producto.precio).toFixed(2);
        const descripcionCompleta = `${producto.descripcion} Precio: $${precioFormateado}`;
        const tarjeta = document.createElement('article');
        tarjeta.className = 'col-12 col-md-6 col-lg-4';

        tarjeta.innerHTML = `
            <div class="card producto menu-card h-100">
                <img src="img/${producto.imagen}" alt="${producto.nombre}" class="card-img-top imagen-producto">
                <div class="card-body d-flex flex-column">
                    <h3 class="card-title h5">${producto.nombre}</h3>
                    <p class="card-text">${producto.descripcion}</p>
                    <p class="card-text"><strong>Precio:</strong> <span class="precio">$${precioFormateado}</span></p>
                    <div class="mt-auto d-flex flex-wrap gap-2">
                        <button type="button" class="btn btn-outline-primary btn-sm"
                            data-bs-toggle="modal"
                            data-bs-target="#modalProducto"
                            data-nombre="${producto.nombre}"
                            data-descripcion="${descripcionCompleta}">
                            <i class="bi bi-eye me-2"></i>Ver detalle
                        </button>
                        <button type="button" class="btn-agregar">Agregar al Pedido</button>
                    </div>
                </div>
            </div>
        `;

        contenedorMenu.appendChild(tarjeta);
    });
}

// LÓGICA DEL CARRITO DE COMPRAS
let carrito = [];

const cantCarrito = document.querySelector('#cant-carrito');
const montoCarrito = document.querySelector('#monto-carrito');
const listaCarrito = document.querySelector('#lista-carrito');
const totalCompra = document.querySelector('#total-compra');
const btnProcesarCompra = document.querySelector('#btn-procesar-compra');
const mensajeCompra = document.querySelector('#mensaje-compra');

function actualizarCarrito() {
    if (!listaCarrito) return;

    listaCarrito.innerHTML = '';

    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<p class="carrito-vacio">El carrito está vacío.</p>';
        if (cantCarrito) cantCarrito.textContent = '0';
        if (montoCarrito) montoCarrito.textContent = '$0.00';
        if (totalCompra) totalCompra.textContent = '$0.00';
        if (btnProcesarCompra) btnProcesarCompra.disabled = true;
        return;
    }

    let totalItems = 0;
    let totalPrecio = 0;

    carrito.forEach((item, index) => {
        totalItems += item.cantidad;
        totalPrecio += item.precio * item.cantidad;

        const divItem = document.createElement('div');
        divItem.classList.add('item-carrito-fila');
        divItem.innerHTML = `
            <span>${item.nombre} (x${item.cantidad})</span>
            <span>$${(item.precio * item.cantidad).toFixed(2)}</span>
            <button class="btn-eliminar" data-index="${index}">❌</button>
        `;
        listaCarrito.appendChild(divItem);
    });

    if (cantCarrito) cantCarrito.textContent = totalItems;
    if (montoCarrito) montoCarrito.textContent = `$${totalPrecio.toFixed(2)}`;
    if (totalCompra) totalCompra.textContent = `$${totalPrecio.toFixed(2)}`;
    if (btnProcesarCompra) btnProcesarCompra.disabled = false;
}

document.addEventListener('click', function(event) {
    if (event.target.classList.contains('btn-agregar')) {
        const tarjeta = event.target.closest('.menu-card');
        const nombre = tarjeta.querySelector('h3').textContent;
        const precioTexto = tarjeta.querySelector('.precio').textContent.replace('$', '');
        const precio = parseFloat(precioTexto);

        const productoExistente = carrito.find(item => item.nombre === nombre);
        if (productoExistente) {
            productoExistente.cantidad++;
        } else {
            carrito.push({ nombre, precio, cantidad: 1 });
        }

        actualizarCarrito();
    }

    if (event.target.classList.contains('btn-eliminar')) {
        const index = event.target.getAttribute('data-index');
        carrito.splice(index, 1);
        actualizarCarrito();
    }
});

if (btnProcesarCompra) {
    btnProcesarCompra.addEventListener('click', () => {
        btnProcesarCompra.disabled = true;
        btnProcesarCompra.textContent = "Procesando...";

        setTimeout(() => {
            if (mensajeCompra) {
                mensajeCompra.classList.add('exito');
                mensajeCompra.textContent = "¡Compra realizada con éxito! Gracias por tu pedido.";
            }
            carrito = [];
            actualizarCarrito();
            btnProcesarCompra.textContent = "Realizar Compra";
        }, 1000);
    });
}

// ==========================================================================
// PARTE B: FORMULARIO, CARGA, SONIDO DE ÉXITO Y EVENTO CONDICIONAL
// ==========================================================================
const formContacto = document.querySelector('#contacto-form');
const mensajeConfirmacion = document.querySelector('#form-mensaje');
const selectAsunto = document.querySelector('#asunto');
const grupoEvento = document.querySelector('#grupo-detalles-evento');

function actualizarCampoCondicional() {
    if (selectAsunto && grupoEvento) {
        if (selectAsunto.value === 'eventos') {
            grupoEvento.style.display = 'block';
        } else {
            grupoEvento.style.display = 'none';
        }
    }
}

if (selectAsunto) {
    actualizarCampoCondicional();
    selectAsunto.addEventListener('change', actualizarCampoCondicional);
}

if (formContacto) {
    formContacto.addEventListener('submit', async function (event) {
    function marcarCampo(selector, valido) {
        const campo = document.querySelector(selector);
        if (!campo) return;
        if (valido) {
            campo.classList.remove('is-invalid');
            campo.classList.add('is-valid');
        } else {
            campo.classList.remove('is-valid');
            campo.classList.add('is-invalid');
        }
    }


        event.preventDefault();

        const nombre = document.querySelector('#nombre').value.trim();
        const correo = document.querySelector('#correo').value.trim();
        const mensaje = document.querySelector('#mensaje').value.trim();

                const nombreOk = nombre !== '';
        const correoOk = correo !== '' && correo.includes('@');
        const mensajeOk = mensaje !== '';

        marcarCampo('#nombre', nombreOk);
        marcarCampo('#correo', correoOk);
        marcarCampo('#mensaje', mensajeOk);

        if (!nombreOk || !correoOk || !mensajeOk) {
            if (mensajeConfirmacion) {
                mensajeConfirmacion.classList.remove('exito');
                mensajeConfirmacion.classList.add('error');
                mensajeConfirmacion.textContent = 'Por favor, completa todos los campos requeridos correctamente (el correo debe incluir "@").';
            }
            return;
        }

        const btnSubmit = formContacto.querySelector('button[type="submit"]');
        const textoOriginalBtn = btnSubmit.textContent;

        btnSubmit.disabled = true;
        btnSubmit.textContent = "Enviando...";

        try {
            const respuesta = await fetch('/api/contacto', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, correo, mensaje })
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                if (mensajeConfirmacion) {
                    mensajeConfirmacion.classList.remove('exito');
                    mensajeConfirmacion.classList.add('error');
                    mensajeConfirmacion.textContent = resultado.error || 'Error al enviar el mensaje.';
                }
                btnSubmit.disabled = false;
                btnSubmit.textContent = textoOriginalBtn;
                return;
            }

            if (mensajeConfirmacion) {
                mensajeConfirmacion.classList.remove('error');
                mensajeConfirmacion.classList.add('exito');
                mensajeConfirmacion.textContent = resultado.texto;
            }

            const sonidoExitoHtml = document.querySelector('#audio-exito');
            if (sonidoExitoHtml) {
                sonidoExitoHtml.play().catch(e => console.log("Audio de éxito reproducido por interacción:", e));
            }

            btnSubmit.disabled = false;
            btnSubmit.textContent = textoOriginalBtn;
            formContacto.reset();
            ['#nombre', '#correo', '#mensaje'].forEach((sel) => {
                const el = document.querySelector(sel);
                if (el) el.classList.remove('is-valid', 'is-invalid');
            });
            if (typeof actualizarCampoCondicional === 'function') {
                actualizarCampoCondicional();
            }
        } catch (error) {
            if (mensajeConfirmacion) {
                mensajeConfirmacion.classList.remove('exito');
                mensajeConfirmacion.classList.add('error');
                mensajeConfirmacion.textContent = 'No se pudo conectar con el servidor.';
            }
            btnSubmit.disabled = false;
            btnSubmit.textContent = textoOriginalBtn;
        }
    });
}
