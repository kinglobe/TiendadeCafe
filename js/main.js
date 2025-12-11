// Función para el menú móvil
function toggleMenu() {
    const nav = document.querySelector('nav');
    nav.classList.toggle('active');
}

// Efecto de desplazamiento suave para los enlaces
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Mostrar/ocultar botón de ir arriba
window.addEventListener('scroll', function() {
    const goTopBtn = document.querySelector('.go-top');
    if (window.pageYOffset > 300) {
        goTopBtn.classList.add('show');
    } else {
        goTopBtn.classList.remove('show');
    }
});

// Inicialización de funcionalidades cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sitio cargado correctamente');
    
    // Botón Ver Productos - Desplaza suavemente a la sección de categorías
    const verProductosBtn = document.getElementById('ver-productos');
    if (verProductosBtn) {
        verProductosBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const categoriasSection = document.querySelector('.categorias-destacadas');
            if (categoriasSection) {
                categoriasSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Funcionalidad del carrito
    const carritoBtn = document.querySelector('a.carrito');
    if (carritoBtn) {
        carritoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Funcionalidad del carrito en desarrollo. ¡Próximamente podrás ver tus productos seleccionados!');
        });
    }
    
    // Añadir al carrito
    document.querySelectorAll('.producto button').forEach(button => {
        button.addEventListener('click', function() {
            const producto = this.parentElement;
            const nombre = producto.querySelector('p').textContent;
            const precio = nombre.split(' - ')[1];
            alert(`¡Producto añadido al carrito!\n${nombre}`);
        });
    });
});
