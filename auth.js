// Función para cerrar sesión
function logout() {
    if (confirm('¿Seguro que quieres cerrar sesión?')) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userName');
        window.location.href = 'login.html';
    }
}

// Agregar botón de logout
document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.container');
    const logoutBtn = document.createElement('button');
    logoutBtn.innerHTML = '🚪 Cerrar Sesión';
    logoutBtn.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #FF6B6B, #FF8E53);
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
        z-index: 1000;
    `;
    logoutBtn.onclick = logout;
    document.body.appendChild(logoutBtn);
});