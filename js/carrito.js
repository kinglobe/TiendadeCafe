// Definición de la clase Carrito que manejará todas las operaciones del carrito de compras
class Carrito {
    // Constructor que se ejecuta al crear una nueva instancia de Carrito
    constructor() {
        // Array que almacenará los productos del carrito
        this.carrito = [];
        // Inicializa la autenticación
        this.autenticacion = window.autenticacion;
        // Carga el carrito guardado en localStorage
        this.cargarCarrito();
        // Actualiza el contador de productos
        this.actualizarContador();
        // Configura los eventos del carrito
        this.configurarEventos();
    }

    // Carga el carrito desde el almacenamiento local del navegador (localStorage)
    cargarCarrito() {
        // Obtiene el carrito guardado como string
        const carritoGuardado = localStorage.getItem('carrito');
        // Convierte el string a array, o usa un array vacío si no existe
        this.carrito = carritoGuardado ? JSON.parse(carritoGuardado) : [];
        // Actualiza el contador de productos en la interfaz
        this.actualizarContador();
    }

    // Guarda el carrito actual en el almacenamiento local
    guardarCarrito() {
        // Convierte el array de carrito a string y lo guarda en localStorage
        localStorage.setItem('carrito', JSON.stringify(this.carrito));
    }

    // Agrega un producto al carrito o incrementa su cantidad si ya existe
    agregarProducto(producto) {
        // Busca si el producto ya está en el carrito por su ID
        const productoExistente = this.carrito.find(p => p.id === producto.id);
        
        if (productoExistente) {
            // Si el producto ya existe, incrementa su cantidad
            productoExistente.cantidad += 1;
        } else {
            // Si no existe, lo agrega al carrito con cantidad 1
            this.carrito.push({...producto, cantidad: 1});
        }
        
        // Guarda los cambios en el almacenamiento local
        this.guardarCarrito();
        // Muestra una notificación al usuario
        this.mostrarNotificacion('✅ Producto agregado al carrito');
        // Actualiza el contador
        this.actualizarContador();
    }

    // Elimina un producto del carrito por su ID
    eliminarProducto(id) {
        // Filtra el array para quitar el producto con el ID especificado
        this.carrito = this.carrito.filter(p => p.id !== id);
        // Guarda los cambios
        this.guardarCarrito();
        // Vuelve a renderizar el carrito para mostrar los cambios
        this.renderizarCarrito();
    }

    // Actualiza la cantidad de un producto en el carrito
    actualizarCantidad(id, cantidad) {
        // Busca el producto en el carrito
        const producto = this.carrito.find(p => p.id === id);
        if (producto) {
            // Asegura que la cantidad sea al menos 1 y la convierte a número entero
            producto.cantidad = Math.max(1, parseInt(cantidad) || 1);
            // Guarda los cambios
            this.guardarCarrito();
            // Actualiza la visualización del carrito
            this.renderizarCarrito();
        }
    }

    // Calcula el total de la compra sumando el precio de todos los productos
    calcularTotal() {
        return this.carrito.reduce((total, item) => {
            // Extrae el valor numérico del precio (eliminando símbolos de moneda)
            const precio = parseFloat((item.precio || '0').replace(/[^0-9.-]+/g, ""));
            // Suma al total el precio del producto multiplicado por su cantidad
            return total + (precio * (item.cantidad || 1));
        }, 0).toLocaleString('es-CL', {style: 'currency', currency: 'CLP'});
    }

