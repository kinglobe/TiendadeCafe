// Obtener usuarios del localStorage o inicializar array vacío
function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

// Guardar usuarios en localStorage
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Registrar un nuevo usuario
function registerUser(name, email, password) {
    const users = getUsers();
    
    // Verificar si el usuario ya existe
    if (users.some(user => user.email === email)) {
        return { success: false, message: 'El correo electrónico ya está registrado' };
    }
    
    // Validar contraseña (mínimo 6 caracteres)
    if (password.length < 6) {
        return { success: false, message: 'La contraseña debe tener al menos 6 caracteres' };
    }
    
    // Crear nuevo usuario
    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password // En producción, esto debería estar hasheado
    };
    
    users.push(newUser);
    saveUsers(users);
    return { success: true, message: 'Usuario registrado exitosamente' };
}

// Iniciar sesión
function loginUser(email, password) {
    const users = getUsers();
    const user = users.find(user => user.email === email && user.password === password);
    
    if (user) {
        const userData = { 
            id: user.id,
            name: user.name, 
            email: user.email 
        };
        // Guardar datos del usuario en localStorage
        localStorage.setItem('currentUser', JSON.stringify(userData));
        return { success: true, user: userData };
    }
    return { success: false, message: 'Correo o contraseña incorrectos' };
}

// Verificar si hay un usuario logueado
function isAuthenticated() {
    return localStorage.getItem('currentUser') !== null;
}

// Obtener el usuario actual
function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

// Cerrar sesión
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Verificar autenticación en páginas protegidas
function checkAuth() {
    const currentPath = window.location.pathname.split('/').pop();
    const publicPages = ['login.html', 'registro.html', 'index.html'];
    
    if (!isAuthenticated() && !publicPages.includes(currentPath)) {
        window.location.href = 'login.html';
    }
}

// Actualizar la interfaz de usuario según el estado de autenticación
function updateAuthUI() {
    const user = getCurrentUser();
    const loginLink = document.getElementById('loginLink');
    const registerLink = document.getElementById('registerLink');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    const logoutBtn = document.getElementById('logoutBtn');

    if (user) {
        // Usuario logueado
        if (loginLink) loginLink.style.display = 'none';
        if (registerLink) registerLink.style.display = 'none';
        if (userMenu) userMenu.style.display = 'block';
        if (userName) userName.textContent = user.name;
        
        // Agregar evento al botón de cerrar sesión
        if (logoutBtn) {
            logoutBtn.onclick = function(e) {
                e.preventDefault();
                logout();
            };
        }
    } else {
        // Usuario no logueado
        if (loginLink) loginLink.style.display = 'block';
        if (registerLink) registerLink.style.display = 'block';
        if (userMenu) userMenu.style.display = 'none';
    }
}

// Inicializar autenticación al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    updateAuthUI();
});
