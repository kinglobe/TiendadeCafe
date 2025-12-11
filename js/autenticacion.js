// Obtener usuarios del sessionStorage o inicializar array vacío
function getUsers() {
    return JSON.parse(sessionStorage.getItem('users')) || [];
}

// Guardar usuarios en sessionStorage
function saveUsers(users) {
    sessionStorage.setItem('users', JSON.stringify(users));
}

// Registrar un nuevo usuario
function registerUser(name, email, password) {
    const users = getUsers();
    
    // Verificar si el usuario ya existe
    if (users.some(user => user.email === email)) {
        return false;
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
    return true;
}

// Iniciar sesión
function loginUser(email, password) {
    const users = getUsers();
    const user = users.find(user => user.email === email && user.password === password);
    return user ? { name: user.name, email: user.email } : null;
}

// Verificar si hay un usuario logueado
function isAuthenticated() {
    return sessionStorage.getItem('currentUser') !== null;
}

// Obtener el usuario actual
function getCurrentUser() {
    const user = sessionStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

// Cerrar sesión
function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Verificar autenticación en páginas protegidas
function checkAuth() {
    const currentPage = window.location.pathname.split('/').pop();
    const publicPages = ['login.html', 'registro.html', 'index.html', ''];
    
    if (!isAuthenticated() && !publicPages.includes(currentPage)) {
        window.location.href = 'login.html';
    }
    
    // Actualizar la interfaz según el estado de autenticación
    updateAuthUI();
}

// Actualizar la interfaz de usuario según el estado de autenticación
function updateAuthUI() {
    const user = getCurrentUser();
    const loginLink = document.querySelector('a[href="login.html"]');
    const registerLink = document.querySelector('a[href="registro.html"]');
    const logoutBtn = document.getElementById('logoutBtn');
    const userInfo = document.getElementById('userInfo');
    
    if (user) {
        // Si hay un usuario logueado
        if (loginLink) loginLink.style.display = 'none';
        if (registerLink) registerLink.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
        if (userInfo) {
            userInfo.style.display = 'inline-block';
            const userNameElement = userInfo.querySelector('span');
            if (userNameElement) {
                userNameElement.textContent = user.name;
            }
        }
    } else {
        // Si no hay usuario logueado
        if (loginLink) loginLink.style.display = 'inline-block';
        if (registerLink) registerLink.style.display = 'inline-block';
        if (logoutBtn) logoutBtn.style.display = 'none';
        if (userInfo) userInfo.style.display = 'none';
    }
}
