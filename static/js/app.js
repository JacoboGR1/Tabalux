// Tabalux S.A.S. - Main Application JavaScript
// Funcionalidad para interactividad de la aplicación

document.addEventListener('DOMContentLoaded', function() {
    console.log('Tabalux S.A.S. - Application Loaded');
    
    // Inicializar componentes
    initializeNavigation();
    initializeFormValidation();
    initializeNotifications();
    initializeSearch();
    initializeModals();
});

// ============================================
// NAVEGACIÓN
// ============================================
function initializeNavigation() {
    // Resaltar página activa en el menú
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('nav a[href]');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
    
    // Mobile menu toggle (si se implementa)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
}

function toggleMobileMenu() {
    const sidebar = document.querySelector('nav');
    if (sidebar) {
        sidebar.classList.toggle('hidden');
    }
}

// ============================================
// VALIDACIÓN DE FORMULARIOS
// ============================================
function initializeFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
            }
        });
        
        // Validación en tiempo real
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    let isValid = true;
    let errorMessage = '';
    
    // Validación de campo requerido
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Este campo es requerido';
    }
    
    // Validación de email
    if (fieldType === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Email inválido';
        }
    }
    
    // Mostrar/ocultar error
    showFieldError(field, isValid, errorMessage);
    
    return isValid;
}

function showFieldError(field, isValid, message) {
    // Remover error previo
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    if (!isValid) {
        // Agregar clases de error
        field.classList.add('border-error', 'bg-error-container/10');
        field.classList.remove('border-outline-variant');
        
        // Crear mensaje de error
        const errorDiv = document.createElement('p');
        errorDiv.className = 'field-error font-label-sm text-label-sm text-error flex items-center gap-xs mt-xs';
        errorDiv.textContent = message;
        field.parentElement.appendChild(errorDiv);
    } else {
        // Remover clases de error
        field.classList.remove('border-error', 'bg-error-container/10');
        field.classList.add('border-outline-variant');
    }
}

// ============================================
// NOTIFICACIONES
// ============================================
function initializeNotifications() {
    // Marcar notificaciones como leídas
    const notificationBtns = document.querySelectorAll('[data-notification]');
    
    notificationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const badge = this.querySelector('.notification-badge');
            if (badge) {
                badge.classList.add('hidden');
            }
        });
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-md rounded-xl shadow-lg border max-w-md animate-slide-in`;
    
    // Estilos según tipo
    const styles = {
        success: 'bg-surface-container-lowest border-primary text-on-surface',
        error: 'bg-error-container border-error text-on-error-container',
        warning: 'bg-tertiary-fixed border-tertiary text-on-tertiary-fixed',
        info: 'bg-secondary-container border-secondary text-on-secondary-container'
    };
    
    notification.className += ` ${styles[type] || styles.info}`;
    notification.innerHTML = `
        <div class="flex items-start gap-sm">
            <span class="material-symbols-outlined">${getNotificationIcon(type)}</span>
            <p class="flex-1 text-body-sm font-body-sm">${message}</p>
            <button onclick="this.parentElement.parentElement.remove()" class="text-outline hover:text-on-surface">
                <span class="material-symbols-outlined text-[18px]">close</span>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remover después de 5 segundos
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check_circle',
        error: 'error',
        warning: 'warning',
        info: 'info'
    };
    return icons[type] || icons.info;
}

// ============================================
// BÚSQUEDA
// ============================================
function initializeSearch() {
    const searchInputs = document.querySelectorAll('input[type="text"][placeholder*="Search"], input[type="text"][placeholder*="search"]');
    
    searchInputs.forEach(input => {
        let searchTimeout;
        
        input.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            
            searchTimeout = setTimeout(() => {
                performSearch(this.value);
            }, 300); // Debounce de 300ms
        });
    });
}

function performSearch(query) {
    if (query.length < 2) return;
    
    console.log('Searching for:', query);
    // Aquí se implementaría la llamada a la API de búsqueda
    // fetch(`/api/search?q=${encodeURIComponent(query)}`)
}

// ============================================
// MODALES
// ============================================
function initializeModals() {
    // Cerrar modales al hacer click fuera
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-backdrop')) {
            closeModal(e.target.closest('.modal'));
        }
    });
    
    // Cerrar modales con ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal:not(.hidden)');
            if (openModal) {
                closeModal(openModal);
            }
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modal) {
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// ============================================
// UTILIDADES
// ============================================

// Formatear fechas
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-CO', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Copiar al portapapeles
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copiado al portapapeles', 'success');
    }).catch(err => {
        console.error('Error al copiar:', err);
        showNotification('Error al copiar', 'error');
    });
}

// Confirmar acción
function confirmAction(message, callback) {
    if (confirm(message)) {
        callback();
    }
}

// ============================================
// EXPORTAR FUNCIONES GLOBALES
// ============================================
window.Tabalux = {
    showNotification,
    openModal,
    closeModal,
    copyToClipboard,
    confirmAction,
    formatDate
};

// Alias para compatibilidad
window.TicketPro = window.Tabalux;

// Made with Bob
