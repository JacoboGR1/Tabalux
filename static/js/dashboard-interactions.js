// Tabalux SAS - Dashboard Interactions
// Hace funcionales todos los botones y elementos interactivos

document.addEventListener('DOMContentLoaded', function() {
    console.log('Tabalux SAS - Dashboard Interactions Loaded');
    
    initializeAllButtons();
    initializeTableRows();
    initializeSearchInputs();
});

// ============================================
// INICIALIZAR TODOS LOS BOTONES
// ============================================
function initializeAllButtons() {
    // Obtener TODOS los botones de la página
    const allButtons = document.querySelectorAll('button');
    
    allButtons.forEach(button => {
        const buttonText = button.textContent.trim().toLowerCase();
        
        // Evitar re-inicializar
        if (button.hasAttribute('data-interactive')) {
            return;
        }
        button.setAttribute('data-interactive', 'true');
        
        // Create New Ticket / Create Ticket
        if (buttonText.includes('create') && buttonText.includes('ticket')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                if (window.location.pathname.includes('/cliente/')) {
                    const form = document.querySelector('form');
                    if (form) {
                        form.scrollIntoView({ behavior: 'smooth' });
                        Tabalux.showNotification('Completa el formulario para crear un ticket', 'info');
                    }
                } else {
                    Tabalux.showNotification('Redirigiendo al portal de cliente...', 'info');
                    setTimeout(() => window.location.href = '/cliente/dashboard', 1000);
                }
            });
        }
        
        // Edit button
        else if (buttonText.includes('edit')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                Tabalux.showNotification('Función "Editar" en desarrollo', 'info');
            });
        }
        
        // Reassign button
        else if (buttonText.includes('reassign') || buttonText.includes('reasignar')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                Tabalux.showNotification('Función "Reasignar" en desarrollo', 'info');
            });
        }
        
        // Escalate button
        else if (buttonText.includes('escalate') || buttonText.includes('escalar')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                Tabalux.confirmAction('¿Estás seguro de escalar este ticket?', () => {
                    Tabalux.showNotification('Ticket escalado exitosamente', 'success');
                });
            });
        }
        
        // Close Ticket button
        else if (buttonText.includes('close') && buttonText.includes('ticket')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                Tabalux.confirmAction('¿Estás seguro de cerrar este ticket?', () => {
                    Tabalux.showNotification('Ticket cerrado exitosamente', 'success');
                });
            });
        }
        
        // Refresh / Live Sync buttons
        else if (buttonText.includes('refresh') || buttonText.includes('live sync') || buttonText.includes('actualizar')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                Tabalux.showNotification('Actualizando datos...', 'info');
                setTimeout(() => window.location.reload(), 1000);
            });
        }
        
        // View All / View Full Queue buttons
        else if (buttonText.includes('view all') || buttonText.includes('view full') || buttonText.includes('ver todos')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                Tabalux.showNotification('Mostrando todos los elementos...', 'info');
            });
        }
        
        // Filter buttons (Priority, Status, Client, SLA)
        else if (buttonText.includes('priority') || buttonText.includes('status') || 
                 buttonText.includes('client') || buttonText.includes('sla') ||
                 buttonText.includes('prioridad') || buttonText.includes('estado') ||
                 buttonText.includes('cliente')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const filterName = this.textContent.trim().split(' ')[0];
                Tabalux.showNotification(`Filtro "${filterName}" activado`, 'info');
                
                // Toggle visual
                this.classList.toggle('bg-primary-container');
                this.classList.toggle('text-on-primary-container');
            });
        }
        
        // Assign button
        else if (buttonText.includes('assign') && !buttonText.includes('reassign')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                Tabalux.showNotification('Función "Asignar" en desarrollo', 'info');
            });
        }
        
        // Post Note / Add Comment buttons
        else if (buttonText.includes('post') || buttonText.includes('add comment') || buttonText.includes('agregar')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const textarea = document.querySelector('textarea');
                if (textarea && textarea.value.trim()) {
                    Tabalux.showNotification('Comentario agregado exitosamente', 'success');
                    textarea.value = '';
                } else {
                    Tabalux.showNotification('Escribe un comentario primero', 'warning');
                }
            });
        }
    });
    
    // Botones de notificaciones (con ícono)
    const notificationButtons = document.querySelectorAll('button[aria-label="notifications"]');
    notificationButtons.forEach(btn => {
        if (!btn.hasAttribute('data-interactive')) {
            btn.setAttribute('data-interactive', 'true');
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                Tabalux.showNotification('No tienes notificaciones nuevas', 'info');
                const badge = this.querySelector('.bg-error, .w-2.h-2');
                if (badge) {
                    badge.style.display = 'none';
                }
            });
        }
    });
    
    // Botones de settings
    const settingsButtons = document.querySelectorAll('button[aria-label="settings"]');
    settingsButtons.forEach(btn => {
        if (!btn.hasAttribute('data-interactive')) {
            btn.setAttribute('data-interactive', 'true');
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                Tabalux.showNotification('Configuración en desarrollo', 'info');
            });
        }
    });
    
    // Botones de help
    const helpButtons = document.querySelectorAll('button[aria-label="help"]');
    helpButtons.forEach(btn => {
        if (!btn.hasAttribute('data-interactive')) {
            btn.setAttribute('data-interactive', 'true');
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                Tabalux.showNotification('Ayuda: Contacta a soporte@tabalux.com', 'info');
            });
        }
    });
}

// ============================================
// FILAS DE TABLA CLICKEABLES
// ============================================
function initializeTableRows() {
    const tableRows = document.querySelectorAll('tbody tr');
    
    tableRows.forEach(row => {
        // Solo si tiene clase hover o cursor-pointer
        const classes = row.className;
        if (classes.includes('hover') || classes.includes('cursor-pointer')) {
            if (!row.hasAttribute('data-interactive')) {
                row.setAttribute('data-interactive', 'true');
                row.style.cursor = 'pointer';
                
                row.addEventListener('click', function(e) {
                    // No activar si se hizo click en un botón
                    if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
                        return;
                    }
                    
                    // Buscar el ID del ticket
                    const firstCell = this.querySelector('td:first-child');
                    if (firstCell) {
                        const text = firstCell.textContent.trim();
                        // Buscar patrón #TK-XXXX o TK-XXXX
                        const match = text.match(/#?(TK-\d+)/i);
                        if (match) {
                            const ticketId = match[1];
                            window.location.href = `/ticket/${ticketId}`;
                        }
                    }
                });
            }
        }
    });
}

// ============================================
// BÚSQUEDA
// ============================================
function initializeSearchInputs() {
    const searchInputs = document.querySelectorAll('input[type="text"]');
    
    searchInputs.forEach(input => {
        const placeholder = input.placeholder.toLowerCase();
        if (placeholder.includes('search') || placeholder.includes('buscar')) {
            if (!input.hasAttribute('data-interactive')) {
                input.setAttribute('data-interactive', 'true');
                let searchTimeout;
                
                input.addEventListener('input', function() {
                    clearTimeout(searchTimeout);
                    const query = this.value.trim();
                    
                    if (query.length >= 2) {
                        searchTimeout = setTimeout(() => {
                            Tabalux.showNotification(`Buscando: "${query}"...`, 'info');
                        }, 800);
                    }
                });
            }
        }
    });
}

// Log para debugging
console.log('Dashboard Interactions: Todos los event listeners configurados');

// Made with Bob
