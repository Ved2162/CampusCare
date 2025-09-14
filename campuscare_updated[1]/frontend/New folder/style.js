// CampusCare JavaScript Application
// Modular Architecture with ES6 Classes

// Theme Manager
class ThemeManager {
    constructor() {
        this.theme = this.getStoredTheme() || this.getSystemTheme();
        this.init();
    }

    init() {
        this.applyTheme();
        this.updateThemeIcon();
        this.setupEventListeners();
        this.listenForSystemChanges();
    }

    getStoredTheme() {
        return localStorage.getItem('campuscare-theme');
    }

    getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    applyTheme() {
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(this.theme);
        localStorage.setItem('campuscare-theme', this.theme);
    }

    updateThemeIcon() {
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.setAttribute('data-lucide', this.theme === 'dark' ? 'sun' : 'moon');
            lucide.createIcons();
        }
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        this.updateThemeIcon();
    }

    setupEventListeners() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        const darkModeToggle = document.getElementById('dark-mode-toggle');
        if (darkModeToggle) {
            darkModeToggle.checked = this.theme === 'dark';
            darkModeToggle.addEventListener('change', () => this.toggleTheme());
        }
    }

    listenForSystemChanges() {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem('campuscare-theme')) {
                this.theme = e.matches ? 'dark' : 'light';
                this.applyTheme();
                this.updateThemeIcon();
            }
        });
    }
}

// Navigation Manager
class NavigationManager {
    constructor() {
        this.activeTab = 'dashboard';
        this.isMobileMenuOpen = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupKeyboardShortcuts();
        this.showTab(this.activeTab);
    }

    setupEventListeners() {
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const sidebar = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebar-overlay');

        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
        }

        if (sidebarOverlay) {
            sidebarOverlay.addEventListener('click', () => this.closeMobileMenu());
        }

        // Profile dropdown
        const profileMenuBtn = document.getElementById('profile-menu-btn');
        const profileDropdown = document.getElementById('profile-dropdown');

        if (profileMenuBtn && profileDropdown) {
            profileMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleProfileDropdown();
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!profileMenuBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                    this.closeProfileDropdown();
                }
            });
        }

        // Navigation items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const tab = item.getAttribute('data-tab');
                this.showTab(tab);
                this.closeMobileMenu();
            });
        });

        // Mobile search
        const mobileSearchBtn = document.getElementById('mobile-search-btn');
        const mobileSearchOverlay = document.getElementById('mobile-search-overlay');
        const closeMobileSearch = document.getElementById('close-mobile-search');

        if (mobileSearchBtn) {
            mobileSearchBtn.addEventListener('click', () => this.showMobileSearch());
        }

        if (closeMobileSearch) {
            closeMobileSearch.addEventListener('click', () => this.hideMobileSearch());
        }

        if (mobileSearchOverlay) {
            mobileSearchOverlay.addEventListener('click', (e) => {
                if (e.target === mobileSearchOverlay) {
                    this.hideMobileSearch();
                }
            });
        }

        // Update FAB visibility on resize
        window.addEventListener('resize', () => this.updateFABVisibility());
        this.updateFABVisibility();
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                this.showMobileSearch();
            }
            if (e.key === 'Escape') {
                this.hideMobileSearch();
                this.closeMobileMenu();
            }
        });
    }

    toggleMobileMenu() {
        this.isMobileMenuOpen = !this.isMobileMenuOpen;
        const sidebar = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebar-overlay');
        const menuIcon = document.querySelector('#mobile-menu-btn i');

        if (this.isMobileMenuOpen) {
            sidebar?.classList.add('open');
            sidebarOverlay?.classList.remove('hidden');
            menuIcon?.setAttribute('data-lucide', 'x');
        } else {
            sidebar?.classList.remove('open');
            sidebarOverlay?.classList.add('hidden');
            menuIcon?.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    }

    closeMobileMenu() {
        this.isMobileMenuOpen = false;
        const sidebar = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebar-overlay');
        const menuIcon = document.querySelector('#mobile-menu-btn i');

        sidebar?.classList.remove('open');
        sidebarOverlay?.classList.add('hidden');
        menuIcon?.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
    }

    showMobileSearch() {
        const overlay = document.getElementById('mobile-search-overlay');
        const input = document.getElementById('mobile-search-input');
        
        overlay?.classList.remove('hidden');
        setTimeout(() => input?.focus(), 100);
    }

    hideMobileSearch() {
        const overlay = document.getElementById('mobile-search-overlay');
        overlay?.classList.add('hidden');
    }

    showTab(tabName) {
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-tab') === tabName) {
                item.classList.add('active');
            }
        });

        // Show/hide content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        const targetContent = document.getElementById(`${tabName}-content`) || 
                             document.getElementById('default-content');
        targetContent?.classList.add('active');

        this.activeTab = tabName;
    }

    updateFABVisibility() {
        const fab = document.getElementById('fab');
        const isMobile = window.innerWidth < 768;
        
        if (fab) {
            if (isMobile) {
                fab.classList.remove('hidden');
            } else {
                fab.classList.add('hidden');
            }
        }
    }

    toggleProfileDropdown() {
        const profileDropdown = document.getElementById('profile-dropdown');
        if (profileDropdown) {
            profileDropdown.classList.toggle('hidden');
        }
    }

    closeProfileDropdown() {
        const profileDropdown = document.getElementById('profile-dropdown');
        if (profileDropdown) {
            profileDropdown.classList.add('hidden');
        }
    }
}

// Complaint Manager
class ComplaintManager {
    constructor() {
        this.complaints = this.loadComplaints();
        this.filteredComplaints = [...this.complaints];
        this.filters = {
            search: '',
            status: 'all',
            priority: 'all'
        };
        this.sort = {
            by: 'date',
            order: 'desc'
        };
        this.nextId = this.getNextId();
        this.init();
    }

    init() {
        this.createSampleComplaints(); // Add sample data for testing
        this.setupEventListeners();
        this.renderComplaints();
        this.updateResultsCount();
    }

    loadComplaints() {
        const stored = localStorage.getItem('campuscare-complaints');
        if (stored) {
            const complaints = JSON.parse(stored);
            // Convert date strings back to Date objects
            return complaints.map(complaint => ({
                ...complaint,
                submittedAt: new Date(complaint.submittedAt)
            }));
        }
        return this.getMockComplaints();
    }

    saveComplaints() {
        localStorage.setItem('campuscare-complaints', JSON.stringify(this.complaints));
        this.updateDashboardStats();
    }

    getNextId() {
        if (this.complaints.length === 0) return 1;
        const maxId = Math.max(...this.complaints.map(c => parseInt(c.id.split('-')[1])));
        return maxId + 1;
    }

    getMockComplaints() {
        return [
            {
                id: 'CC-001',
                title: 'WiFi connectivity issues in Library',
                description: 'Students are experiencing frequent disconnections in the main library building. The issue affects both students and faculty trying to access online resources.',
                status: 'in-progress',
                priority: 'high',
                category: 'Technical',
                department: 'IT Services',
                submittedBy: 'John Smith',
                submittedAt: new Date('2024-01-15'),
                location: 'Main Library - 2nd Floor',
                assignedTo: 'Tech Team Alpha'
            },
            {
                id: 'CC-002',
                title: 'Broken air conditioning in dormitory',
                description: 'AC unit not working in Building A, Room 205. Temperature is getting uncomfortable for residents.',
                status: 'pending',
                priority: 'medium',
                category: 'Maintenance',
                department: 'Facilities',
                submittedBy: 'Sarah Johnson',
                submittedAt: new Date('2024-01-14'),
                location: 'Dormitory Building A'
            },
            {
                id: 'CC-003',
                title: 'Cafeteria food quality concerns',
                description: 'Multiple students reported food poisoning after eating at the main cafeteria. Urgent health inspection needed.',
                status: 'resolved',
                priority: 'critical',
                category: 'Health & Safety',
                department: 'Dining Services',
                submittedBy: 'Mike Davis',
                submittedAt: new Date('2024-01-13'),
                location: 'Main Cafeteria',
                assignedTo: 'Health Inspector'
            },
            {
                id: 'CC-004',
                title: 'Parking lot lighting insufficient',
                description: 'Poor lighting in parking lot C creates safety concerns, especially during evening hours.',
                status: 'in-progress',
                priority: 'high',
                category: 'Safety',
                department: 'Security',
                submittedBy: 'Emma Wilson',
                submittedAt: new Date('2024-01-12'),
                location: 'Parking Lot C'
            },
            {
                id: 'CC-005',
                title: 'Registration system slow',
                description: 'Course registration website is extremely slow during peak hours, causing frustration for students.',
                status: 'pending',
                priority: 'medium',
                category: 'Technical',
                department: 'Academic Affairs',
                submittedBy: 'Alex Chen',
                submittedAt: new Date('2024-01-11'),
                location: 'Online System'
            }
        ];
    }

