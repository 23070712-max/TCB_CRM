/* ==========================================================================
   TCB CRM - MAIN APPLICATION COORDINATOR
   ========================================================================== */

const App = {
    currentTab: 'dashboard',
    
    init: function() {
        this.registerGlobalEvents();
        this.initTheme();
        this.initRouting();
        this.initSearch();
        
        // Initialize the active view
        this.switchTab(this.currentTab);
        
        // Listen to data change events to sync pages on CRUD
        window.addEventListener('crm-data-changed', () => {
            this.refreshActiveTab();
        });
        
        // Initial icon load
        if (window.lucide) {
            window.lucide.createIcons({
                attrs: {
                    class: 'lucide-icon'
                },
                nameAttr: 'data-lucide'
            });
        }
    },
    
    initTheme: function() {
        const savedTheme = localStorage.getItem('crm_theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        const themeBtn = document.getElementById('theme-toggle-btn');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                document.documentElement.setAttribute('data-theme', newTheme);
                localStorage.setItem('crm_theme', newTheme);
                
                // Redraw charts to match new text/grid colors if on dashboard/analytics
                if (this.currentTab === 'dashboard' && window.DashboardModule) {
                    window.DashboardModule.initCharts();
                } else if (this.currentTab === 'analytics' && window.AnalyticsModule) {
                    window.AnalyticsModule.initCharts();
                }
            });
        }
    },
    
    initRouting: function() {
        const navItems = document.querySelectorAll('.sidebar-nav ul li');
        
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = item.getAttribute('data-tab');
                this.switchTab(tabName);
                
                // On mobile, close sidebar when clicking a link
                document.getElementById('sidebar').classList.remove('open');
            });
        });
        
        // Support deep link tab switching (like "Xem tất cả" links)
        document.querySelectorAll('.link-tab-switch').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('data-tab-target');
                this.switchTab(target);
            });
        });
    },
    
    switchTab: function(tabName) {
        this.currentTab = tabName;
        
        // Update URL hash
        window.location.hash = tabName;
        
        // Update Sidebar Active state
        document.querySelectorAll('.sidebar-nav ul li').forEach(item => {
            if (item.getAttribute('data-tab') === tabName) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        // Toggle view sections
        document.querySelectorAll('.tab-content').forEach(section => {
            if (section.id === `tab-${tabName}`) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });
        
        // Initialize / Refresh the corresponding module
        this.refreshActiveTab();
    },
    
    refreshActiveTab: function() {
        if (this.currentTab === 'dashboard' && window.DashboardModule) {
            window.DashboardModule.init();
        } else if (this.currentTab === 'customers' && window.CustomersModule) {
            window.CustomersModule.init();
        } else if (this.currentTab === 'transactions' && window.TransactionsModule) {
            window.TransactionsModule.init();
        } else if (this.currentTab === 'tasks' && window.TasksModule) {
            window.TasksModule.init();
        } else if (this.currentTab === 'analytics' && window.AnalyticsModule) {
            window.AnalyticsModule.init();
        }
    },
    
    registerGlobalEvents: function() {
        // --- MOBILE SIDEBAR TOGGLES ---
        const menuToggle = document.getElementById('menu-toggle-btn');
        const sidebarClose = document.getElementById('sidebar-close-btn');
        const sidebar = document.getElementById('sidebar');
        
        if (menuToggle && sidebar) {
            menuToggle.addEventListener('click', () => {
                sidebar.classList.add('open');
            });
        }
        
        if (sidebarClose && sidebar) {
            sidebarClose.addEventListener('click', () => {
                sidebar.classList.remove('open');
            });
        }
        
        // --- NOTIFICATION & PROFILE DROPDOWNS ---
        const notifBtn = document.getElementById('notification-btn');
        const notifDropdown = document.getElementById('notification-dropdown');
        const profileBtn = document.getElementById('profile-dropdown-btn');
        const profileDropdown = document.getElementById('profile-dropdown');
        
        if (notifBtn && notifDropdown) {
            notifBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                notifDropdown.classList.toggle('hidden');
                if (profileDropdown) profileDropdown.classList.add('hidden');
            });
        }
        
        if (profileBtn && profileDropdown) {
            profileBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                profileDropdown.classList.toggle('hidden');
                if (notifDropdown) notifDropdown.classList.add('hidden');
            });
        }
        
        // Close dropdowns on outside click
        document.addEventListener('click', () => {
            if (notifDropdown) notifDropdown.classList.add('hidden');
            if (profileDropdown) profileDropdown.classList.add('hidden');
        });
        
        // --- MODAL CLOSURES ---
        const modalBackdrops = [
            'customer-modal-backdrop',
            'transaction-modal-backdrop',
            'task-modal-backdrop'
        ];
        
        modalBackdrops.forEach(id => {
            const backdrop = document.getElementById(id);
            if (!backdrop) return;
            
            // Close when clicking backdrop background
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) {
                    backdrop.classList.add('hidden');
                }
            });
            
            // Close buttons within modal
            backdrop.querySelectorAll('.close-btn, .btn-ghost').forEach(btn => {
                // If it's a submit button inside a form, don't auto-close without validation
                if (btn.type !== 'submit') {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        backdrop.classList.add('hidden');
                    });
                }
            });
        });
        
        // Slideover close
        const soBackdrop = document.getElementById('customer-profile-slideover-backdrop');
        const soClose = document.getElementById('close-customer-profile-btn');
        
        if (soBackdrop) {
            soBackdrop.addEventListener('click', (e) => {
                if (e.target === soBackdrop) {
                    this.closeCustomerProfile();
                }
            });
        }
        
        if (soClose) {
            soClose.addEventListener('click', () => {
                this.closeCustomerProfile();
            });
        }
        
        // --- FORM SUBMISSIONS ---
        const custForm = document.getElementById('customer-form');
        if (custForm) {
            custForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = new FormData(custForm);
                const data = {
                    cif_hidden: document.getElementById('cust-id-hidden').value,
                    cif: document.getElementById('cust-cif').value,
                    name: document.getElementById('cust-name').value,
                    phone: document.getElementById('cust-phone').value,
                    email: document.getElementById('cust-email').value,
                    segment: document.getElementById('cust-segment').value,
                    type: document.getElementById('cust-type').value,
                    deposit: document.getElementById('cust-deposit').value,
                    loan: document.getElementById('cust-loan').value,
                    address: document.getElementById('cust-address').value,
                    notes: document.getElementById('cust-notes').value
                };
                
                // Helper mapping to simulate FormData fields
                const fakeForm = {
                    get: (name) => data[name]
                };
                window.CustomersModule.handleSaveCustomer(fakeForm);
            });
        }
        
        const txForm = document.getElementById('transaction-form');
        if (txForm) {
            txForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const data = {
                    cif: document.getElementById('tx-cust-cif').value,
                    type: document.getElementById('tx-type').value,
                    amount: document.getElementById('tx-amount').value,
                    account: document.getElementById('tx-account').value,
                    status: document.getElementById('tx-status').value,
                    description: document.getElementById('tx-description').value
                };
                const fakeForm = {
                    get: (name) => data[name]
                };
                window.TransactionsModule.handleCreateTransaction(fakeForm);
            });
        }
        
        const taskForm = document.getElementById('task-form');
        if (taskForm) {
            taskForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const data = {
                    task_id_hidden: document.getElementById('task-id-hidden').value,
                    cif: document.getElementById('task-cust-cif').value,
                    title: document.getElementById('task-title').value,
                    stage: document.getElementById('task-stage').value,
                    priority: document.getElementById('task-priority').value,
                    value: document.getElementById('task-value').value,
                    due: document.getElementById('task-due').value,
                    description: document.getElementById('task-description').value
                };
                const fakeForm = {
                    get: (name) => data[name]
                };
                window.TasksModule.handleSaveTask(fakeForm);
            });
        }
        
        // --- BUTTON QUICK ACTIONS ---
        const quickAddCust = document.getElementById('quick-add-customer-btn');
        const quickAddTx = document.getElementById('quick-add-transaction-btn');
        const mainAddCust = document.getElementById('add-customer-btn');
        const mainAddTx = document.getElementById('new-transaction-btn');
        const mainAddTask = document.getElementById('add-task-btn');
        
        if (quickAddCust) quickAddCust.addEventListener('click', () => window.CustomersModule.showAddCustomerModal());
        if (mainAddCust) mainAddCust.addEventListener('click', () => window.CustomersModule.showAddCustomerModal());
        if (quickAddTx) quickAddTx.addEventListener('click', () => window.TransactionsModule.showTransactionModal());
        if (mainAddTx) mainAddTx.addEventListener('click', () => window.TransactionsModule.showTransactionModal());
        if (mainAddTask) mainAddTask.addEventListener('click', () => window.TasksModule.showAddTaskModal());
    },
    
    showCustomerProfile: function(cif) {
        const customer = window.CRMData.getCustomers().find(c => c.cif === cif);
        if (customer && window.CustomersModule) {
            window.CustomersModule.populateSlideover(customer);
            
            const slideoverBackdrop = document.getElementById('customer-profile-slideover-backdrop');
            slideoverBackdrop.classList.remove('hidden');
            
            // Re-render icons in slide-over
            if (window.lucide) {
                window.lucide.createIcons({
                    attrs: { class: 'lucide-icon' },
                    nameAttr: 'data-lucide'
                });
            }
        }
    },
    
    closeCustomerProfile: function() {
        const slideoverBackdrop = document.getElementById('customer-profile-slideover-backdrop');
        if (slideoverBackdrop) {
            slideoverBackdrop.classList.add('hidden');
        }
        // Collapsed interaction form clean
        const intForm = document.getElementById('interaction-form');
        if (intForm) {
            intForm.classList.add('hidden');
            intForm.reset();
        }
    },
    
    initSearch: function() {
        const searchInput = document.getElementById('global-search-input');
        const searchDropdown = document.getElementById('search-results-dropdown');
        
        if (!searchInput || !searchDropdown) return;
        
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            
            if (query.length < 2) {
                searchDropdown.classList.add('hidden');
                return;
            }
            
            const customers = window.CRMData.getCustomers();
            const filtered = customers.filter(c => 
                c.name.toLowerCase().includes(query) || 
                c.cif.includes(query) || 
                c.phone.includes(query)
            );
            
            searchDropdown.innerHTML = '';
            
            // Section Header
            const header = document.createElement('div');
            header.className = 'search-result-section';
            header.innerText = `Khách hàng tìm thấy (${filtered.length})`;
            searchDropdown.appendChild(header);
            
            if (filtered.length === 0) {
                const empty = document.createElement('div');
                empty.className = 'search-result-item';
                empty.style.color = 'var(--text-secondary)';
                empty.style.fontSize = '0.85rem';
                empty.innerText = 'Không có kết quả trùng khớp';
                searchDropdown.appendChild(empty);
            } else {
                filtered.slice(0, 5).forEach(c => {
                    const item = document.createElement('div');
                    item.className = 'search-result-item';
                    item.setAttribute('data-cif', c.cif);
                    
                    item.innerHTML = `
                        <div class="search-result-info">
                            <span class="search-result-title">${c.name}</span>
                            <span class="search-result-desc">CIF: ${c.cif} | SĐT: ${c.phone}</span>
                        </div>
                        <span class="badge ${c.segment === 'Diamond Elite' ? 'badge-purple' : c.segment === 'Diamond' ? 'badge-gold' : c.segment === 'Gold' ? 'badge-warning' : 'badge-blue'}">${c.segment}</span>
                    `;
                    
                    item.addEventListener('click', () => {
                        searchDropdown.classList.add('hidden');
                        searchInput.value = '';
                        this.showCustomerProfile(c.cif);
                    });
                    
                    searchDropdown.appendChild(item);
                });
            }
            
            searchDropdown.classList.remove('hidden');
        });
        
        // Prevent click outside search from closing immediately if typing
        searchInput.addEventListener('click', (e) => {
            e.stopPropagation();
            if (searchInput.value.trim().length >= 2) {
                searchDropdown.classList.remove('hidden');
            }
        });
        
        // Close search result on global click
        document.addEventListener('click', () => {
            searchDropdown.classList.add('hidden');
        });
    }
};

// Start application when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    window.App = App;
    App.init();
});
