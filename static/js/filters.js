// Filters and interactions for ticket management pages
document.addEventListener('DOMContentLoaded', function() {
    // Filter functionality
    const filterButtons = document.querySelectorAll('[data-filter]');
    const ticketRows = document.querySelectorAll('[data-ticket-row]');
    
    // Priority filter
    const priorityFilter = document.getElementById('priorityFilter');
    if (priorityFilter) {
        priorityFilter.addEventListener('change', function() {
            filterTickets();
        });
    }
    
    // Status filter
    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            filterTickets();
        });
    }
    
    // Client filter
    const clientFilter = document.getElementById('clientFilter');
    if (clientFilter) {
        clientFilter.addEventListener('change', function() {
            filterTickets();
        });
    }
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterTickets();
        });
    }
    
    // Filter tickets based on all active filters
    function filterTickets() {
        const priority = priorityFilter ? priorityFilter.value : 'all';
        const status = statusFilter ? statusFilter.value : 'all';
        const client = clientFilter ? clientFilter.value : 'all';
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        
        let visibleCount = 0;
        
        ticketRows.forEach(row => {
            const rowPriority = row.dataset.priority;
            const rowStatus = row.dataset.status;
            const rowClient = row.dataset.client;
            const rowText = row.textContent.toLowerCase();
            
            const matchesPriority = priority === 'all' || rowPriority === priority;
            const matchesStatus = status === 'all' || rowStatus === status;
            const matchesClient = client === 'all' || rowClient === client;
            const matchesSearch = searchTerm === '' || rowText.includes(searchTerm);
            
            if (matchesPriority && matchesStatus && matchesClient && matchesSearch) {
                row.style.display = '';
                visibleCount++;
            } else {
                row.style.display = 'none';
            }
        });
        
        // Update results count
        const resultsCount = document.getElementById('resultsCount');
        if (resultsCount) {
            resultsCount.textContent = `${visibleCount} ticket${visibleCount !== 1 ? 's' : ''}`;
        }
    }
    
    // Reset filters
    const resetButton = document.getElementById('resetFilters');
    if (resetButton) {
        resetButton.addEventListener('click', function() {
            if (priorityFilter) priorityFilter.value = 'all';
            if (statusFilter) statusFilter.value = 'all';
            if (clientFilter) clientFilter.value = 'all';
            if (searchInput) searchInput.value = '';
            filterTickets();
        });
    }
    
    // Sort functionality
    const sortButtons = document.querySelectorAll('[data-sort]');
    sortButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sortBy = this.dataset.sort;
            const tbody = document.querySelector('tbody');
            const rows = Array.from(tbody.querySelectorAll('[data-ticket-row]'));
            
            // Toggle sort direction
            const currentDirection = this.dataset.direction || 'asc';
            const newDirection = currentDirection === 'asc' ? 'desc' : 'asc';
            this.dataset.direction = newDirection;
            
            // Update sort icons
            sortButtons.forEach(btn => {
                const icon = btn.querySelector('.sort-icon');
                if (icon) icon.textContent = 'unfold_more';
            });
            const icon = this.querySelector('.sort-icon');
            if (icon) icon.textContent = newDirection === 'asc' ? 'arrow_upward' : 'arrow_downward';
            
            // Sort rows
            rows.sort((a, b) => {
                let aVal = a.dataset[sortBy] || '';
                let bVal = b.dataset[sortBy] || '';
                
                // Handle numeric values
                if (!isNaN(aVal) && !isNaN(bVal)) {
                    aVal = parseFloat(aVal);
                    bVal = parseFloat(bVal);
                }
                
                if (newDirection === 'asc') {
                    return aVal > bVal ? 1 : -1;
                } else {
                    return aVal < bVal ? 1 : -1;
                }
            });
            
            // Reorder DOM
            rows.forEach(row => tbody.appendChild(row));
        });
    });
    
    // Dropdown menus
    const dropdownButtons = document.querySelectorAll('[data-dropdown-toggle]');
    dropdownButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const dropdownId = this.dataset.dropdownToggle;
            const dropdown = document.getElementById(dropdownId);
            
            // Close other dropdowns
            document.querySelectorAll('[data-dropdown]').forEach(d => {
                if (d.id !== dropdownId) {
                    d.classList.add('hidden');
                }
            });
            
            // Toggle current dropdown
            if (dropdown) {
                dropdown.classList.toggle('hidden');
            }
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function() {
        document.querySelectorAll('[data-dropdown]').forEach(dropdown => {
            dropdown.classList.add('hidden');
        });
    });
    
    // Prevent dropdown close when clicking inside
    document.querySelectorAll('[data-dropdown]').forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
    
    // Pagination
    const paginationButtons = document.querySelectorAll('[data-page]');
    paginationButtons.forEach(button => {
        button.addEventListener('click', function() {
            const page = parseInt(this.dataset.page);
            loadPage(page);
        });
    });
    
    function loadPage(page) {
        // This would typically make an API call
        // For now, we'll just update the active state
        paginationButtons.forEach(btn => {
            btn.classList.remove('bg-primary', 'text-on-primary');
            btn.classList.add('text-on-surface-variant');
        });
        
        const activeButton = document.querySelector(`[data-page="${page}"]`);
        if (activeButton) {
            activeButton.classList.add('bg-primary', 'text-on-primary');
            activeButton.classList.remove('text-on-surface-variant');
        }
    }
    
    // Refresh button
    const refreshButton = document.getElementById('refreshButton');
    if (refreshButton) {
        refreshButton.addEventListener('click', function() {
            const icon = this.querySelector('.material-symbols-outlined');
            if (icon) {
                icon.classList.add('animate-spin');
                setTimeout(() => {
                    icon.classList.remove('animate-spin');
                    // Reload the page or fetch new data
                    window.location.reload();
                }, 1000);
            }
        });
    }
    
    // Export functionality
    const exportButton = document.getElementById('exportButton');
    if (exportButton) {
        exportButton.addEventListener('click', function() {
            // This would typically trigger a download
            alert('Exportando datos... (Funcionalidad en desarrollo)');
        });
    }
});

// Made with Bob