    setupEventListeners() {
        // Search inputs
        const searchInput = document.getElementById('search-input');
        const mobileSearchInput = document.getElementById('mobile-search-input');

        [searchInput, mobileSearchInput].forEach(input => {
            if (input) {
                input.addEventListener('input', (e) => {
                    this.filters.search = e.target.value;
                    this.filterAndSort();
                    
                    // Sync search inputs
                    if (input === searchInput && mobileSearchInput) {
                        mobileSearchInput.value = e.target.value;
                    } else if (input === mobileSearchInput && searchInput) {
                        searchInput.value = e.target.value;
                    }
                });
            }
        });

        // Filter selects
        const statusFilter = document.getElementById('filter-status');
        const priorityFilter = document.getElementById('filter-priority');
        const sortBy = document.getElementById('sort-by');
        const sortOrder = document.getElementById('sort-order');

        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => {
                this.filters.status = e.target.value;
                this.filterAndSort();
            });
        }

        if (priorityFilter) {
            priorityFilter.addEventListener('change', (e) => {
                this.filters.priority = e.target.value;
                this.filterAndSort();
            });
        }

        if (sortBy) {
            sortBy.addEventListener('change', (e) => {
                this.sort.by = e.target.value;
                this.filterAndSort();
            });
        }

        if (sortOrder) {
            sortOrder.addEventListener('click', () => {
                this.sort.order = this.sort.order === 'asc' ? 'desc' : 'asc';
                const icon = sortOrder.querySelector('i');
                icon?.setAttribute('data-lucide', this.sort.order === 'asc' ? 'sort-asc' : 'sort-desc');
                lucide.createIcons();
                this.filterAndSort();
            });
        }
    }

    filterAndSort() {
        // Filter
        this.filteredComplaints = this.complaints.filter(complaint => {
            const matchesSearch = this.filters.search === '' || 
                complaint.title.toLowerCase().includes(this.filters.search.toLowerCase()) ||
                complaint.description.toLowerCase().includes(this.filters.search.toLowerCase()) ||
                complaint.department.toLowerCase().includes(this.filters.search.toLowerCase()) ||
                complaint.category.toLowerCase().includes(this.filters.search.toLowerCase());

            const matchesStatus = this.filters.status === 'all' || complaint.status === this.filters.status;
            const matchesPriority = this.filters.priority === 'all' || complaint.priority === this.filters.priority;

            return matchesSearch && matchesStatus && matchesPriority;
        });

        // Sort
        this.filteredComplaints.sort((a, b) => {
            let aValue, bValue;
            
            switch (this.sort.by) {
                case 'date':
                    aValue = a.submittedAt.getTime();
                    bValue = b.submittedAt.getTime();
                    break;
                case 'priority':
                    const priorityOrder = { low: 1, medium: 2, high: 3, critical: 4 };
                    aValue = priorityOrder[a.priority];
                    bValue = priorityOrder[b.priority];
                    break;
                case 'status':
                    aValue = a.status;
                    bValue = b.status;
                    break;
                default:
                    return 0;
            }

            if (this.sort.order === 'asc') {
                return aValue > bValue ? 1 : -1;
            } else {
                return aValue < bValue ? 1 : -1;
            }
        });

        this.renderComplaints();
        this.updateResultsCount();
    }

    renderComplaints() {
        const container = document.getElementById('complaints-list');
        if (!container) return;

        if (this.filteredComplaints.length === 0) {
            container.innerHTML = `
                <div class="text-center py-12">
                    <div class="glass-card mx-auto max-w-md">
                        <div class="text-muted-foreground">
                            <i data-lucide="file-text" class="h-12 w-12 mx-auto mb-4 opacity-50"></i>
                            <p class="text-lg font-medium mb-2">No complaints found</p>
                            <p class="text-sm">Try adjusting your search or filter criteria.</p>
                        </div>
                    </div>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        container.innerHTML = this.filteredComplaints.map((complaint, index) => `
            <div class="complaint-card" data-aos="fade-up" data-aos-delay="${index * 50}">
                <div class="flex items-start justify-between">
                    <div class="flex-1 space-y-3">
                        <div class="flex items-start justify-between">
                            <div>
                                <h3 class="font-semibold text-lg mb-1">${complaint.title}</h3>
                                <div class="flex items-center gap-4 text-sm text-muted-foreground">
                                    <span class="flex items-center gap-1">
                                        <i data-lucide="user" class="h-3 w-3"></i>
                                        ${complaint.submittedBy}
                                    </span>
                                    <span class="flex items-center gap-1">
                                        <i data-lucide="calendar" class="h-3 w-3"></i>
                                        ${complaint.submittedAt.toLocaleDateString()}
                                    </span>
                                    <span class="flex items-center gap-1">
                                        <i data-lucide="map-pin" class="h-3 w-3"></i>
                                        ${complaint.location}
                                    </span>
                                </div>
                            </div>
                            <div class="flex items-center gap-2">
                                <span class="status-${complaint.status} flex items-center gap-1">
                                    <i data-lucide="${this.getStatusIcon(complaint.status)}" class="h-4 w-4"></i>
                                    ${complaint.status}
                                </span>
                                <span class="badge ${this.getPriorityClass(complaint.priority)}">
                                    ${complaint.priority}
                                </span>
                            </div>
                        </div>

                        <p class="text-muted-foreground line-clamp-2">
                            ${complaint.description}
                        </p>

                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="badge badge-secondary">${complaint.category}</span>
                            <span class="badge">${complaint.department}</span>
                            ${complaint.assignedTo ? `<span class="badge badge-primary">Assigned: ${complaint.assignedTo}</span>` : ''}
                        </div>
                    </div>

                    <div class="flex items-center gap-1 ml-4">
                        <button class="btn btn-ghost animate-hover-lift" onclick="complaintManager.viewComplaint('${complaint.id}')" title="View Details">
                            <i data-lucide="eye" class="h-4 w-4"></i>
                        </button>
                        <button class="btn btn-ghost animate-hover-lift" onclick="complaintManager.showActionsMenu('${complaint.id}')" title="Quick Actions">
                            <i data-lucide="zap" class="h-4 w-4"></i>
                        </button>
                        <button class="btn btn-ghost animate-hover-lift" onclick="complaintManager.showAdvancedActionsMenu('${complaint.id}')" title="More Actions">
                            <i data-lucide="more-horizontal" class="h-4 w-4"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        lucide.createIcons();
        AOS.refresh();
    }

    getStatusIcon(status) {
        const icons = {
            pending: 'clock',
            'in-progress': 'alert-circle',
            resolved: 'check-circle',
            closed: 'archive'
        };
        return icons[status] || 'circle';
    }

    getPriorityClass(priority) {
        const classes = {
            low: 'bg-green-100 text-green-800',
            medium: 'bg-yellow-100 text-yellow-800',
            high: 'bg-orange-100 text-orange-800',
            critical: 'bg-red-100 text-red-800'
        };
        return classes[priority] || '';
    }

    updateResultsCount() {
        const countElement = document.getElementById('results-count');
        if (countElement) {
            countElement.textContent = `Showing ${this.filteredComplaints.length} of ${this.complaints.length} complaints`;
        }
    }

    async viewComplaint(id) {
        const complaint = this.complaints.find(c => c.id === id);
        if (!complaint) return;

        await Swal.fire({
            title: complaint.title,
            html: `
                <div class="text-left space-y-3">
                    <div><strong>Status:</strong> <span class="status-${complaint.status}">${complaint.status}</span></div>
                    <div><strong>Priority:</strong> ${complaint.priority}</div>
                    <div><strong>Department:</strong> ${complaint.department}</div>
                    <div><strong>Category:</strong> ${complaint.category}</div>
                    <div><strong>Location:</strong> ${complaint.location}</div>
                    <div><strong>Submitted by:</strong> ${complaint.submittedBy}</div>
                    <div><strong>Date:</strong> ${complaint.submittedAt.toLocaleDateString()}</div>
                    ${complaint.assignedTo ? `<div><strong>Assigned to:</strong> ${complaint.assignedTo}</div>` : ''}
                    <div class="mt-4"><strong>Description:</strong></div>
                    <div class="p-3 bg-gray-50 rounded">${complaint.description}</div>
                </div>
            `,
            width: 600,
            confirmButtonText: 'Close',
            customClass: {
                popup: 'glass-card'
            }
        });
    }

    async showActionsMenu(id) {
        const complaint = this.complaints.find(c => c.id === id);
        if (!complaint) return;

        const { value: action } = await Swal.fire({
            title: 'Complaint Actions',
            text: `What would you like to do with "${complaint.title}"?`,
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: 'Mark In Progress',
            denyButtonText: 'Mark Resolved',
            cancelButtonText: 'Cancel',
            showCloseButton: true,
            customClass: {
                popup: 'glass-card'
            }
        });

        if (action) {
            await this.changeStatus(id, 'in-progress');
        } else if (action === false) {
            await this.changeStatus(id, 'resolved');
        }
    }

    async showAdvancedActionsMenu(id) {
        const complaint = this.complaints.find(c => c.id === id);
        if (!complaint) return;

        const { value: action } = await Swal.fire({
            title: 'Advanced Actions',
            html: `
                <div class="text-left space-y-3">
                    <p class="text-sm text-gray-600 mb-4">Choose an action for complaint <strong>${complaint.id}</strong>:</p>
                    <div class="space-y-2">
                        <button id="edit-complaint" class="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors">
                            <div class="flex items-center gap-3">
                                <i data-lucide="edit" class="h-5 w-5 text-blue-600"></i>
                                <div>
                                    <div class="font-medium text-blue-900">Edit Complaint</div>
                                    <div class="text-sm text-blue-700">Modify complaint details</div>
                                </div>
                            </div>
                        </button>
                        <button id="assign-complaint" class="w-full text-left p-3 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-colors">
                            <div class="flex items-center gap-3">
                                <i data-lucide="user-plus" class="h-5 w-5 text-green-600"></i>
                                <div>
                                    <div class="font-medium text-green-900">Assign to Team</div>
                                    <div class="text-sm text-green-700">Assign complaint to a team member</div>
                                </div>
                            </div>
                        </button>
                        <button id="delete-complaint" class="w-full text-left p-3 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200 transition-colors">
                            <div class="flex items-center gap-3">
                                <i data-lucide="trash-2" class="h-5 w-5 text-red-600"></i>
                                <div>
                                    <div class="font-medium text-red-900">Delete Complaint</div>
                                    <div class="text-sm text-red-700">Permanently remove this complaint</div>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            `,
            showCancelButton: true,
            cancelButtonText: 'Close',
            showConfirmButton: false,
            width: 500,
            customClass: {
                popup: 'glass-card'
            },
            didOpen: () => {
                // Add event listeners to action buttons
                document.getElementById('edit-complaint')?.addEventListener('click', () => {
                    Swal.close();
                    this.editComplaint(id);
                });

                document.getElementById('assign-complaint')?.addEventListener('click', () => {
                    Swal.close();
                    this.assignComplaint(id);
                });

                document.getElementById('delete-complaint')?.addEventListener('click', () => {
                    Swal.close();
                    this.deleteComplaintConfirm(id);
                });

                lucide.createIcons();
            }
        });
    }

    async editComplaint(id) {
        const complaint = this.complaints.find(c => c.id === id);
        if (!complaint) return;

        const { value: formValues } = await Swal.fire({
            title: 'Edit Complaint',
            html: `
                <div class="space-y-4 text-left">
                    <div>
                        <label class="block text-sm font-medium mb-2">Title *</label>
                        <input id="edit-title" class="swal2-input w-full" value="${complaint.title}" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Category *</label>
                        <select id="edit-category" class="swal2-select w-full" required>
                            <option value="Technical" ${complaint.category === 'Technical' ? 'selected' : ''}>Technical</option>
                            <option value="Maintenance" ${complaint.category === 'Maintenance' ? 'selected' : ''}>Maintenance</option>
                            <option value="Safety" ${complaint.category === 'Safety' ? 'selected' : ''}>Safety</option>
                            <option value="Health & Safety" ${complaint.category === 'Health & Safety' ? 'selected' : ''}>Health & Safety</option>
                            <option value="Academic" ${complaint.category === 'Academic' ? 'selected' : ''}>Academic</option>
                            <option value="Dining" ${complaint.category === 'Dining' ? 'selected' : ''}>Dining</option>
                            <option value="Administrative" ${complaint.category === 'Administrative' ? 'selected' : ''}>Administrative</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Department *</label>
                        <select id="edit-department" class="swal2-select w-full" required>
                            <option value="IT Services" ${complaint.department === 'IT Services' ? 'selected' : ''}>IT Services</option>
                            <option value="Facilities" ${complaint.department === 'Facilities' ? 'selected' : ''}>Facilities</option>
                            <option value="Security" ${complaint.department === 'Security' ? 'selected' : ''}>Security</option>
                            <option value="Academic Affairs" ${complaint.department === 'Academic Affairs' ? 'selected' : ''}>Academic Affairs</option>
                            <option value="Dining Services" ${complaint.department === 'Dining Services' ? 'selected' : ''}>Dining Services</option>
                            <option value="Student Services" ${complaint.department === 'Student Services' ? 'selected' : ''}>Student Services</option>
                            <option value="Library Services" ${complaint.department === 'Library Services' ? 'selected' : ''}>Library Services</option>
                            <option value="Health Services" ${complaint.department === 'Health Services' ? 'selected' : ''}>Health Services</option>
                            <option value="Finance" ${complaint.department === 'Finance' ? 'selected' : ''}>Finance</option>
                            <option value="Human Resources" ${complaint.department === 'Human Resources' ? 'selected' : ''}>Human Resources</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Location *</label>
                        <input id="edit-location" class="swal2-input w-full" value="${complaint.location}" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Priority *</label>
                        <select id="edit-priority" class="swal2-select w-full" required>
                            <option value="low" ${complaint.priority === 'low' ? 'selected' : ''}>Low</option>
                            <option value="medium" ${complaint.priority === 'medium' ? 'selected' : ''}>Medium</option>
                            <option value="high" ${complaint.priority === 'high' ? 'selected' : ''}>High</option>
                            <option value="critical" ${complaint.priority === 'critical' ? 'selected' : ''}>Critical</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Status *</label>
                        <select id="edit-status" class="swal2-select w-full" required>
                            <option value="pending" ${complaint.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="in-progress" ${complaint.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                            <option value="resolved" ${complaint.status === 'resolved' ? 'selected' : ''}>Resolved</option>
                            <option value="closed" ${complaint.status === 'closed' ? 'selected' : ''}>Closed</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Description *</label>
                        <textarea id="edit-description" class="swal2-textarea w-full" required>${complaint.description}</textarea>
                    </div>
                </div>
            `,
            focusConfirm: false,
            showCancelButton: true,
            confirmButtonText: 'Update Complaint',
            cancelButtonText: 'Cancel',
            width: 600,
            customClass: {
                popup: 'glass-card'
            },
            preConfirm: () => {
                const title = document.getElementById('edit-title')?.value?.trim();
                const category = document.getElementById('edit-category')?.value;
                const department = document.getElementById('edit-department')?.value;
                const location = document.getElementById('edit-location')?.value?.trim();
                const priority = document.getElementById('edit-priority')?.value;
                const status = document.getElementById('edit-status')?.value;
                const description = document.getElementById('edit-description')?.value?.trim();

                if (!title || !category || !department || !location || !priority || !status || !description) {
                    Swal.showValidationMessage('Please fill in all required fields');
                    return false;
                }

                return { title, category, department, location, priority, status, description };
            }
        });

        if (formValues) {
            this.updateComplaint(id, formValues);
            
            await Swal.fire({
                title: 'Complaint Updated!',
                text: 'The complaint has been updated successfully.',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
        }
    }

    async assignComplaint(id) {
        const complaint = this.complaints.find(c => c.id === id);
        if (!complaint) return;

        const { value: assignedTo } = await Swal.fire({
            title: 'Assign Complaint',
            text: `Assign "${complaint.title}" to a team member:`,
            input: 'text',
            inputPlaceholder: 'Enter team member name or email',
            inputValue: complaint.assignedTo || '',
            showCancelButton: true,
            confirmButtonText: 'Assign',
            cancelButtonText: 'Cancel',
            customClass: {
                popup: 'glass-card'
            }
        });

        if (assignedTo !== null) {
            this.updateComplaint(id, { assignedTo: assignedTo.trim() || null });
            
            await Swal.fire({
                title: 'Complaint Assigned!',
                text: assignedTo ? `Complaint assigned to ${assignedTo}` : 'Assignment removed',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
        }
    }

    async deleteComplaintConfirm(id) {
        const complaint = this.complaints.find(c => c.id === id);
        if (!complaint) return;

        const result = await Swal.fire({
            title: 'Delete Complaint?',
            html: `
                <div class="text-left">
                    <p class="mb-3">Are you sure you want to delete this complaint?</p>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <p class="font-medium">${complaint.title}</p>
                        <p class="text-sm text-gray-600">ID: ${complaint.id}</p>
                    </div>
                    <p class="text-sm text-red-600 mt-3">This action cannot be undone.</p>
                </div>
            `,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel',
            confirmButtonColor: '#ef4444',
            customClass: {
                popup: 'glass-card'
            }
        });

        if (result.isConfirmed) {
            this.deleteComplaint(id);
            
            await Swal.fire({
                title: 'Complaint Deleted!',
                text: 'The complaint has been permanently removed.',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
        }
    }

    async changeStatus(id, newStatus) {
        const complaint = this.complaints.find(c => c.id === id);
        if (!complaint) return;

        const result = await Swal.fire({
            title: `Change Status to ${newStatus}?`,
            text: `Are you sure you want to change the status of "${complaint.title}" to ${newStatus}?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, change it!',
            cancelButtonText: 'Cancel'
        });

        if (result.isConfirmed) {
            complaint.status = newStatus;
            this.saveComplaints();
            this.filterAndSort();
            
            await Swal.fire({
                title: 'Status Updated!',
                text: `Complaint status has been changed to ${newStatus}.`,
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
        }
    }

    // CRUD Operations
    addComplaint(complaintData) {
        const newComplaint = {
            id: `CC-${String(this.nextId).padStart(3, '0')}`,
            title: complaintData.title,
            description: complaintData.description,
            status: 'pending',
            priority: complaintData.priority,
            category: complaintData.category,
            department: complaintData.department,
            submittedBy: complaintData.submittedBy || 'Current User',
            submittedAt: new Date(),
            createdAt: new Date().toISOString(),
            location: complaintData.location,
            assignedTo: null
        };

        this.complaints.unshift(newComplaint);
        this.nextId++;
        this.saveComplaints();
        this.filterAndSort();
        
        // Trigger notification for new complaint
        if (window.notificationManager) {
            window.notificationManager.addNotification({
                type: 'complaint',
                title: 'New Complaint Submitted',
                message: `"${newComplaint.title}" by ${newComplaint.submittedBy}`,
                complaintId: newComplaint.id,
                priority: newComplaint.priority
            });
        }
        
        return newComplaint;
    }

    updateComplaint(id, updates) {
        const complaintIndex = this.complaints.findIndex(c => c.id === id);
        if (complaintIndex === -1) return false;

        const oldComplaint = { ...this.complaints[complaintIndex] };
        
        this.complaints[complaintIndex] = {
            ...this.complaints[complaintIndex],
            ...updates
        };

        const updatedComplaint = this.complaints[complaintIndex];

        // Add notifications for specific updates
        if (window.notificationManager) {
            // Status change notification
            if (updates.status && updates.status !== oldComplaint.status) {
                this.addStatusChangeNotification(oldComplaint, updatedComplaint);
            }
            
            // Assignment notification
            if (updates.assignedTo && updates.assignedTo !== oldComplaint.assignedTo) {
                this.addAssignmentNotification(updatedComplaint);
            }
            
            // Priority change notification
            if (updates.priority && updates.priority !== oldComplaint.priority) {
                this.addPriorityChangeNotification(oldComplaint, updatedComplaint);
            }
        }

        this.saveComplaints();
        this.filterAndSort();
        return true;
    }

    deleteComplaint(id) {
        const complaintIndex = this.complaints.findIndex(c => c.id === id);
        if (complaintIndex === -1) return false;

        const deletedComplaint = this.complaints[complaintIndex];
        this.complaints.splice(complaintIndex, 1);
        
        // Add deletion notification
        if (window.notificationManager) {
            window.notificationManager.addNotification({
                type: 'info',
                title: 'Complaint Deleted',
                message: `"${deletedComplaint.title}" has been deleted`,
                complaintId: deletedComplaint.id
            });
        }
        
        this.saveComplaints();
        this.filterAndSort();
        return true;
    }

    // Notification helper methods
    addStatusChangeNotification(oldComplaint, newComplaint) {
        const statusMessages = {
            'pending': 'is pending review',
            'in-progress': 'is now in progress',
            'resolved': 'has been resolved',
            'closed': 'has been closed',
            'rejected': 'has been rejected'
        };

        const message = statusMessages[newComplaint.status] || `status changed to ${newComplaint.status}`;
        
        window.notificationManager.addNotification({
            type: newComplaint.status === 'resolved' ? 'resolved' : 'update',
            title: 'Complaint Status Updated',
            message: `"${newComplaint.title}" ${message}`,
            complaintId: newComplaint.id,
            priority: newComplaint.priority
        });
    }

    addAssignmentNotification(complaint) {
        window.notificationManager.addNotification({
            type: 'update',
            title: 'Complaint Assigned',
            message: `"${complaint.title}" assigned to ${complaint.assignedTo}`,
            complaintId: complaint.id,
            priority: complaint.priority
        });
    }

    addPriorityChangeNotification(oldComplaint, newComplaint) {
        window.notificationManager.addNotification({
            type: 'update',
            title: 'Priority Updated',
            message: `"${newComplaint.title}" priority changed to ${newComplaint.priority}`,
            complaintId: newComplaint.id,
            priority: newComplaint.priority
        });
    }

    getComplaintById(id) {
        return this.complaints.find(c => c.id === id);
    }

    // Method to create sample complaints for testing
    createSampleComplaints() {
        const sampleComplaints = [
            {
                id: 'CC-001',
                title: 'Broken WiFi in Library',
                description: 'WiFi connection is very slow in the main library area',
                status: 'pending',
                priority: 'medium',
                category: 'Technical',
                department: 'IT Services',
                submittedBy: 'John Doe',
                submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                location: 'Main Library',
                assignedTo: null
            },
            {
                id: 'CC-002',
                title: 'Leaky Roof in Building A',
                description: 'Water is leaking from the ceiling in classroom 201',
                status: 'in-progress',
                priority: 'high',
                category: 'Maintenance',
                department: 'Facilities',
                submittedBy: 'Jane Smith',
                submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
                createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                location: 'Building A, Room 201',
                assignedTo: 'Maintenance Team'
            },
            {
                id: 'CC-003',
                title: 'Cafeteria Food Quality',
                description: 'Food quality has deteriorated in the main cafeteria',
                status: 'resolved',
                priority: 'low',
                category: 'Dining',
                department: 'Dining Services',
                submittedBy: 'Mike Johnson',
                submittedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
                createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                location: 'Main Cafeteria',
                assignedTo: 'Dining Manager'
            }
        ];

        // Add sample complaints if none exist
        if (this.complaints.length === 0) {
            this.complaints = sampleComplaints;
            this.nextId = 4; // Next ID will be CC-004
            this.saveComplaints();
        }
    }

    updateDashboardStats() {
        // Update the dashboard statistics based on current complaint data
        const stats = this.calculateStats();
        
        // Update counter elements
        const totalElement = document.querySelector('[data-target="1247"]');
        const pendingElement = document.querySelector('[data-target="89"]');
        const resolvedElement = document.querySelector('[data-target="1098"]');
        const criticalElement = document.querySelector('[data-target="23"]');

        if (totalElement) {
            totalElement.setAttribute('data-target', stats.total);
            totalElement.textContent = stats.total.toLocaleString();
        }
        if (pendingElement) {
            pendingElement.setAttribute('data-target', stats.pending);
            pendingElement.textContent = stats.pending.toLocaleString();
        }
        if (resolvedElement) {
            resolvedElement.setAttribute('data-target', stats.resolved);
            resolvedElement.textContent = stats.resolved.toLocaleString();
        }
        if (criticalElement) {
            criticalElement.setAttribute('data-target', stats.critical);
            criticalElement.textContent = stats.critical.toLocaleString();
        }

        // Re-animate counters
        this.animateCounters();
    }

    calculateStats() {
        const stats = {
            total: this.complaints.length,
            pending: 0,
            resolved: 0,
            critical: 0,
            inProgress: 0
        };

        this.complaints.forEach(complaint => {
            switch (complaint.status) {
                case 'pending':
                    stats.pending++;
                    break;
                case 'resolved':
                    stats.resolved++;
                    break;
                case 'in-progress':
                    stats.inProgress++;
                    break;
            }

            if (complaint.priority === 'critical') {
                stats.critical++;
            }
        });

        return stats;
    }

    animateCounters() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach((counter, index) => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 1500;
            const delay = index * 100;
            
            setTimeout(() => {
                const steps = 60;
                const increment = target / steps;
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target.toLocaleString();
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current).toLocaleString();
                    }
                }, duration / steps);
            }, delay);
        });
    }
}

// Statistics Manager
class StatisticsManager {
    constructor() {
        this.init();
    }

    init() {
        this.animateCounters();
        this.initializeCharts();
    }

    animateCounters() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach((counter, index) => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 1500;
            const delay = index * 100;
            
            setTimeout(() => {
                const steps = 60;
                const increment = target / steps;
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target.toLocaleString();
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current).toLocaleString();
                    }
                }, duration / steps);
            }, delay);
        });
    }

    initializeCharts() {
        // Create staff charts (default)
        this.createStatusChart();
        this.createTrendChart();
        this.createDepartmentChart();
        this.createCategoryChart();
        
        // Create student charts
        this.createStudentStatusChart();
        this.createStudentResponseTimeChart();
        this.createStudentDepartmentChart();
        
        // Create duplicate charts for analytics page
        setTimeout(() => {
            this.createStatusChart('analytics-status-chart');
            this.createTrendChart('analytics-trend-chart');
            this.createDepartmentChart('analytics-department-chart');
            this.createCategoryChart('analytics-category-chart');
        }, 100);
    }

    createStatusChart(canvasId = 'status-chart') {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['Resolved', 'In Progress', 'Pending', 'Closed'],
                datasets: [{
                    data: [65, 20, 10, 5],
                    backgroundColor: [
                        'hsl(142, 76%, 36%)',
                        'hsl(213, 94%, 68%)',
                        'hsl(38, 92%, 50%)',
                        'hsl(215, 13%, 65%)'
                    ],
                    borderColor: [
                        'hsl(142, 76%, 30%)',
                        'hsl(213, 94%, 60%)',
                        'hsl(38, 92%, 45%)',
                        'hsl(215, 13%, 55%)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: { size: 12 }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.9)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        borderWidth: 1,
                        cornerRadius: 12,
                        padding: 12,
                        titleFont: { size: 14, weight: 'bold' },
                        bodyFont: { size: 13 }
                    }
                }
            }
        });
    }

    createTrendChart(canvasId = 'trend-chart') {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Monthly Complaints',
                    data: [65, 59, 80, 81, 56, 78],
                    fill: true,
                    borderColor: 'hsl(213, 94%, 68%)',
                    backgroundColor: 'hsl(213, 94%, 68%, 0.1)',
                    tension: 0.4,
                    pointBackgroundColor: 'hsl(213, 94%, 68%)',
                    pointBorderColor: 'hsl(213, 94%, 60%)',
                    pointHoverBackgroundColor: 'hsl(213, 94%, 60%)',
                    pointHoverBorderColor: 'hsl(213, 94%, 50%)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: { size: 12 }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'hsl(var(--border))' },
                        ticks: { color: 'hsl(var(--muted-foreground))' }
                    },
                    x: {
                        grid: { color: 'hsl(var(--border))' },
                        ticks: { color: 'hsl(var(--muted-foreground))' }
                    }
                }
            }
        });
    }

    createDepartmentChart(canvasId = 'department-chart') {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['IT Services', 'Facilities', 'Academic', 'Housing', 'Dining', 'Security'],
                datasets: [{
                    label: 'Complaints',
                    data: [45, 32, 28, 25, 18, 12],
                    backgroundColor: 'hsl(213, 94%, 68%)',
                    borderColor: 'hsl(213, 94%, 60%)',
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: { size: 12 }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'hsl(var(--border))' },
                        ticks: { color: 'hsl(var(--muted-foreground))' }
                    },
                    x: {
                        grid: { color: 'hsl(var(--border))' },
                        ticks: { color: 'hsl(var(--muted-foreground))' }
                    }
                }
            }
        });
    }

    createCategoryChart(canvasId = 'category-chart') {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Technical Issues', 'Maintenance', 'Service Quality', 'Safety Concerns', 'Administrative'],
                datasets: [{
                    label: 'Issues',
                    data: [67, 54, 43, 32, 28],
                    backgroundColor: 'hsl(162, 73%, 46%)',
                    borderColor: 'hsl(162, 73%, 40%)',
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: { size: 12 }
                        }
                    }
                },
                scales: {
                    y: {
                        grid: { color: 'hsl(var(--border))' },
                        ticks: { color: 'hsl(var(--muted-foreground))' }
                    },
                    x: {
                        beginAtZero: true,
                        grid: { color: 'hsl(var(--border))' },
                        ticks: { color: 'hsl(var(--muted-foreground))' }
                    }
                }
            }
        });
    }

    // Student-specific chart methods
    createStudentStatusChart(canvasId = 'my-status-chart') {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Resolved', 'In Progress', 'Pending', 'New'],
                datasets: [{
                    data: [3, 2, 1, 1],
                    backgroundColor: [
                        'hsl(142, 76%, 36%)',  // Green for resolved
                        'hsl(38, 92%, 50%)',   // Yellow for in progress
                        'hsl(213, 94%, 68%)',  // Blue for pending
                        'hsl(280, 100%, 70%)'  // Purple for new
                    ],
                    borderColor: [
                        'hsl(142, 76%, 30%)',
                        'hsl(38, 92%, 45%)',
                        'hsl(213, 94%, 60%)',
                        'hsl(280, 100%, 60%)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '60%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 15,
                            font: { size: 11 }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.9)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        borderWidth: 1,
                        cornerRadius: 8,
                        padding: 12,
                        titleFont: { size: 14, weight: 'bold' },
                        bodyFont: { size: 13 }
                    }
                }
            }
        });
    }

    createStudentResponseTimeChart(canvasId = 'response-time-chart') {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'This Week'],
                datasets: [{
                    label: 'Avg Response Time (days)',
                    data: [3.2, 2.8, 2.1, 1.9, 1.5],
                    backgroundColor: 'hsl(213, 94%, 68%, 0.8)',
                    borderColor: 'hsl(213, 94%, 60%)',
                    borderWidth: 2,
                    borderRadius: 6,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.9)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        borderWidth: 1,
                        cornerRadius: 8,
                        padding: 12,
                        titleFont: { size: 14, weight: 'bold' },
                        bodyFont: { size: 13 }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 5,
                        grid: { color: 'hsl(var(--border))' },
                        ticks: { 
                            color: 'hsl(var(--muted-foreground))',
                            stepSize: 1
                        }
                    },
                    x: {
                        grid: { color: 'hsl(var(--border))' },
                        ticks: { color: 'hsl(var(--muted-foreground))' }
                    }
                }
            }
        });
    }

    createStudentDepartmentChart(canvasId = 'my-department-chart') {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        new Chart(ctx, {
            type: 'polarArea',
            data: {
                labels: ['IT Issues', 'Facilities', 'Library', 'Dining', 'Security'],
                datasets: [{
                    data: [8, 5, 3, 4, 2],
                    backgroundColor: [
                        'hsl(213, 94%, 68%, 0.8)',
                        'hsl(142, 76%, 36%, 0.8)',
                        'hsl(38, 92%, 50%, 0.8)',
                        'hsl(280, 100%, 70%, 0.8)',
                        'hsl(0, 84%, 60%, 0.8)'
                    ],
                    borderColor: [
                        'hsl(213, 94%, 60%)',
                        'hsl(142, 76%, 30%)',
                        'hsl(38, 92%, 45%)',
                        'hsl(280, 100%, 60%)',
                        'hsl(0, 84%, 50%)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 15,
                            font: { size: 11 }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.9)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        borderWidth: 1,
                        cornerRadius: 8,
                        padding: 12,
                        titleFont: { size: 14, weight: 'bold' },
                        bodyFont: { size: 13 }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        grid: { color: 'hsl(var(--border))' },
                        ticks: { 
                            color: 'hsl(var(--muted-foreground))',
                            stepSize: 2
                        }
                    }
                }
            }
        });
    }
}

// Calendar Manager
class CalendarManager {
    constructor() {
        this.currentDate = new Date();
        this.complaints = [];
        this.init();
    }

    init() {
        this.loadComplaints();
        this.setupEventListeners();
        this.renderCalendar();
        this.updateStatistics();
    }

    loadComplaints() {
        // Sample complaint data - in a real app, this would come from the backend
        this.complaints = [
            { id: 1, date: '2024-12-15', status: 'resolved', priority: 'medium', title: 'WiFi Issue' },
            { id: 2, date: '2024-12-16', status: 'in-progress', priority: 'high', title: 'Library Printer' },
            { id: 3, date: '2024-12-17', status: 'new', priority: 'low', title: 'Dining Hall Menu' },
            { id: 4, date: '2024-12-18', status: 'critical', priority: 'critical', title: 'Security Concern' },
            { id: 5, date: '2024-12-19', status: 'resolved', priority: 'medium', title: 'AC Repair' },
            { id: 6, date: '2024-12-20', status: 'new', priority: 'low', title: 'Parking Issue' },
            { id: 7, date: '2024-12-21', status: 'in-progress', priority: 'high', title: 'Network Outage' },
            { id: 8, date: '2024-12-22', status: 'resolved', priority: 'low', title: 'Light Fixture' },
            { id: 9, date: '2024-12-23', status: 'new', priority: 'medium', title: 'Water Leak' },
            { id: 10, date: '2024-12-24', status: 'critical', priority: 'critical', title: 'Fire Alarm' },
            { id: 11, date: '2024-12-25', status: 'resolved', priority: 'low', title: 'Holiday Decoration' },
            { id: 12, date: '2024-12-26', status: 'in-progress', priority: 'medium', title: 'Door Lock' },
            { id: 13, date: '2024-12-27', status: 'new', priority: 'high', title: 'Power Outage' },
            { id: 14, date: '2024-12-28', status: 'resolved', priority: 'low', title: 'Cleaning Issue' },
            { id: 15, date: '2024-12-29', status: 'in-progress', priority: 'medium', title: 'Elevator Repair' }
        ];
    }

    setupEventListeners() {
        const prevBtn = document.getElementById('prev-month');
        const nextBtn = document.getElementById('next-month');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousMonth());
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextMonth());
        }
    }

    previousMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.renderCalendar();
        this.updateStatistics();
    }

    nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.renderCalendar();
        this.updateStatistics();
    }

    renderCalendar() {
        const calendarDays = document.getElementById('calendar-days');
        const currentMonth = document.getElementById('current-month');
        
        if (!calendarDays || !currentMonth) return;

        // Update month display
        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        currentMonth.textContent = `${monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;

        // Clear existing days
        calendarDays.innerHTML = '';

        // Get first day of month and number of days
        const firstDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const lastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            const prevMonthDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), -startingDayOfWeek + i + 1);
            const dayElement = this.createDayElement(prevMonthDay.getDate(), true, []);
            calendarDays.appendChild(dayElement);
        }

        // Add days of the current month
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), day);
            const dayComplaints = this.getComplaintsForDate(date);
            const dayElement = this.createDayElement(day, false, dayComplaints);
            calendarDays.appendChild(dayElement);
        }

        // Add empty cells for days after the last day of the month
        const remainingCells = 42 - (startingDayOfWeek + daysInMonth);
        for (let i = 1; i <= remainingCells; i++) {
            const dayElement = this.createDayElement(i, true, []);
            calendarDays.appendChild(dayElement);
        }
    }

    createDayElement(dayNumber, isOtherMonth, complaints) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        
        if (isOtherMonth) {
            dayElement.classList.add('other-month');
        }

        // Check if it's today
        const today = new Date();
        const currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), dayNumber);
        if (!isOtherMonth && this.isSameDay(currentDate, today)) {
            dayElement.classList.add('today');
        }

        // Add complaints if any
        if (complaints.length > 0) {
            dayElement.classList.add('has-complaints');
        }

        dayElement.innerHTML = `
            <div class="calendar-day-number">${dayNumber}</div>
            <div class="calendar-complaints">
                ${complaints.map(complaint => 
                    `<div class="complaint-dot ${complaint.status}" title="${complaint.title}"></div>`
                ).join('')}
            </div>
        `;

        // Add click event
        dayElement.addEventListener('click', () => this.showDayDetails(dayNumber, complaints));

        return dayElement;
    }

    getComplaintsForDate(date) {
        const dateString = this.formatDate(date);
        return this.complaints.filter(complaint => complaint.date === dateString);
    }

    formatDate(date) {
        return date.toISOString().split('T')[0];
    }

    isSameDay(date1, date2) {
        return date1.getDate() === date2.getDate() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getFullYear() === date2.getFullYear();
    }

    showDayDetails(dayNumber, complaints) {
        if (complaints.length === 0) {
            alert(`No complaints on ${dayNumber} ${this.currentDate.toLocaleDateString('en-US', { month: 'long' })}`);
            return;
        }

        const complaintList = complaints.map(complaint => 
            `• ${complaint.title} (${complaint.status})`
        ).join('\n');

        alert(`Complaints on ${dayNumber} ${this.currentDate.toLocaleDateString('en-US', { month: 'long' })}:\n\n${complaintList}`);
    }

    updateStatistics() {
        const today = new Date();
        const startOfMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const endOfMonth = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0);
        
        // Get start and end of current week
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay());
        const endOfWeek = new Date(today);
        endOfWeek.setDate(today.getDate() + (6 - today.getDay()));

        // Count complaints
        const monthlyComplaints = this.complaints.filter(complaint => {
            const complaintDate = new Date(complaint.date);
            return complaintDate >= startOfMonth && complaintDate <= endOfMonth;
        }).length;

        const weeklyComplaints = this.complaints.filter(complaint => {
            const complaintDate = new Date(complaint.date);
            return complaintDate >= startOfWeek && complaintDate <= endOfWeek;
        }).length;

        const dailyComplaints = this.complaints.filter(complaint => {
            return this.isSameDay(new Date(complaint.date), today);
        }).length;

        // Update UI
        const monthlyEl = document.getElementById('monthly-complaints');
        const weeklyEl = document.getElementById('weekly-complaints');
        const dailyEl = document.getElementById('daily-complaints');

        if (monthlyEl) monthlyEl.textContent = monthlyComplaints;
        if (weeklyEl) weeklyEl.textContent = weeklyComplaints;
        if (dailyEl) dailyEl.textContent = dailyComplaints;
    }
}

