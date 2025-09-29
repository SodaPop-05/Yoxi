const contenedorPrincipal = document.getElementById('contenedor-principal');
const carritos = document.querySelectorAll('.carrito-contenedor');
const mensajeInicial = document.getElementById('mensaje-inicial');
let carritosRevelados = false;

function revelarCarritos() {
    if (carritosRevelados) return; 

    mensajeInicial.style.opacity = '0';
    setTimeout(() => {
        mensajeInicial.style.display = 'none';
    }, 500);

    carritos.forEach((carrito, index) => {
        setTimeout(() => {
            carrito.classList.add('carrito-visible');
        }, index * 300);
    });

    carritosRevelados = true;
    
    setTimeout(() => {
        carritos.forEach(carrito => {
            carrito.addEventListener('click', revelarTarjeta);
        });
        
        contenedorPrincipal.removeEventListener('click', revelarCarritos);
    }, 1000); 
}

function revelarTarjeta(event) {
    const carritoTocado = event.currentTarget; 
    
    const isCurrentlyVisible = carritoTocado.classList.contains('tarjeta-visible');

    carritos.forEach(carrito => {
        carrito.classList.remove('tarjeta-visible');
    });

    if (!isCurrentlyVisible) {
        carritoTocado.classList.add('tarjeta-visible');
    }
}

contenedorPrincipal.addEventListener('click', revelarCarritos);