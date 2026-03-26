// =============================================
// shared.js — FreshMart POS Shared Data & Logic
// Used by all 6 pages
// =============================================

// ---- Product Database ----
const products = [
    { id: 1, name: 'Fresh Milk', category: 'Dairy', price: 65, stock: 45, icon: '🥛', barcode: '1001' },
    { id: 2, name: 'Whole Wheat Bread', category: 'Bakery', price: 40, stock: 30, icon: '🍞', barcode: '1002' },
    { id: 3, name: 'Red Apples', category: 'Fruits', price: 180, stock: 25, icon: '🍎', barcode: '1003' },
    { id: 4, name: 'Bananas', category: 'Fruits', price: 60, stock: 40, icon: '🍌', barcode: '1004' },
    { id: 5, name: 'Fresh Tomatoes', category: 'Vegetables', price: 45, stock: 35, icon: '🍅', barcode: '1005' },
    { id: 6, name: 'Potatoes', category: 'Vegetables', price: 30, stock: 50, icon: '🥔', barcode: '1006' },
    { id: 7, name: 'Onions', category: 'Vegetables', price: 35, stock: 45, icon: '🧅', barcode: '1007' },
    { id: 8, name: 'Chicken Eggs', category: 'Dairy', price: 90, stock: 20, icon: '🥚', barcode: '1008' },
    { id: 9, name: 'Basmati Rice', category: 'Grains', price: 180, stock: 30, icon: '🍚', barcode: '1009' },
    { id: 10, name: 'Wheat Flour', category: 'Grains', price: 85, stock: 25, icon: '🌾', barcode: '1010' },
    { id: 11, name: 'Cooking Oil', category: 'Cooking', price: 220, stock: 18, icon: '🛢️',barcode: '1011' },
    { id: 12, name: 'Tea Powder', category: 'Beverages', price: 145, stock: 22, icon: '🍵',barcode: '1012' },
    { id: 13, name: 'Coffee Powder', category: 'Beverages', price: 280, stock: 15, icon: '☕',barcode: '1013' },
    { id: 14, name: 'Sugar', category: 'Cooking', price: 55, stock: 40, icon: '🍬',barcode: '1014' },
    { id: 15, name: 'Salt', category: 'Cooking', price: 25, stock: 50, icon: '🧂',barcode: '1015' },
    { id: 16, name: 'Yogurt', category: 'Dairy', price: 55, stock: 28, icon: '🥛',barcode: '1016' },
    { id: 17, name: 'Cheese Slices', category: 'Dairy', price: 120, stock: 20, icon: '🧀',barcode: '1017'},
    { id: 18, name: 'Orange Juice', category: 'Beverages', price: 95, stock: 25, icon: '🧃',barcode: '1018' },
    { id: 19, name: 'Mineral Water', category: 'Beverages', price: 20, stock: 60, icon: '💧',barcode: '1019' },
    { id: 20, name: 'Pasta', category: 'Grains', price: 110, stock: 18, icon: '🍝',barcode: '1020' },
    { id: 21, name: 'Noodles', category: 'Grains', price: 75, stock: 30, icon: '🍜',barcode: '1021' },
    { id: 22, name: 'Biscuits', category: 'Snacks', price: 45, stock: 35, icon: '🍪',barcode: '1022' },
    { id: 23, name: 'Chips', category: 'Snacks', price: 30, stock: 40, icon: '🥔',barcode: '1023' },
    { id: 24, name: 'Chocolates', category: 'Snacks', price: 85, stock: 25, icon: '🍫',barcode: '1024' }
];

// ---- Shared: Date/Time ----
function updateDateTime() {
    const el = document.getElementById('dateTime');
    if (!el) return;
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    el.textContent = new Date().toLocaleDateString('en-IN', options);
}

// ---- Shared: Sidebar active nav highlight ----
function setActiveNav() {
    const page = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page && page.includes(item.dataset.page)) {
            item.classList.add('active');
        }
    });
}

// ---- Shared: Sidebar HTML (injected by each page) ----
function renderSidebar(activePage) {
    const pages = [
        { key: 'pos',        icon: '🏪', label: 'Point of Sale',      file: 'pos.html' },
        { key: 'dashboard',  icon: '📊', label: 'Dashboard',           file: 'dashboard.html' },
        { key: 'inventory',  icon: '📦', label: 'Inventory',           file: 'inventory.html' },
        { key: 'reports',    icon: '📝', label: 'Reports',             file: 'reports.html' },
        { key: 'customers',  icon: '👥', label: 'Customers',           file: 'customers.html' },
        { key: 'settings',   icon: '⚙️', label: 'Settings',            file: 'settings.html' },
    ];
    return `
    <div class="sidebar">
        <div class="logo">
            <h1><div class="logo-icon">🛒</div>FreshMart POS</h1>
        </div>
        <div class="nav-menu">
            ${pages.map(p => `
                <div class="nav-item ${activePage === p.key ? 'active' : ''}" onclick="location.href='${p.file}'">
                    <span class="nav-icon">${p.icon}</span>${p.label}
                </div>`).join('')}
        </div>
    </div>`;
}

// ---- Shared: Header HTML ----
function renderHeader(title) {
    return `
    <div class="header">
        <div class="header-left">
            <div>
                <div class="header-title">${title}</div>
                <div class="date-time" id="dateTime"></div>
            </div>
        </div>
        <div class="header-right">
            <div class="user-info">
                <div class="user-details">
                    <div class="user-name">Cashier 01</div>
                    <div class="user-role">Store Manager</div>
                </div>
                <div class="user-avatar">CM</div>
            </div>
        </div>
    </div>`;
}