// CampusCare AI Chatbot Manager
class ChatbotManager {
    constructor() {
        this.isOpen = false;
        this.isMinimized = false;
        this.chatHistory = '';
        this.apiUrl = 'https://campus-care-chat.vercel.app/chatbot/student';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateCharacterCount();
    }

    setupEventListeners() {
        // Toggle chatbot panel
        const toggleBtn = document.getElementById('chatbot-toggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.togglePanel());
        }

        // Close chatbot panel
        const closeBtn = document.getElementById('chatbot-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closePanel());
        }

        // Minimize chatbot panel
        const minimizeBtn = document.getElementById('chatbot-minimize');
        if (minimizeBtn) {
            minimizeBtn.addEventListener('click', () => this.minimizePanel());
        }

        // Send message
        const sendBtn = document.getElementById('chatbot-send');
        const input = document.getElementById('chatbot-input');
        
        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.sendMessage());
        }

        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });

            input.addEventListener('input', () => {
                this.updateCharacterCount();
                this.updateSendButton();
            });
        }
    }

    togglePanel() {
        const panel = document.getElementById('chatbot-panel');
        if (!panel) return;

        if (this.isOpen) {
            this.closePanel();
        } else {
            this.openPanel();
        }
    }

    openPanel() {
        const panel = document.getElementById('chatbot-panel');
        if (!panel) return;

        panel.classList.remove('hidden');
        this.isOpen = true;
        this.isMinimized = false;

        // Focus on input
        const input = document.getElementById('chatbot-input');
        if (input) {
            setTimeout(() => input.focus(), 100);
        }

        // Scroll to bottom
        this.scrollToBottom();
    }

    closePanel() {
        const panel = document.getElementById('chatbot-panel');
        if (!panel) return;

        panel.classList.add('hidden');
        this.isOpen = false;
        this.isMinimized = false;
    }

    minimizePanel() {
        // For now, just close the panel
        // In a full implementation, you could minimize to a small bar
        this.closePanel();
    }

    async sendMessage() {
        const input = document.getElementById('chatbot-input');
        const message = input?.value.trim();
        
        if (!message) return;

        // Clear input
        input.value = '';
        this.updateCharacterCount();
        this.updateSendButton();

        // Add user message to chat
        this.addMessage(message, 'user');

        // Show typing indicator
        this.showTypingIndicator();

        try {
            // Prepare request body
            const requestBody = {
                message: message
            };

            // Add history if available
            if (this.chatHistory) {
                requestBody.history = this.chatHistory;
            }

            // Make API call
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            // Hide typing indicator
            this.hideTypingIndicator();

            // Add AI response to chat - handle the actual API response format
            let aiMessage = 'Sorry, I couldn\'t process your request.';
            
            if (data.success && data.data && data.data.aiResponse) {
                aiMessage = data.data.aiResponse;
            } else if (data.response) {
                aiMessage = data.response;
            } else if (data.message) {
                aiMessage = data.message;
            }
            
            this.addMessage(aiMessage, 'ai');

            // Update chat history
            this.updateChatHistory(message, aiMessage);

        } catch (error) {
            console.error('Chatbot API Error:', error);
            this.hideTypingIndicator();
            this.addMessage('Sorry, I\'m having trouble connecting right now. Please try again later.', 'ai');
        }
    }

    addMessage(text, sender) {
        const messagesContainer = document.getElementById('chatbot-messages');
        if (!messagesContainer) return;

        // Remove welcome message if it exists
        const welcomeMessage = messagesContainer.querySelector('.chatbot-welcome');
        if (welcomeMessage) {
            welcomeMessage.remove();
        }

        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${sender}`;

        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        if (sender === 'user') {
            const currentUser = window.campusCareApp?.currentUser;
            const userInitial = currentUser ? currentUser.fullName.charAt(0).toUpperCase() : 'U';
            
            messageDiv.innerHTML = `
                <div class="chatbot-message-avatar">${userInitial}</div>
                <div class="chatbot-message-content">
                    <div class="chatbot-message-text">${this.formatMessage(text)}</div>
                    <div class="chatbot-message-time">${time}</div>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <img src="campuscare.jpeg" alt="CampusCare AI" class="chatbot-message-avatar">
                <div class="chatbot-message-content">
                    <div class="chatbot-message-text">${this.formatMessage(text)}</div>
                    <div class="chatbot-message-time">${time}</div>
                </div>
            `;
        }

        messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showTypingIndicator() {
        const typingIndicator = document.getElementById('chatbot-typing');
        if (typingIndicator) {
            typingIndicator.classList.remove('hidden');
        }
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('chatbot-typing');
        if (typingIndicator) {
            typingIndicator.classList.add('hidden');
        }
    }

    updateCharacterCount() {
        const input = document.getElementById('chatbot-input');
        const charCount = document.getElementById('chatbot-char-count');
        
        if (input && charCount) {
            const count = input.value.length;
            charCount.textContent = count;
        }
    }

    updateSendButton() {
        const input = document.getElementById('chatbot-input');
        const sendBtn = document.getElementById('chatbot-send');
        
        if (input && sendBtn) {
            const hasText = input.value.trim().length > 0;
            sendBtn.disabled = !hasText;
        }
    }

    updateChatHistory(userMessage, aiMessage) {
        if (this.chatHistory) {
            this.chatHistory += `\nUser: ${userMessage}\nAI: ${aiMessage}`;
        } else {
            this.chatHistory = `User: ${userMessage}\nAI: ${aiMessage}`;
        }

        // Limit history length to prevent API issues (keep last 10 exchanges)
        if (this.chatHistory.length > 3000) {
            const lines = this.chatHistory.split('\n');
            // Keep the last 20 lines (10 exchanges)
            this.chatHistory = lines.slice(-20).join('\n');
        }
    }

    scrollToBottom() {
        const messagesContainer = document.getElementById('chatbot-messages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    formatMessage(text) {
        // First escape HTML to prevent XSS
        let formatted = this.escapeHtml(text);
        
        // Convert line breaks to <br> tags
        formatted = formatted.replace(/\n/g, '<br>');
        
        // Convert bullet points (* text) to proper HTML lists
        formatted = formatted.replace(/\* \*\*(.*?)\*\*: (.*?)(?=\n|$)/g, '<li><strong>$1:</strong> $2</li>');
        
        // Wrap consecutive list items in <ul> tags
        formatted = formatted.replace(/(<li>.*<\/li>)(\s*<br>\s*<li>.*<\/li>)*/g, (match) => {
            return '<ul>' + match.replace(/<br>\s*/g, '') + '</ul>';
        });
        
        // Convert **text** to <strong>text</strong>
        formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        
        // Convert *text* to <em>text</em>
        formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
        
        return formatted;
    }

    // Reset chat history (useful for new conversations)
    resetChat() {
        this.chatHistory = '';
        const messagesContainer = document.getElementById('chatbot-messages');
        if (messagesContainer) {
            messagesContainer.innerHTML = `
                <div class="chatbot-welcome">
                    <div class="chatbot-welcome-icon">
                        <i data-lucide="message-circle" class="h-8 w-8"></i>
                    </div>
                    <h4>Welcome to CampusCare AI!</h4>
                    <p>I'm here to help you with JG University Ahmedabad related questions, academic issues, campus facilities, and complaints. How can I assist you today?</p>
                </div>
            `;
        }
    }
}

// Profile Manager
class ProfileManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupProfileUploader();
    }

    setupProfileUploader() {
        const uploadArea = document.getElementById('upload-area');
        const fileInput = document.getElementById('file-input');
        const preview = document.getElementById('profile-preview');
        const removeBtn = document.getElementById('remove-image');

        if (!uploadArea || !fileInput || !preview) return;

        // Click to upload
        uploadArea.addEventListener('click', () => fileInput.click());

        // File input change
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) this.handleFileSelect(file);
        });

        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = 'hsl(var(--primary))';
            uploadArea.style.backgroundColor = 'hsl(var(--primary) / 0.05)';
            uploadArea.style.transform = 'scale(1.02)';
        });

        uploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = 'hsl(var(--border))';
            uploadArea.style.backgroundColor = 'transparent';
            uploadArea.style.transform = 'scale(1)';
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = 'hsl(var(--border))';
            uploadArea.style.backgroundColor = 'transparent';
            uploadArea.style.transform = 'scale(1)';
            
            const files = Array.from(e.dataTransfer.files);
            if (files.length > 0) {
                this.handleFileSelect(files[0]);
            }
        });

        // Remove image
        if (removeBtn) {
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.removeImage();
            });
        }
    }

    handleFileSelect(file) {
        if (!file.type.startsWith('image/')) {
            Swal.fire({
                title: 'Invalid File Type',
                text: 'Please select a valid image file (JPG, PNG, GIF, etc.)',
                icon: 'error',
                confirmButtonText: 'OK'
            });
            return;
        }

        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            Swal.fire({
                title: 'File Too Large',
                text: 'Please select an image smaller than 5MB',
                icon: 'error',
                confirmButtonText: 'OK'
            });
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            this.updatePreview(e.target.result);
            
            Swal.fire({
                title: 'Success!',
                text: 'Profile picture updated successfully',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
        };
        reader.readAsDataURL(file);
    }

    updatePreview(imageSrc) {
        const preview = document.getElementById('profile-preview');
        const removeBtn = document.getElementById('remove-image');

        if (preview) {
            preview.innerHTML = `<img src="${imageSrc}" alt="Profile preview" class="w-full h-full object-cover">`;
        }

        if (removeBtn) {
            removeBtn.classList.remove('hidden');
        }
    }

    removeImage() {
        const preview = document.getElementById('profile-preview');
        const removeBtn = document.getElementById('remove-image');
        const fileInput = document.getElementById('file-input');

        if (preview) {
            preview.innerHTML = '<i data-lucide="user" class="h-16 w-16 text-muted-foreground"></i>';
            lucide.createIcons();
        }

        if (removeBtn) {
            removeBtn.classList.add('hidden');
        }

        if (fileInput) {
            fileInput.value = '';
        }

        Swal.fire({
            title: 'Image Removed',
            text: 'Profile picture has been removed',
            icon: 'info',
            timer: 2000,
            showConfirmButton: false
        });
    }
}

// Notification Manager
class NotificationManager {
    constructor() {
        this.notifications = [];
        this.unreadCount = 0;
        this.pollingInterval = null;
        this.lastCheckTime = Date.now();
        this.init();
    }

    init() {
        this.setupNotificationPreferences();
        this.loadNotifications();
        this.setupNotificationUI();
        this.setupNewComplaintForm();
        this.startPolling();
    }

    setupNotificationPreferences() {
        // Email notifications toggle
        const emailToggle = document.getElementById('email-notifications');
        if (emailToggle) {
            emailToggle.addEventListener('change', (e) => {
                this.updateNotificationPreference('email', e.target.checked);
            });
        }

        // Push notifications toggle
        const pushToggle = document.getElementById('push-notifications');
        if (pushToggle) {
            pushToggle.addEventListener('change', (e) => {
                this.updateNotificationPreference('push', e.target.checked);
            });
        }
    }

    setupNotificationUI() {
        // Notification button click
        const notificationBtn = document.getElementById('notification-btn');
        const notificationDropdown = document.getElementById('notification-dropdown');
        
        if (notificationBtn && notificationDropdown) {
            notificationBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleNotificationDropdown();
            });

            // Mark all as read button
            const markAllReadBtn = document.getElementById('mark-all-read');
            if (markAllReadBtn) {
                markAllReadBtn.addEventListener('click', () => {
                    this.markAllAsRead();
                });
            }
        }

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.relative')) {
                this.closeNotificationDropdown();
            }
        });
    }

    toggleNotificationDropdown() {
        const dropdown = document.getElementById('notification-dropdown');
        if (dropdown) {
            dropdown.classList.toggle('hidden');
            if (!dropdown.classList.contains('hidden')) {
                this.renderNotifications();
            }
        }
    }

    closeNotificationDropdown() {
        const dropdown = document.getElementById('notification-dropdown');
        if (dropdown) {
            dropdown.classList.add('hidden');
        }
    }

    updateNotificationPreference(type, enabled) {
        const preferences = this.getNotificationPreferences();
        preferences[type] = enabled;
        localStorage.setItem('notificationPreferences', JSON.stringify(preferences));
        
        // Show confirmation
        this.showNotification('Notification preferences updated', 'success');
    }

    getNotificationPreferences() {
        const defaultPreferences = {
            email: true,
            push: false
        };
        
        const stored = localStorage.getItem('notificationPreferences');
        return stored ? JSON.parse(stored) : defaultPreferences;
    }

    loadNotifications() {
        // Load notifications from localStorage
        const stored = localStorage.getItem('notifications');
        this.notifications = stored ? JSON.parse(stored) : [];
        this.updateUnreadCount();
    }

    startPolling() {
        // Poll for new complaints every 10 seconds
        this.pollingInterval = setInterval(() => {
            this.checkForNewComplaints();
        }, 10000);
    }

    stopPolling() {
        if (this.pollingInterval) {
            clearInterval(this.pollingInterval);
            this.pollingInterval = null;
        }
    }

    async checkForNewComplaints() {
        try {
            // Get complaints from localStorage (simulating API call)
            const complaints = JSON.parse(localStorage.getItem('complaints') || '[]');
            const newComplaints = complaints.filter(complaint => {
                const complaintTime = new Date(complaint.createdAt).getTime();
                return complaintTime > this.lastCheckTime;
            });

            // Add notifications for new complaints
            newComplaints.forEach(complaint => {
                this.addNotification({
                    type: 'complaint',
                    title: 'New Complaint Submitted',
                    message: `"${complaint.title}" by ${complaint.submittedBy}`,
                    complaintId: complaint.id,
                    priority: complaint.priority
                });
            });

            this.lastCheckTime = Date.now();
        } catch (error) {
            console.error('Error checking for new complaints:', error);
        }
    }

    addNotification(notification) {
        const newNotification = {
            id: Date.now().toString(),
            type: notification.type || 'info',
            title: notification.title,
            message: notification.message,
            timestamp: new Date().toISOString(),
            read: false,
            action: notification.action || null,
            complaintId: notification.complaintId || null,
            priority: notification.priority || 'medium'
        };

        this.notifications.unshift(newNotification);
        this.saveNotifications();
        this.updateUnreadCount();
        this.showToastNotification(notification.title, notification.type);
    }

    renderNotifications() {
        const notificationList = document.getElementById('notification-list');
        if (!notificationList) return;

        if (this.notifications.length === 0) {
            notificationList.innerHTML = `
                <div class="notification-empty">
                    <i data-lucide="bell-off" class="h-8 w-8"></i>
                    <p>No new notifications</p>
                </div>
            `;
            return;
        }

        const notificationsHTML = this.notifications.map(notification => {
            const timeAgo = this.getTimeAgo(notification.timestamp);
            const iconClass = this.getNotificationIconClass(notification.type);
            const iconName = this.getNotificationIconName(notification.type);
            
            return `
                <div class="notification-item ${!notification.read ? 'unread' : ''}" 
                     data-notification-id="${notification.id}">
                    <div class="notification-icon ${iconClass}">
                        <i data-lucide="${iconName}" class="h-4 w-4"></i>
                    </div>
                    <div class="notification-content">
                        <p class="notification-message">${notification.message}</p>
                        <p class="notification-time">${timeAgo}</p>
                    </div>
                </div>
            `;
        }).join('');

        notificationList.innerHTML = notificationsHTML;

        // Add click handlers for notifications
        notificationList.querySelectorAll('.notification-item').forEach(item => {
            item.addEventListener('click', () => {
                const notificationId = item.dataset.notificationId;
                this.markAsRead(notificationId);
                this.closeNotificationDropdown();
            });
        });
    }

    getNotificationIconClass(type) {
        const iconClasses = {
            'complaint': 'complaint',
            'update': 'update',
            'resolved': 'resolved',
            'info': 'update'
        };
        return iconClasses[type] || 'update';
    }

    getNotificationIconName(type) {
        const iconNames = {
            'complaint': 'alert-circle',
            'update': 'info',
            'resolved': 'check-circle',
            'info': 'info'
        };
        return iconNames[type] || 'info';
    }

    getTimeAgo(timestamp) {
        const now = new Date();
        const time = new Date(timestamp);
        const diffInSeconds = Math.floor((now - time) / 1000);

        if (diffInSeconds < 60) return 'Just now';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        return `${Math.floor(diffInSeconds / 86400)}d ago`;
    }

    markAsRead(notificationId) {
        const notification = this.notifications.find(n => n.id === notificationId);
        if (notification && !notification.read) {
            notification.read = true;
            this.saveNotifications();
            this.updateUnreadCount();
            this.renderNotifications();
        }
    }

    markAllAsRead() {
        this.notifications.forEach(notification => {
            notification.read = true;
        });
        this.saveNotifications();
        this.updateUnreadCount();
        this.renderNotifications();
    }

    updateUnreadCount() {
        this.unreadCount = this.notifications.filter(n => !n.read).length;
        const badge = document.getElementById('notification-badge');
        if (badge) {
            if (this.unreadCount > 0) {
                badge.textContent = this.unreadCount > 99 ? '99+' : this.unreadCount;
                badge.classList.remove('hidden');
            } else {
                badge.classList.add('hidden');
            }
        }
    }

    saveNotifications() {
        localStorage.setItem('notifications', JSON.stringify(this.notifications));
    }

    showToastNotification(message, type = 'info') {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = `toast-notification toast-${type}`;
        toast.innerHTML = `
            <div class="toast-content">
                <i class="toast-icon" data-lucide="bell"></i>
                <span>${message}</span>
            </div>
            <button class="toast-close" data-lucide="x"></button>
        `;

        // Add to page
        document.body.appendChild(toast);

        // Animate in
        setTimeout(() => toast.classList.add('show'), 100);

        // Auto remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 4000);

        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        });
    }

    showNotification(message, type = 'info') {
        this.showToastNotification(message, type);
    }

    setupNewComplaintForm() {
        // Use a more robust approach with event delegation
        document.addEventListener('click', (e) => {
            if (e.target.id === 'new-complaint-btn' || 
                e.target.id === 'desktop-new-complaint' || 
                e.target.id === 'fab' ||
                e.target.closest('#new-complaint-btn') ||
                e.target.closest('#desktop-new-complaint') ||
                e.target.closest('#fab')) {
                console.log('Complaint button clicked:', e.target);
                this.showNewComplaintForm();
            }
        });

        console.log('Complaint form event listeners set up');
        
        // Also make it globally accessible for debugging
        window.showComplaintForm = () => this.showNewComplaintForm();
        window.toggleSidebar = () => this.toggleSidebar();
        
        // Setup help section functionality
        this.setupHelpSection();
        
        // Setup sidebar toggle functionality
        this.setupSidebarToggle();
    }

    setupHelpSection() {
        // Make help functions globally accessible
        window.showHelpSection = (section) => this.showHelpSection(section);
        window.hideHelpSection = () => this.hideHelpSection();
        window.handleContactForm = (event) => this.handleContactForm(event);
    }

    showHelpSection(section) {
        // Hide all help sections first
        const allSections = document.querySelectorAll('.help-section');
        allSections.forEach(section => section.classList.add('hidden'));

        // Show the requested section
        const targetSection = document.getElementById(`${section}-section`);
        if (targetSection) {
            targetSection.classList.remove('hidden');
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    hideHelpSection() {
        const allSections = document.querySelectorAll('.help-section');
        allSections.forEach(section => section.classList.add('hidden'));
    }

    handleContactForm(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const subject = event.target.querySelector('select').value;
        const message = event.target.querySelector('textarea').value;

        // Show success message
        Swal.fire({
            title: 'Message Sent!',
            text: 'Thank you for contacting us. We\'ll get back to you within 24 hours.',
            icon: 'success',
            timer: 3000,
            showConfirmButton: false
        });

        // Reset form
        event.target.reset();

        // In a real application, you would send this data to a server
        console.log('Contact form submitted:', { subject, message });
    }

    setupSidebarToggle() {
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('main-content');
        const sidebarOverlay = document.getElementById('sidebar-overlay');

        if (mobileMenuButton) {
            mobileMenuButton.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleSidebar();
            });
        }

        // Close sidebar when clicking overlay (mobile)
        if (sidebarOverlay) {
            sidebarOverlay.addEventListener('click', () => {
                this.closeSidebar();
            });
        }

        // Handle window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Initialize sidebar state
        this.initializeSidebarState();
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('main-content');
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const sidebarOverlay = document.getElementById('sidebar-overlay');

        if (!sidebar) {
            console.error('Sidebar element not found!');
            return;
        }

        console.log('Toggle sidebar clicked');
        console.log('Current sidebar classes:', sidebar.className);
        console.log('Has collapsed class:', sidebar.classList.contains('collapsed'));

        if (sidebar.classList.contains('collapsed')) {
            console.log('Opening sidebar...');
            this.openSidebar();
        } else {
            console.log('Closing sidebar...');
            this.closeSidebar();
        }
    }

    openSidebar() {
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('main-content');
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const sidebarOverlay = document.getElementById('sidebar-overlay');

        if (!sidebar) {
            console.error('Sidebar element not found in openSidebar!');
            return;
        }

        console.log('Opening sidebar');
        console.log('Before - sidebar classes:', sidebar.className);

        // Remove collapsed class
        sidebar.classList.remove('collapsed');
        
        // Update main content
        if (mainContent) {
            mainContent.classList.remove('sidebar-collapsed');
            console.log('Main content classes after opening:', mainContent.className);
        }

        // Update toggle button
        if (mobileMenuButton) {
            mobileMenuButton.classList.remove('rotated');
        }

        // Show overlay on mobile
        if (window.innerWidth < 769 && sidebarOverlay) {
            sidebarOverlay.classList.add('visible');
        }

        console.log('After - sidebar classes:', sidebar.className);

        // Save state
        this.saveSidebarState();
    }

    closeSidebar() {
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('main-content');
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const sidebarOverlay = document.getElementById('sidebar-overlay');

        if (!sidebar) {
            console.error('Sidebar element not found in closeSidebar!');
            return;
        }

        console.log('Closing sidebar');
        console.log('Before - sidebar classes:', sidebar.className);

        // Add collapsed class
        sidebar.classList.add('collapsed');
        
        // Update main content
        if (mainContent) {
            mainContent.classList.add('sidebar-collapsed');
            console.log('Main content classes after closing:', mainContent.className);
        }

        // Update toggle button
        if (mobileMenuButton) {
            mobileMenuButton.classList.add('rotated');
        }

        // Hide overlay on mobile
        if (sidebarOverlay) {
            sidebarOverlay.classList.remove('visible');
        }

        console.log('After - sidebar classes:', sidebar.className);

        // Save state
        this.saveSidebarState();
    }

    handleResize() {
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('main-content');
        const sidebarOverlay = document.getElementById('sidebar-overlay');

        if (!sidebar) return;

        if (window.innerWidth < 769) {
            // Mobile: hide overlay
            if (sidebarOverlay) {
                sidebarOverlay.classList.remove('visible');
            }
        }
    }

    initializeSidebarState() {
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('main-content');
        const sidebarToggle = document.getElementById('sidebar-toggle');

        if (!sidebar) return;

        // Check if sidebar should be collapsed by default
        const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
        
        if (isCollapsed) {
            this.closeSidebar();
        } else {
            this.openSidebar();
        }
    }

    saveSidebarState() {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            const isCollapsed = sidebar.classList.contains('collapsed');
            localStorage.setItem('sidebarCollapsed', isCollapsed.toString());
        }
    }


    async showNewComplaintForm() {
        console.log('showNewComplaintForm called');
        
        try {
            const { value: formValues } = await Swal.fire({
            title: 'Submit New Complaint',
            html: `
                <div class="space-y-4 text-left">
                    <div>
                        <label class="block text-sm font-medium mb-2">Title *</label>
                        <input id="swal-title" class="swal2-input w-full" placeholder="Brief description of the issue" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Category *</label>
                        <select id="swal-category" class="swal2-select w-full" required>
                            <option value="">Select Category</option>
                            <option value="Technical">Technical</option>
                            <option value="Maintenance">Maintenance</option>
                            <option value="Safety">Safety</option>
                            <option value="Health & Safety">Health & Safety</option>
                            <option value="Academic">Academic</option>
                            <option value="Dining">Dining</option>
                            <option value="Administrative">Administrative</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Department *</label>
                        <select id="swal-department" class="swal2-select w-full" required>
                            <option value="">Select Department</option>
                            <option value="IT Services">IT Services</option>
                            <option value="Facilities">Facilities</option>
                            <option value="Security">Security</option>
                            <option value="Academic Affairs">Academic Affairs</option>
                            <option value="Dining Services">Dining Services</option>
                            <option value="Student Services">Student Services</option>
                            <option value="Library Services">Library Services</option>
                            <option value="Health Services">Health Services</option>
                            <option value="Finance">Finance</option>
                            <option value="Human Resources">Human Resources</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Location *</label>
                        <input id="swal-location" class="swal2-input w-full" placeholder="Where is the issue located?" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Priority *</label>
                        <select id="swal-priority" class="swal2-select w-full" required>
                            <option value="low">Low</option>
                            <option value="medium" selected>Medium</option>
                            <option value="high">High</option>
                            <option value="critical">Critical</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Description *</label>
                        <textarea id="swal-description" class="swal2-textarea w-full" placeholder="Provide detailed information about the issue..." required></textarea>
                    </div>
                </div>
            `,
            focusConfirm: false,
            showCancelButton: true,
            confirmButtonText: 'Submit Complaint',
            cancelButtonText: 'Cancel',
            width: 600,
            customClass: {
                popup: 'glass-card'
            },
            preConfirm: () => {
                const title = document.getElementById('swal-title')?.value?.trim();
                const category = document.getElementById('swal-category')?.value;
                const department = document.getElementById('swal-department')?.value;
                const location = document.getElementById('swal-location')?.value?.trim();
                const priority = document.getElementById('swal-priority')?.value;
                const description = document.getElementById('swal-description')?.value?.trim();

                if (!title || !category || !department || !location || !priority || !description) {
                    Swal.showValidationMessage('Please fill in all required fields');
                    return false;
                }

                if (title.length < 5) {
                    Swal.showValidationMessage('Title must be at least 5 characters long');
                    return false;
                }

                if (description.length < 10) {
                    Swal.showValidationMessage('Description must be at least 10 characters long');
                    return false;
                }

                return { title, category, department, location, priority, description };
            }
        });

        if (formValues) {
            // Add current user information to the complaint
            const currentUser = window.campusCareApp?.currentUser;
            const complaintData = {
                ...formValues,
                submittedBy: currentUser ? currentUser.fullName : 'Current User'
            };
            
            // Add the complaint using the ComplaintManager
            const newComplaint = window.complaintManager.addComplaint(complaintData);
            
            await Swal.fire({
                title: 'Complaint Submitted!',
                html: `
                    <div class="text-left">
                        <p class="mb-2">Your complaint has been submitted successfully!</p>
                        <div class="bg-gray-50 p-3 rounded-lg">
                            <p class="text-sm"><strong>Complaint ID:</strong> ${newComplaint.id}</p>
                            <p class="text-sm"><strong>Status:</strong> <span class="status-pending">Pending</span></p>
                        </div>
                        <p class="text-sm mt-2 text-gray-600">You will receive updates via email.</p>
                    </div>
                `,
                icon: 'success',
                timer: 4000,
                showConfirmButton: false
            });

            // Switch to complaints tab to show the new complaint
            if (window.navigationManager) {
                window.navigationManager.showTab('complaints');
            }
        }
        } catch (error) {
            console.error('Error in showNewComplaintForm:', error);
            Swal.fire({
                title: 'Error',
                text: 'There was an error opening the complaint form. Please try again.',
                icon: 'error'
            });
        }
    }
}

// Application Manager
class CampusCareApp {
    constructor() {
        this.isLoading = true;
        this.currentUser = null;
        this.userDataManager = null;
        this.init();
    }

    async init() {
        // Check authentication first
        if (!this.checkAuthentication()) {
            return; // Will redirect to login
        }

        await this.showLoadingScreen();
        this.initializeManagers();
        this.setupGlobalEventListeners();
        this.initializeLibraries();
        this.updateUserInterface();
        await this.hideLoadingScreen();
    }

    checkAuthentication() {
        // Create user data manager instance
        this.userDataManager = {
            getCurrentUser: function() {
                try {
                    const user = localStorage.getItem('campuscare-current-user');
                    return user ? JSON.parse(user) : null;
                } catch (error) {
                    console.error('Error getting current user:', error);
                    return null;
                }
            },
            isLoggedIn: function() {
                return this.getCurrentUser() !== null;
            },
            clearCurrentUser: function() {
                try {
                    localStorage.removeItem('campuscare-current-user');
                    return true;
                } catch (error) {
                    console.error('Error clearing current user:', error);
                    return false;
                }
            }
        };

        // Check if user is logged in
        if (!this.userDataManager.isLoggedIn()) {
            window.location.href = 'login.html';
            return false;
        }

        // Get current user
        this.currentUser = this.userDataManager.getCurrentUser();
        return true;
    }

    updateUserInterface() {
        if (!this.currentUser) return;

        // Update user name in sidebar
        const userNameElements = document.querySelectorAll('.user-name');
        userNameElements.forEach(element => {
            element.textContent = this.currentUser.fullName;
        });

        // Update user email in sidebar
        const userEmailElements = document.querySelectorAll('.user-email');
        userEmailElements.forEach(element => {
            element.textContent = this.currentUser.email;
        });

        // Update user role in sidebar
        const userRoleElements = document.querySelectorAll('.user-role');
        userRoleElements.forEach(element => {
            element.textContent = this.currentUser.role.charAt(0).toUpperCase() + this.currentUser.role.slice(1);
        });

        // Update user department in sidebar
        const userDeptElements = document.querySelectorAll('.user-department');
        userDeptElements.forEach(element => {
            const deptNames = {
                'it': 'IT Services',
                'facilities': 'Facilities Management',
                'academic': 'Academic Affairs',
                'student': 'Student Services',
                'dining': 'Dining Services',
                'security': 'Security',
                'maintenance': 'Maintenance',
                'library': 'Library Services',
                'health': 'Health Services',
                'finance': 'Finance',
                'hr': 'Human Resources',
                'other': 'Other'
            };
            element.textContent = deptNames[this.currentUser.department] || this.currentUser.department;
        });

        // Apply role-based UI classes
        this.applyRoleBasedUI();

        // Setup logout functionality
        this.setupLogoutFunctionality();
    }

    applyRoleBasedUI() {
        if (!this.currentUser) return;

        // Remove existing role classes
        document.body.classList.remove('user-role-student', 'user-role-staff');
        
        // Add appropriate role class
        if (this.currentUser.role === 'student') {
            document.body.classList.add('user-role-student');
        } else if (this.currentUser.role === 'staff') {
            document.body.classList.add('user-role-staff');
        }

        // Update dashboard title based on role
        const dashboardTitle = document.querySelector('#dashboard-content h1');
        const dashboardSubtitle = document.querySelector('#dashboard-content p');
        
        if (this.currentUser.role === 'student') {
            if (dashboardTitle) dashboardTitle.textContent = 'My Dashboard';
            if (dashboardSubtitle) dashboardSubtitle.textContent = 'Track your complaints and stay updated on campus issues.';
        } else {
            if (dashboardTitle) dashboardTitle.textContent = 'Dashboard';
            if (dashboardSubtitle) dashboardSubtitle.textContent = 'Welcome back! Here\'s what\'s happening on campus today.';
        }

        // Update complaints page title for students
        const complaintsTitle = document.querySelector('#complaints-content h1');
        const complaintsSubtitle = document.querySelector('#complaints-content p');
        
        if (this.currentUser.role === 'student') {
            if (complaintsTitle) complaintsTitle.textContent = 'My Complaints';
            if (complaintsSubtitle) complaintsSubtitle.textContent = 'View and manage your submitted complaints.';
        } else {
            if (complaintsTitle) complaintsTitle.textContent = 'Complaints';
            if (complaintsSubtitle) complaintsSubtitle.textContent = 'Manage and track all campus complaints.';
        }
    }

    setupLogoutFunctionality() {
        // Add logout event listeners
        const logoutButtons = document.querySelectorAll('[data-logout]');
        logoutButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.logout();
            });
        });

        // Make logout function globally available
        window.logout = () => this.logout();
    }

    logout() {
        if (confirm('Are you sure you want to logout?')) {
            this.userDataManager.clearCurrentUser();
            window.location.href = 'login.html';
        }
    }

    async showLoadingScreen() {
        return new Promise(resolve => {
            setTimeout(resolve, 1500);
        });
    }

    async hideLoadingScreen() {
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
            }, 300);
        }
    }

    initializeManagers() {
        this.themeManager = new ThemeManager();
        this.navigationManager = new NavigationManager();
        this.complaintManager = new ComplaintManager();
        this.statisticsManager = new StatisticsManager();
        this.profileManager = new ProfileManager();
        this.notificationManager = new NotificationManager();
        this.calendarManager = new CalendarManager();
        this.chatbotManager = new ChatbotManager();
        
        // Make managers globally accessible
        window.complaintManager = this.complaintManager;
        window.navigationManager = this.navigationManager;
        window.calendarManager = this.calendarManager;
        window.chatbotManager = this.chatbotManager;
        
        // Initialize dashboard stats with current data
        this.complaintManager.updateDashboardStats();
    }

    setupGlobalEventListeners() {
        // Service worker registration
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js').catch(console.error);
        }

        // Performance optimization
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
        });

        // Error handling
        window.addEventListener('error', (e) => {
            console.error('Global error:', e.error);
        });

        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled promise rejection:', e.reason);
        });
    }

    initializeLibraries() {
        // Initialize Lucide icons
        if (window.lucide) {
            lucide.createIcons();
        }

        // Initialize AOS animations
        if (window.AOS) {
            AOS.init({
                duration: 600,
                easing: 'ease-out-cubic',
                once: true,
                offset: 50
            });
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CampusCareApp();
});

// Export for debugging
window.CampusCareApp = CampusCareApp;