// Tabalux SAS - Sidebar Navigation
// SIMPLIFICADO - Solo maneja logout y ocultar botón crear ticket

document.addEventListener('DOMContentLoaded', function() {
    console.log('Tabalux SAS - Sidebar Navigation Loaded (Simplified)');
    
    initializeLogoutButton();
    initializeCreateTicketButton();
});

// ============================================
// INICIALIZAR BOTÓN LOGOUT
// ============================================
function initializeLogoutButton() {
    // Buscar el botón de logout
    const logoutLinks = document.querySelectorAll('a');
    
    logoutLinks.forEach(link => {
        const linkText = link.textContent.trim().toLowerCase();
        const icon = link.querySelector('.material-symbols-outlined');
        const iconText = icon ? icon.textContent.trim() : '';
        
        // Solo manejar logout
        if (linkText.includes('log out') || linkText.includes('cerrar sesión') || iconText === 'logout') {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
                    window.location.href = '/logout';
                }
            });
        }
    });
}

// ============================================
// BOTÓN CREATE NEW TICKET
// ============================================
function initializeCreateTicketButton() {
    const createButtons = document.querySelectorAll('button');
    
    createButtons.forEach(button => {
        const buttonText = button.textContent.trim().toLowerCase();
        
        if (buttonText.includes('create new ticket') || buttonText.includes('crear nuevo ticket')) {
            // Si estamos en el dashboard del consultor o ejecutivo, OCULTAR el botón
            if (window.location.pathname.includes('/dashboard/consultor') || 
                window.location.pathname.includes('/dashboard/ejecutivo')) {
                button.style.display = 'none';
                console.log('Botón "Create New Ticket" ocultado para consultor/ejecutivo');
            }
            // Si estamos en el portal del cliente, hacer scroll al formulario
            else if (window.location.pathname.includes('/cliente/')) {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    const form = document.querySelector('form');
                    if (form) {
                        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        window.Tabalux.showNotification('Completa el formulario para crear un ticket', 'info');
                    }
                });
            }
        }
    });
}

console.log('Sidebar Navigation: Event listeners configurados');

// Made with Bob
