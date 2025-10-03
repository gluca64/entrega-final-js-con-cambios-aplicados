//variables del carrito
const todosLosProductos = document.querySelector('.productos');
const contenedorCarrito = document.querySelector('.card-items');
const precioTotal = document.querySelector('.price-total')
const cantidadProducto = document.querySelector('.count-product');

let perfumes = [];
let total = 0;
let cantidad = 0;

//empezar todo
empezar();

function empezar(){
    // cargar productos primero
    cargarProductos();
    
    // cargar datos guardados
    cargarCarrito();
    
    // eventos
    todosLosProductos.addEventListener('click', agregarPerfume);
    contenedorCarrito.addEventListener('click', quitarPerfume);
    
    // eventos de los botones del header
    document.getElementById('cart-icon').addEventListener('click', showCart);
    document.getElementById('close-btn').addEventListener('click', closeBtn);
    document.getElementById('btn-limpiar').addEventListener('click', limpiarTodoElCarrito);
    document.getElementById('btn-finalizar').addEventListener('click', finalizarCompra);
    document.getElementById('alert-btn').addEventListener('click', closeAlert);
}

// agregar perfume
function agregarPerfume(e){
    e.preventDefault();
    if (e.target.classList.contains('btn-agregar-cart')) {
        // limite de productos
        if (cantidad >= 10) {
            Swal.fire({
                icon: 'error',
                title: 'Carrito Lleno',
                text: 'Has alcanzado el limite de productos',
                confirmButtonColor: '#667eea'
            });
            return;
        }
        
        const idProducto = e.target.getAttribute('data-id');
        const cantidadInput = document.getElementById('cantidad-' + idProducto);
        const cantidadDeseada = parseInt(cantidadInput.value) || 1;
        
        // validar cantidad
        if (cantidadDeseada <= 0 || cantidadDeseada > 5) {
            Swal.fire({
                icon: 'warning',
                title: 'Cantidad no válida',
                text: 'La cantidad debe ser entre 1 y 5',
                confirmButtonColor: '#667eea'
            });
            cantidadInput.value = 1;
            return;
        }
        
        const producto = buscarProducto(idProducto);
        
        if (!producto) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Producto no encontrado',
                confirmButtonColor: '#667eea'
            });
            return;
        }
        
        if (!verificarStock(idProducto)) {
            Swal.fire({
                icon: 'error',
                title: 'Sin Stock',
                text: 'No hay suficiente stock disponible',
                confirmButtonColor: '#667eea'
            });
            return;
        }
        
        // agregar todo
        for (let i = 0; i < cantidadDeseada; i++) {
            agregarAlCarrito(producto);
        }
        
        // resetear input
        cantidadInput.value = 1;
    }
}

// quitar perfume
function quitarPerfume(e) {
    if (e.target.classList.contains('delete-product')) {
        const id = e.target.getAttribute('data-id');
        eliminarProducto(id);
    }
    
    // botones + y -
    if (e.target.classList.contains('increase-qty')) {
        const id = e.target.getAttribute('data-id');
        aumentarCantidad(id);
    }
    
    if (e.target.classList.contains('decrease-qty')) {
        const id = e.target.getAttribute('data-id');
        disminuirCantidad(id);
    }
}

// agregar al carrito
function agregarAlCarrito(producto) {
    // ver si ya existe
    let productoExistente = null;
    for (let i = 0; i < perfumes.length; i++) {
        if (perfumes[i].id === producto.id) {
            productoExistente = perfumes[i];
            break;
        }
    }
    
    if (productoExistente) {
        productoExistente.cantidad = productoExistente.cantidad + 1;
    } else {
        perfumes.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1,
            imagen: producto.imagen
        });
    }
    
    // actualizar todo
    calcularTotales();
    mostrarCarrito();
    guardarCarrito();
}

// calcular totales
function calcularTotales() {
    total = 0;
    cantidad = 0;
    
    for (let i = 0; i < perfumes.length; i++) {
        total += perfumes[i].precio * perfumes[i].cantidad;
        cantidad += perfumes[i].cantidad;
    }
}

// sacar producto
function eliminarProducto(id) {
    let nombreEliminado = '';
    
    for(let i = 0; i < perfumes.length; i++){
        if (perfumes[i].id == id) {
            nombreEliminado = perfumes[i].nombre;
            perfumes.splice(i, 1);
            break;
        }
    }
    
    // si esta vacio
    if (perfumes.length === 0) {
        total = 0;
        cantidad = 0;
        precioTotal.innerHTML = '0';
        cantidadProducto.innerHTML = 0;
    }
    
    calcularTotales();
    mostrarCarrito();
    guardarCarrito();
}

