// Función para cargar el header
function loadHeader() {
    const header = document.createElement('header');
    header.innerHTML = `
        <h1><a href="index.html">Café de Especialidad</a></h1>
        <nav>
            <a href="login.html">Login</a> 
            <a href="registre.html">Registro</a> 
            <a href="cafeteras.html">Cafeteras</a> 
            <a href="granos.html">Granos</a> 
            <a href="molido.html">Café Molido</a> 
            <a href="#" class="carrito">Carrito</a>
        </nav>
    `;
    document.body.insertBefore(header, document.body.firstChild);
}

// Función para cargar el footer
function loadFooter() {
    const footer = document.createElement('footer');
    footer.innerHTML = `
        <div class="footer-content">
            <div class="footer-section">
                <h3>Contacto</h3>
                <p>Email: info@cafeespecial.com</p>
                <p>Tel: +54 9 11 1234-5678</p>
            </div>
            <div class="footer-section">
                <h3>Síguenos</h3>
                <div class="social-links">
                    <a href="#" class="social-icon">FB</a>
                    <a href="#" class="social-icon">IG</a>
                    <a href="#" class="social-icon">TW</a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2025 Café de Especialidad - Todos los derechos reservados</p>
        </div>
    `;
    document.body.appendChild(footer);

    // Agregar botón de ir arriba
    const goTopBtn = document.createElement('a');
    goTopBtn.href = '#';
    goTopBtn.className = 'go-top';
    goTopBtn.innerHTML = '&uarr;';
    document.body.appendChild(goTopBtn);
}

// Cargar header y footer cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    loadHeader();
    loadFooter();
    
    // Resaltar la página actual en la navegación
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage === 'index.html' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
});