    // Actualiza el contador de productos en el ícono del carrito
    actualizarContador() {
        // Obtiene el elemento del contador en el DOM
        const contador = document.getElementById('contador-carrito');
        if (contador) {
            // Calcula el total de productos sumando las cantidades
            const totalItems = this.carrito.reduce((total, item) => total + (item.cantidad || 1), 0);
            // Actualiza el texto del contador (lo oculta si es 0)
            contador.textContent = totalItems > 0 ? totalItems : '';
            // Muestra u oculta el contador según si hay productos
            contador.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    }

    // Muestra una notificación temporal al usuario
    mostrarNotificacion(mensaje) {
        // Crea un nuevo elemento div para la notificación
        const notificacion = document.createElement('div');
        // Asigna la clase CSS para estilizar la notificación
        notificacion.className = 'notificacion-carrito';
        // Establece el mensaje de la notificación
        notificacion.textContent = mensaje;
        // Agrega la notificación al final del body
        document.body.appendChild(notificacion);
        
        // Muestra la notificación con una pequeña animación
        setTimeout(() => notificacion.classList.add('mostrar'), 100);
        // Oculta y elimina la notificación después de 3 segundos
        setTimeout(() => {
            notificacion.classList.remove('mostrar');
            // Espera a que termine la animación para eliminar el elemento
            setTimeout(() => notificacion.remove(), 300);
        }, 3000);
    }

    // Renderiza la lista de productos en el carrito
    renderizarCarrito() {
        // Obtiene los elementos del DOM necesarios
        const listaCarrito = document.getElementById('lista-carrito');
        const totalElemento = document.getElementById('total-carrito');
        
        // Si no existe el elemento del carrito, termina la función
        if (!listaCarrito) return;

        // Si el carrito está vacío, muestra un mensaje
        if (this.carrito.length === 0) {
            listaCarrito.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío</p>';
            if (totalElemento) totalElemento.textContent = '$0';
            return;
        }

        // Genera el HTML para cada producto en el carrito
        listaCarrito.innerHTML = this.carrito.map(item => `
            <div class="item-carrito" data-id="${item.id}">
                <img src="${item.imagen || 'img/placeholder.jpg'}" alt="${item.nombre}" class="imagen-carrito">
                <div class="detalle-item">
                    <h4>${item.nombre}</h4>
                    <p>${item.precio} x ${item.cantidad}</p>
                    <div class="controles-cantidad">
                        <button class="btn-cantidad" data-accion="restar">-</button>
                        <input type="number" min="1" value="${item.cantidad}" class="input-cantidad">
                        <button class="btn-cantidad" data-accion="sumar">+</button>
                    </div>
                </div>
                <button class="btn-eliminar" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        // Actualiza el total
        if (totalElemento) {
            totalElemento.textContent = this.calcularTotal();
        }

        // Configura los eventos de los botones
        this.configurarEventosCarrito();
    }

    // Configura los eventos del carrito
    configurarEventos() {
        // Evento para agregar productos al carrito
        document.addEventListener('click', (e) => {
            const btnAgregar = e.target.closest('.btn-agregar-carrito');
            if (btnAgregar) {
                e.preventDefault();
                const productoElemento = btnAgregar.closest('.producto, .curso, .item-tienda, .producto-item');
                if (productoElemento) {
                    const producto = {
                        id: productoElemento.dataset.id || Date.now().toString(),
                        nombre: this.obtenerTexto(productoElemento, '.nombre-producto, h3, .titulo-producto, .producto-titulo'),
                        precio: this.obtenerTexto(productoElemento, '.precio, .precio-producto, .producto-precio') || '$0',
                        imagen: (productoElemento.querySelector('img') || {}).src || 'img/placeholder.jpg',
                        descripcion: this.obtenerTexto(productoElemento, '.descripcion, p, .producto-descripcion')
                    };
                    this.agregarProducto(producto);
                }
            }
        });

        // Evento para vaciar el carrito
        const btnVaciar = document.getElementById('vaciar-carrito');
        if (btnVaciar) {
            btnVaciar.addEventListener('click', () => {
                if (confirm('¿Estás seguro de vaciar el carrito?')) {
                    this.carrito = [];
                    this.guardarCarrito();
                    this.renderizarCarrito();
                    this.mostrarNotificacion('Carrito vaciado');
                }
            });
        }

        // Evento para el botón de pagar
        const btnPagar = document.getElementById('btn-pagar');
        if (btnPagar) {
            btnPagar.addEventListener('click', () => {
                if (this.carrito.length === 0) {
                    this.mostrarNotificacion('El carrito está vacío');
                    return;
                }
                alert('Redirigiendo al proceso de pago...');
            });
        }

        // Configura los eventos de autenticación si existen los formularios
        this.configurarAutenticacion();
    }

    // Configura los eventos de los elementos del carrito
    configurarEventosCarrito() {
        const listaCarrito = document.getElementById('lista-carrito');
        if (!listaCarrito) return;

        // Eventos para los botones de eliminar
        listaCarrito.querySelectorAll('.btn-eliminar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.eliminarProducto(e.currentTarget.dataset.id);
            });
        });

        // Eventos para los botones de cantidad
        listaCarrito.querySelectorAll('.btn-cantidad').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const accion = e.currentTarget.dataset.accion;
                const itemElemento = e.target.closest('.item-carrito');
                const input = itemElemento.querySelector('.input-cantidad');
                let cantidad = parseInt(input.value) || 1;
                
                if (accion === 'sumar') {
                    cantidad++;
                } else if (accion === 'restar' && cantidad > 1) {
                    cantidad--;
                }
                
                input.value = cantidad;
                this.actualizarCantidad(itemElemento.dataset.id, cantidad);
            });
        });

        // Eventos para los inputs de cantidad
        listaCarrito.querySelectorAll('.input-cantidad').forEach(input => {
            input.addEventListener('change', (e) => {
                const itemElemento = e.target.closest('.item-carrito');
                const cantidad = parseInt(e.target.value) || 1;
                this.actualizarCantidad(itemElemento.dataset.id, cantidad);
            });
        });
    }

    // Configura los eventos de autenticación
    configurarAutenticacion() {
        // Evento para el formulario de registro
        const formularioRegistro = document.getElementById('formulario-registro');
        if (formularioRegistro) {
            formularioRegistro.addEventListener('submit', (e) => {
                e.preventDefault();
                const nombre = formularioRegistro.nombre.value;
                const correo = formularioRegistro.correo.value;
                const contraseña = formularioRegistro.contraseña.value;
                
                const resultado = this.autenticacion.registrar(nombre, correo, contraseña);
                alert(resultado.mensaje);
                
                if (resultado.exito) {
                    window.location.href = 'login.html';
                }
            });
        }

        // Evento para el formulario de inicio de sesión
        const formularioInicioSesion = document.getElementById('formulario-inicio-sesion');
        if (formularioInicioSesion) {
            formularioInicioSesion.addEventListener('submit', (e) => {
                e.preventDefault();
                const correo = formularioInicioSesion.correo.value;
                const contraseña = formularioInicioSesion.contraseña.value;
                
                const resultado = this.autenticacion.iniciarSesion(correo, contraseña);
                alert(resultado.mensaje);
                
                if (resultado.exito) {
                    window.location.href = 'index.html';
                }
            });
        }
    }

    // Función auxiliar para obtener el texto de un elemento del DOM
    obtenerTexto(elemento, selector) {
        const el = elemento.querySelector(selector);
        return el ? el.textContent.trim() : '';
    }
}

// Inicialización del carrito cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.carrito = new Carrito();
    // Renderiza el carrito si estamos en la página del carrito
    if (document.getElementById('lista-carrito')) {
        window.carrito.renderizarCarrito();
    }
});