// sumar cantidad
function aumentarCantidad(id) {
    for(let i = 0; i < perfumes.length; i++){
        if (perfumes[i].id == id) {
            perfumes[i].cantidad = perfumes[i].cantidad + 1;
            break;
        }
    }
    calcularTotales();
    mostrarCarrito();
    guardarCarrito();
}

// restar cantidad
function disminuirCantidad(id) {
    for(let i = 0; i < perfumes.length; i++){
        if (perfumes[i].id == id) {
            if (perfumes[i].cantidad > 1) {
                perfumes[i].cantidad = perfumes[i].cantidad - 1;
            } else {
                eliminarProducto(id);
                return;
            }
            break;
        }
    }
    calcularTotales();
    mostrarCarrito();
    guardarCarrito();
}

// mostrar carrito
function mostrarCarrito(){
    limpiarCarrito();
    
    // calcular de nuevo
    calcularTotales();
    
    for(let i = 0; i < perfumes.length; i++){
        const perfume = perfumes[i];
        
        // revisar que tenga imagen
        if (!perfume.imagen) {
            const productoCompleto = buscarProducto(perfume.id);
            if (productoCompleto) {
                perfume.imagen = productoCompleto.imagen;
            }
        }
        
        const fila = document.createElement('div');
        fila.classList.add('item');
        
        // crear contenido
        const imagenSrc = perfume.imagen || './images/perfumes/default.jpg';
        let contenidoHTML = '<div class="item-image">';
        contenidoHTML += '<img src="' + imagenSrc + '" alt="' + perfume.nombre + '">';
        contenidoHTML += '</div>';
        contenidoHTML += '<div class="item-content">';
        contenidoHTML += '<h5>' + perfume.nombre + '</h5>';
        contenidoHTML += '<div class="item-price">$' + perfume.precio.toLocaleString('es-CL') + ' c/u</div>';
        contenidoHTML += '</div>';
        contenidoHTML += '<div class="quantity-controls">';
        contenidoHTML += '<div class="quantity-row">';
        contenidoHTML += '<button class="decrease-qty" data-id="' + perfume.id + '">-</button>';
        contenidoHTML += '<span class="quantity-display">' + perfume.cantidad + '</span>';
        contenidoHTML += '<button class="increase-qty" data-id="' + perfume.id + '">+</button>';
        contenidoHTML += '</div>';
        contenidoHTML += '<div class="delete-product" data-id="' + perfume.id + '">🗑️ Eliminar</div>';
        contenidoHTML += '</div>';
        
        fila.innerHTML = contenidoHTML;
        contenedorCarrito.appendChild(fila);
    }
    precioTotal.innerHTML = total.toLocaleString('es-CL');
    cantidadProducto.innerHTML = cantidad;
}

// limpiar carrito
function limpiarCarrito(){
    contenedorCarrito.innerHTML = '';
}

// borrar todo el carrito
function limpiarTodoElCarrito() {
    perfumes = [];
    total = 0;
    cantidad = 0;
    
    limpiarCarrito();
    precioTotal.innerHTML = '0';
    cantidadProducto.innerHTML = 0;
    
    limpiarStorage();
}

// info del carrito
function mostrarReporte() {
    return {
        perfumes: perfumes,
        total: total,
        cantidad: cantidad
    };
}

// finalizar compra
function finalizarCompra() {
    if (perfumes.length === 0) {
        Swal.fire({
            icon: 'warning',
            title: 'Carrito Vacío',
            text: 'Agrega productos antes de comprar',
            confirmButtonColor: '#667eea'
        });
        return;
    }
    
    const totalFormateado = total.toLocaleString('es-CL');
    
    // usar sweetalert para confirmacion
    Swal.fire({
        title: '¿Confirmar compra?',
        text: `Total a pagar: $${totalFormateado}`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#667eea',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, comprar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            procesarCompra(totalFormateado);
        }
    });
}

// procesar compra confirmada
function procesarCompra(totalFormateado) {
    // primero limpiar carrito y cerrar
    limpiarTodoElCarrito();
    closeBtn();
    
    // luego mostrar confirmacion de compra exitosa
    setTimeout(() => {
        Swal.fire({
            icon: 'success',
            title: 'Compra Exitosa!',
            text: `Gracias por tu compra de $${totalFormateado}`,
            confirmButtonColor: '#667eea'
        });
    }, 300);
}

