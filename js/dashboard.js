// ============ DASHBOARD LOGIC ============

class DashboardManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupSidebarNavigation();
        this.loadDashboardData();
        this.initCharts();
    }

    setupSidebarNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateToSection(item.dataset.section);
            });
        });
    }

    navigateToSection(sectionId) {
        // Update nav items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');

        // Update sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');

        // Update title
        const titleMap = {
            'dashboard': 'Dashboard',
            'users': 'User Management',
            'products': 'Product Management',
            'orders': 'Order Management',
            'analytics': 'Analytics',
            'settings': 'Settings'
        };
        document.getElementById('section-title').textContent = titleMap[sectionId] || 'Dashboard';
    }

    loadDashboardData() {
        this.loadUsers();
        this.loadProducts();
        this.loadOrders();
    }

    loadUsers() {
        const tbody = document.getElementById('users-table-body');
        const sampleUsers = [
            { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
            { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
            { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
            { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Editor', status: 'Active' },
            { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'User', status: 'Active' }
        ];

        tbody.innerHTML = sampleUsers.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>
                    <span class="badge ${user.status === 'Active' ? 'badge-success' : 'badge-danger'}">
                        ${user.status}
                    </span>
                </td>
                <td>
                    <button class="btn btn-sm btn-info" onclick="dashboardManager.editUser(${user.id})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="dashboardManager.deleteUser(${user.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    loadProducts() {
        const tbody = document.getElementById('products-table-body');
        const sampleProducts = [
            { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 99.99, stock: 50 },
            { id: 2, name: 'USB-C Cable', category: 'Accessories', price: 19.99, stock: 200 },
            { id: 3, name: 'Phone Case', category: 'Accessories', price: 29.99, stock: 150 },
            { id: 4, name: 'Laptop Stand', category: 'Office', price: 49.99, stock: 75 },
            { id: 5, name: '4K Monitor', category: 'Electronics', price: 399.99, stock: 25 }
        ];

        tbody.innerHTML = sampleProducts.map(product => `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td>${product.stock}</td>
                <td>
                    <button class="btn btn-sm btn-info" onclick="dashboardManager.editProduct(${product.id})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="dashboardManager.deleteProduct(${product.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    loadOrders() {
        const tbody = document.getElementById('orders-table-body');
        const sampleOrders = [
            { id: 'ORD001', customer: 'Jane Smith', amount: 299.99, status: 'Pending', date: '2026-04-25' },
            { id: 'ORD002', customer: 'Bob Johnson', amount: 149.99, status: 'Shipped', date: '2026-04-24' },
            { id: 'ORD003', customer: 'Alice Williams', amount: 499.99, status: 'Delivered', date: '2026-04-23' },
            { id: 'ORD004', customer: 'Charlie Brown', amount: 79.99, status: 'Processing', date: '2026-04-22' },
            { id: 'ORD005', customer: 'Diana Prince', amount: 599.99, status: 'Pending', date: '2026-04-21' }
        ];

        tbody.innerHTML = sampleOrders.map(order => `
            <tr>
                <td>#${order.id}</td>
                <td>${order.customer}</td>
                <td>$${order.amount.toFixed(2)}</td>
                <td>
                    <span class="badge ${this.getOrderBadgeClass(order.status)}">
                        ${order.status}
                    </span>
                </td>
                <td>${order.date}</td>
                <td>
                    <button class="btn btn-sm btn-info" onclick="dashboardManager.viewOrder('${order.id}')">View</button>
                    <button class="btn btn-sm btn-success" onclick="dashboardManager.approveOrder('${order.id}')">Approve</button>
                </td>
            </tr>
        `).join('');
    }

    getOrderBadgeClass(status) {
        const statusMap = {
            'Pending': 'badge-warning',
            'Processing': 'badge-warning',
            'Shipped': 'badge-info',
            'Delivered': 'badge-success',
            'Cancelled': 'badge-danger'
        };
        return statusMap[status] || 'badge-warning';
    }

    editUser(id) {
        showToast(`Editing user ${id}`, 'info');
        // In a real app, open a modal for editing
    }

    deleteUser(id) {
        if (confirm('Are you sure you want to delete this user?')) {
            showToast(`User ${id} deleted`, 'success');
            this.loadUsers();
        }
    }

    editProduct(id) {
        showToast(`Editing product ${id}`, 'info');
    }

    deleteProduct(id) {
        if (confirm('Are you sure you want to delete this product?')) {
            showToast(`Product ${id} deleted`, 'success');
            this.loadProducts();
        }
    }

    viewOrder(id) {
        showToast(`Viewing order ${id}`, 'info');
    }

    approveOrder(id) {
        if (confirm('Approve this order?')) {
            showToast(`Order ${id} approved`, 'success');
            this.loadOrders();
        }
    }

    initCharts() {
        this.drawRevenueChart();
        this.drawUserChart();
    }

    drawRevenueChart() {
        const canvas = document.getElementById('revenueChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.parentElement.offsetWidth - 50;
        const height = 250;

        canvas.width = width;
        canvas.height = height;

        const data = [4000, 5200, 4800, 6100, 5900, 7200, 6800];
        const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const max = Math.max(...data);
        const padding = 40;
        const graphWidth = width - padding * 2;
        const graphHeight = height - padding * 2;
        const barWidth = graphWidth / data.length * 0.6;
        const barGap = graphWidth / data.length * 0.2;

        ctx.fillStyle = '#f9fafb';
        ctx.fillRect(0, 0, width, height);

        // Draw bars
        data.forEach((value, index) => {
            const barHeight = (value / max) * graphHeight;
            const x = padding + index * (barWidth + barGap) + barGap / 2;
            const y = height - padding - barHeight;

            ctx.fillStyle = '#6366f1';
            ctx.fillRect(x, y, barWidth, barHeight);

            // Draw label
            ctx.fillStyle = '#6b7280';
            ctx.font = '12px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(labels[index], x + barWidth / 2, height - 15);
        });
    }

    drawUserChart() {
        const canvas = document.getElementById('userChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.parentElement.offsetWidth - 50;
        const height = 250;

        canvas.width = width;
        canvas.height = height;

        const data = [100, 120, 110, 140, 160, 180, 200];
        const labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'];
        const max = Math.max(...data);
        const padding = 40;
        const graphWidth = width - padding * 2;
        const graphHeight = height - padding * 2;

        ctx.fillStyle = '#f9fafb';
        ctx.fillRect(0, 0, width, height);

        // Draw line
        ctx.strokeStyle = '#8b5cf6';
        ctx.lineWidth = 3;
        ctx.beginPath();

        data.forEach((value, index) => {
            const x = padding + (index / (data.length - 1)) * graphWidth;
            const y = height - padding - (value / max) * graphHeight;

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // Draw points
        data.forEach((value, index) => {
            const x = padding + (index / (data.length - 1)) * graphWidth;
            const y = height - padding - (value / max) * graphHeight;

            ctx.fillStyle = '#8b5cf6';
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
        });
    }
}

// Initialize Dashboard Manager
const dashboardManager = new DashboardManager();
