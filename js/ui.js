// cosas de la interfaz

// cerrar carrito
function closeBtn(){
    document.getElementById("productos-id").style.display = "none";
}

// mostrar carrito
function showCart(x){
    document.getElementById("productos-id").style.display = "block";
}

// cosas de la interfaz

// cerrar carrito
function closeBtn(){
    document.getElementById("productos-id").style.display = "none";
}

// mostrar carrito
function showCart(){
    document.getElementById("productos-id").style.display = "block";
}

// cerrar alerta personalizada (mantener para compatibilidad)
function closeAlert() {
    const ventana = document.getElementById('customAlert');
    const contenidoAlerta = document.querySelector('.alert-content');
    
    // ocultar ventana
    ventana.style.display = 'none';
    
    // limpiar botones de confirmacion si existen
    const botonesConfirm = contenidoAlerta.querySelectorAll('.confirm-buttons');
    for (let i = 0; i < botonesConfirm.length; i++) {
        botonesConfirm[i].remove();
    }
    
    // mostrar boton original
    const botonOriginal = document.querySelector('.alert-btn:not(.confirm):not(.cancel)');
    if (botonOriginal) {
        botonOriginal.style.display = 'inline-block';
    }
}

// inicializar cuando carga todo
document.addEventListener('DOMContentLoaded', function() {
    
    // funciones globales para usar en consola (debug)
    window.verProductos = function() {
        console.log('Productos:', productos);
    };
    
    window.verCarrito = function() {
        console.log('Carrito:', perfumes);
        console.log('Total:', total);
        console.log('Cantidad:', cantidad);
    };
    
    // funcion para borrar todo (usar en consola)
    window.limpiarTodo = function() {
        limpiarStorage();
        location.reload();
    };
});

// inicializar cuando el DOM este listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', empezar);
} else {
    empezar();
}

// cerrar alertas
function closeAlert() {
    document.getElementById('customAlert').style.display = 'none';
    
    // limpiar botones de confirmacion si existen
    const contenedorBotones = document.querySelector('.confirm-buttons');
    if (contenedorBotones) {
        contenedorBotones.remove();
    }
    
    // mostrar boton original
    const botonOriginal = document.querySelector('.alert-btn:not(.confirm):not(.cancel)');
    if (botonOriginal) {
        botonOriginal.style.display = 'inline-block';
    }
}

// inicializar cuando carga todo
function inicializarUI() {
    // cerrar alerta si haces click afuera
    window.onclick = function(event) {
        const alertModal = document.getElementById('customAlert');
        
        if (event.target === alertModal) {
            closeAlert();
        }
    }
    
    // hacer showAlert global
    window.showAlert = showAlert;
    
    // funcion para borrar todo (usar en consola)
    window.limpiarTodo = function() {
        localStorage.clear();
        location.reload();
    };
}

// inicializar cuando el DOM este listo
document.addEventListener('DOMContentLoaded', inicializarUI);
