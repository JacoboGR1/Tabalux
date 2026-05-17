// Dashboard del Consultor - Funcionalidad Interactiva
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== DATOS DE EJEMPLO ====================
    const allTickets = [
        { id: '#TK-8902', subject: 'Database Connection Timeout', client: 'Acme Corp', priority: 'High', status: 'In Progress' },
        { id: '#TK-8905', subject: 'SSO Integration Failure', client: 'Global Tech', priority: 'Medium', status: 'Pending' },
        { id: '#TK-8911', subject: 'Update API Documentation', client: 'Internal', priority: 'Low', status: 'Assigned' },
        { id: '#TK-8914', subject: 'Dashboard Rendering Issue', client: 'Stark Ind.', priority: 'High', status: 'In Progress' },
        { id: '#TK-8920', subject: 'Email Notification Bug', client: 'Acme Corp', priority: 'Medium', status: 'Pending' },
        { id: '#TK-8925', subject: 'Performance Optimization', client: 'Global Tech', priority: 'Low', status: 'Assigned' },
        { id: '#TK-8930', subject: 'Security Patch Required', client: 'Stark Ind.', priority: 'High', status: 'In Progress' },
        { id: '#TK-8935', subject: 'UI/UX Improvements', client: 'Internal', priority: 'Low', status: 'Pending' },
        { id: '#TK-8940', subject: 'API Rate Limiting', client: 'Acme Corp', priority: 'Medium', status: 'In Progress' },
        { id: '#TK-8945', subject: 'Data Migration Issue', client: 'Global Tech', priority: 'High', status: 'Assigned' },
        { id: '#TK-8950', subject: 'Mobile App Crash', client: 'Stark Ind.', priority: 'High', status: 'In Progress' },
        { id: '#TK-8955', subject: 'Feature Request Review', client: 'Internal', priority: 'Low', status: 'Pending' },
    ];

    let currentPage = 1;
    const itemsPerPage = 4;
    let filteredTickets = [...allTickets];
    let activeFilters = {
        priority: 'all',
        status: 'all',
        client: 'all',
        sla: 'all'
    };

    // ==================== FILTROS ====================
    
    // Crear dropdowns para los filtros
    const filterButtons = document.querySelectorAll('.flex.items-center.gap-xs.px-3.py-1\\.5.rounded-full');
    
    filterButtons.forEach((button, index) => {
        const filterType = ['priority', 'status', 'client', 'sla'][index];
        if (!filterType) return;
        
        button.style.position = 'relative';
        button.style.cursor = 'pointer';
        
        // Crear dropdown
        const dropdown = document.createElement('div');
        dropdown.className = 'absolute top-full left-0 mt-2 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-lg z-50 min-w-[160px] hidden';
        dropdown.style.maxHeight = '300px';
        dropdown.style.overflowY = 'auto';
        
        // Opciones según el tipo de filtro
        let options = [];
        if (filterType === 'priority') {
            options = ['All', 'High', 'Medium', 'Low'];
        } else if (filterType === 'status') {
            options = ['All', 'In Progress', 'Pending', 'Assigned'];
        } else if (filterType === 'client') {
            options = ['All', 'Acme Corp', 'Global Tech', 'Stark Ind.', 'Internal'];
        } else if (filterType === 'sla') {
            options = ['All', 'At Risk', 'On Track', 'Breached'];
        }
        
        options.forEach(option => {
            const optionEl = document.createElement('div');
            optionEl.className = 'px-4 py-2 text-body-sm hover:bg-surface-container-low cursor-pointer transition-colors';
            optionEl.textContent = option;
            optionEl.addEventListener('click', (e) => {
                e.stopPropagation();
                activeFilters[filterType] = option.toLowerCase();
                applyFilters();
                dropdown.classList.add('hidden');
                
                // Actualizar texto del botón
                const buttonText = button.childNodes[0];
                if (option === 'All') {
                    buttonText.textContent = filterType.charAt(0).toUpperCase() + filterType.slice(1) + ' ';
                } else {
                    buttonText.textContent = option + ' ';
                }
            });
            dropdown.appendChild(optionEl);
        });
        
        button.appendChild(dropdown);
        
        // Toggle dropdown
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            // Cerrar otros dropdowns
            document.querySelectorAll('.absolute.top-full').forEach(d => {
                if (d !== dropdown) d.classList.add('hidden');
            });
            dropdown.classList.toggle('hidden');
        });
    });
    
    // Cerrar dropdowns al hacer click fuera
    document.addEventListener('click', () => {
        document.querySelectorAll('.absolute.top-full').forEach(d => {
            d.classList.add('hidden');
        });
    });
    
    // ==================== APLICAR FILTROS ====================
    function applyFilters() {
        filteredTickets = allTickets.filter(ticket => {
            const matchesPriority = activeFilters.priority === 'all' || ticket.priority.toLowerCase() === activeFilters.priority;
            const matchesStatus = activeFilters.status === 'all' || ticket.status.toLowerCase() === activeFilters.status;
            const matchesClient = activeFilters.client === 'all' || ticket.client.toLowerCase() === activeFilters.client;
            // SLA filter es simulado
            return matchesPriority && matchesStatus && matchesClient;
        });
        
        currentPage = 1;
        renderTickets();
    }
    
    // ==================== RENDERIZAR TICKETS ====================
    function renderTickets() {
        const tbody = document.querySelector('tbody');
        if (!tbody) return;
        
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const ticketsToShow = filteredTickets.slice(start, end);
        
        tbody.innerHTML = '';
        
        ticketsToShow.forEach(ticket => {
            const row = document.createElement('tr');
            row.className = 'hover:bg-surface-bright transition-colors group cursor-pointer';
            
            let priorityClass = '';
            let priorityBg = '';
            let priorityColor = '';
            
            if (ticket.priority === 'High') {
                priorityClass = 'bg-error';
                priorityBg = 'bg-error-container';
                priorityColor = 'text-error';
            } else if (ticket.priority === 'Medium') {
                priorityClass = 'bg-tertiary';
                priorityBg = 'bg-tertiary-fixed';
                priorityColor = 'text-tertiary';
            } else {
                priorityClass = 'bg-secondary';
                priorityBg = 'bg-secondary-container';
                priorityColor = 'text-secondary';
            }
            
            row.innerHTML = `
                <td class="py-3 px-md text-body-sm font-body-sm text-outline group-hover:text-primary transition-colors">${ticket.id}</td>
                <td class="py-3 px-md text-body-sm font-body-sm text-on-surface font-medium">${ticket.subject}</td>
                <td class="py-3 px-md text-body-sm font-body-sm text-on-surface-variant">${ticket.client}</td>
                <td class="py-3 px-md">
                    <span class="inline-flex items-center gap-1 text-label-sm font-label-sm ${priorityColor} ${priorityBg} px-2 py-0.5 rounded-full">
                        <span class="w-1.5 h-1.5 rounded-full ${priorityClass}"></span> ${ticket.priority}
                    </span>
                </td>
                <td class="py-3 px-md text-body-sm font-body-sm text-on-surface">${ticket.status}</td>
            `;
            
            tbody.appendChild(row);
        });
        
        updatePagination();
    }
    
    // ==================== PAGINACIÓN ====================
    function updatePagination() {
        const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
        const start = (currentPage - 1) * itemsPerPage + 1;
        const end = Math.min(currentPage * itemsPerPage, filteredTickets.length);
        
        // Actualizar texto de paginación
        const paginationText = document.querySelector('.p-sm.border-t span');
        if (paginationText) {
            paginationText.textContent = `Showing ${start}-${end} of ${filteredTickets.length} tickets`;
        }
        
        // Actualizar botones
        const prevButton = document.querySelector('button[disabled]') || document.querySelectorAll('.p-sm.border-t button')[0];
        const nextButton = document.querySelectorAll('.p-sm.border-t button')[1];
        
        if (prevButton) {
            prevButton.disabled = currentPage === 1;
            prevButton.style.opacity = currentPage === 1 ? '0.5' : '1';
            prevButton.style.cursor = currentPage === 1 ? 'not-allowed' : 'pointer';
            
            prevButton.onclick = () => {
                if (currentPage > 1) {
                    currentPage--;
                    renderTickets();
                }
            };
        }
        
        if (nextButton) {
            nextButton.disabled = currentPage >= totalPages;
            nextButton.style.opacity = currentPage >= totalPages ? '0.5' : '1';
            nextButton.style.cursor = currentPage >= totalPages ? 'not-allowed' : 'pointer';
            
            nextButton.onclick = () => {
                if (currentPage < totalPages) {
                    currentPage++;
                    renderTickets();
                }
            };
        }
    }
    
    // ==================== BOTÓN VIEW ALL DEADLINES ====================
    const viewAllDeadlinesButton = document.querySelector('button.w-full.py-2.text-label-md');
    if (viewAllDeadlinesButton) {
        viewAllDeadlinesButton.addEventListener('click', () => {
            alert('Redirigiendo a la vista completa de deadlines...\n\nEsta funcionalidad mostraría todos los deadlines en una página dedicada.');
        });
    }
    
    // ==================== BOTONES DE LA BARRA SUPERIOR ====================
    
    // Botón de notificaciones
    const notificationButton = document.querySelector('button[aria-label="notifications"]');
    if (notificationButton) {
        notificationButton.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Crear dropdown de notificaciones
            let notificationDropdown = document.getElementById('notificationDropdown');
            if (!notificationDropdown) {
                notificationDropdown = document.createElement('div');
                notificationDropdown.id = 'notificationDropdown';
                notificationDropdown.className = 'absolute top-full right-0 mt-2 w-80 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-lg z-50 hidden';
                notificationDropdown.style.maxHeight = '400px';
                notificationDropdown.style.overflowY = 'auto';
                
                notificationDropdown.innerHTML = `
                    <div class="p-4 border-b border-outline-variant">
                        <h3 class="text-headline-sm font-headline-sm font-semibold">Notificaciones</h3>
                    </div>
                    <div class="divide-y divide-outline-variant">
                        <div class="p-4 hover:bg-surface-container-low cursor-pointer">
                            <div class="flex gap-3">
                                <span class="material-symbols-outlined text-primary">confirmation_number</span>
                                <div>
                                    <p class="text-body-sm font-medium">Nuevo ticket asignado</p>
                                    <p class="text-body-sm text-on-surface-variant">#TK-8960 - Acme Corp</p>
                                    <p class="text-label-sm text-outline mt-1">Hace 5 minutos</p>
                                </div>
                            </div>
                        </div>
                        <div class="p-4 hover:bg-surface-container-low cursor-pointer">
                            <div class="flex gap-3">
                                <span class="material-symbols-outlined text-tertiary">alarm</span>
                                <div>
                                    <p class="text-body-sm font-medium">SLA próximo a vencer</p>
                                    <p class="text-body-sm text-on-surface-variant">#TK-8902 - 2h restantes</p>
                                    <p class="text-label-sm text-outline mt-1">Hace 15 minutos</p>
                                </div>
                            </div>
                        </div>
                        <div class="p-4 hover:bg-surface-container-low cursor-pointer">
                            <div class="flex gap-3">
                                <span class="material-symbols-outlined text-secondary">chat</span>
                                <div>
                                    <p class="text-body-sm font-medium">Nuevo comentario</p>
                                    <p class="text-body-sm text-on-surface-variant">#TK-8905 - Global Tech</p>
                                    <p class="text-label-sm text-outline mt-1">Hace 1 hora</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="p-3 border-t border-outline-variant text-center">
                        <a href="#" class="text-label-md text-primary hover:underline">Ver todas las notificaciones</a>
                    </div>
                `;
                
                notificationButton.parentElement.style.position = 'relative';
                notificationButton.parentElement.appendChild(notificationDropdown);
            }
            
            notificationDropdown.classList.toggle('hidden');
        });
    }
    
    // Botón de configuraciones
    const settingsButton = document.querySelector('button[aria-label="settings"]');
    if (settingsButton) {
        settingsButton.addEventListener('click', () => {
            window.location.href = '/settings';
        });
    }
    
    // Botón de ayuda
    const helpButton = document.querySelector('button[aria-label="help"]');
    if (helpButton) {
        helpButton.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Crear dropdown de ayuda
            let helpDropdown = document.getElementById('helpDropdown');
            if (!helpDropdown) {
                helpDropdown = document.createElement('div');
                helpDropdown.id = 'helpDropdown';
                helpDropdown.className = 'absolute top-full right-0 mt-2 w-64 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-lg z-50 hidden';
                
                helpDropdown.innerHTML = `
                    <div class="p-4 border-b border-outline-variant">
                        <h3 class="text-headline-sm font-headline-sm font-semibold">Ayuda y Soporte</h3>
                    </div>
                    <div class="p-2">
                        <a href="/support" class="flex items-center gap-3 p-3 hover:bg-surface-container-low rounded-lg cursor-pointer">
                            <span class="material-symbols-outlined">contact_support</span>
                            <span class="text-body-sm">Centro de Ayuda</span>
                        </a>
                        <a href="#" class="flex items-center gap-3 p-3 hover:bg-surface-container-low rounded-lg cursor-pointer">
                            <span class="material-symbols-outlined">description</span>
                            <span class="text-body-sm">Documentación</span>
                        </a>
                        <a href="#" class="flex items-center gap-3 p-3 hover:bg-surface-container-low rounded-lg cursor-pointer">
                            <span class="material-symbols-outlined">video_library</span>
                            <span class="text-body-sm">Tutoriales</span>
                        </a>
                        <a href="#" class="flex items-center gap-3 p-3 hover:bg-surface-container-low rounded-lg cursor-pointer">
                            <span class="material-symbols-outlined">chat</span>
                            <span class="text-body-sm">Chat en Vivo</span>
                        </a>
                    </div>
                `;
                
                helpButton.parentElement.style.position = 'relative';
                helpButton.parentElement.appendChild(helpDropdown);
            }
            
            helpDropdown.classList.toggle('hidden');
        });
    }
    
    // Cerrar dropdowns al hacer click fuera
    document.addEventListener('click', () => {
        const notificationDropdown = document.getElementById('notificationDropdown');
        const helpDropdown = document.getElementById('helpDropdown');
        if (notificationDropdown) notificationDropdown.classList.add('hidden');
        if (helpDropdown) helpDropdown.classList.add('hidden');
    });
    
    // Prevenir que los dropdowns se cierren al hacer click dentro
    document.addEventListener('click', (e) => {
        if (e.target.closest('#notificationDropdown') || e.target.closest('#helpDropdown')) {
            e.stopPropagation();
        }
    });
    
    // ==================== INICIALIZAR ====================
    renderTickets();
});

// Made with Bob
