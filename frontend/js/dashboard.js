document.addEventListener('DOMContentLoaded', function() {
    // Cek authentication
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Update user info di header
    document.getElementById('currentUser').textContent = user.username;

    // Initialize dashboard
    initDashboard();
    setupEventListeners();
});

function initDashboard() {
    loadDashboardData();
    loadRooms();
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    });

    // Room Management
    document.getElementById('addRoomBtn').addEventListener('click', showRoomModal);
    document.getElementById('cancelRoomBtn').addEventListener('click', hideRoomModal);
    document.getElementById('roomForm').addEventListener('submit', handleRoomSubmit);

    // Tenant Management
    document.getElementById('addTenantBtn').addEventListener('click', showTenantModal);
    document.getElementById('cancelTenantBtn').addEventListener('click', hideTenantModal);
    document.getElementById('tenantForm').addEventListener('submit', handleTenantSubmit);

    // Payment Management
    document.getElementById('addPaymentBtn').addEventListener('click', showPaymentModal);
    document.getElementById('cancelPaymentBtn').addEventListener('click', hidePaymentModal);
    document.getElementById('paymentForm').addEventListener('submit', handlePaymentSubmit);
}

// Page Navigation
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page-content').forEach(page => {
        page.classList.remove('active');
    });

    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Show selected page
    document.getElementById(pageName + 'Page').classList.add('active');
    
    // Activate corresponding nav link
    document.querySelector(`[data-page="${pageName}"]`).classList.add('active');
    
    // Update page title
    document.getElementById('pageTitle').textContent = 
        pageName.charAt(0).toUpperCase() + pageName.slice(1);

    // Load page-specific data
    if (pageName === 'dashboard') {
        loadDashboardData();
    } else if (pageName === 'rooms') {
        loadRooms();
    } else if (pageName === 'tenants') {
        loadTenants();
    } else if (pageName === 'payments') {
        loadPayments();
    }
}

// ==================== DASHBOARD FUNCTIONS ====================
async function loadDashboardData() {
    try {
        const rooms = await ApiService.getRooms();
        
        // Calculate stats
        const totalRooms = rooms.data.length;
        const occupiedRooms = rooms.data.filter(room => room.status === 'terisi').length;
        const availableRooms = rooms.data.filter(room => room.status === 'kosong').length;
        
        // Calculate monthly income (contoh sederhana)
        const monthlyIncome = rooms.data
            .filter(room => room.status === 'terisi')
            .reduce((sum, room) => sum + parseFloat(room.price_monthly), 0);

        // Update UI
        document.getElementById('totalRooms').textContent = totalRooms;
        document.getElementById('occupiedRooms').textContent = occupiedRooms;
        document.getElementById('availableRooms').textContent = availableRooms;
        document.getElementById('monthlyIncome').textContent = 
            formatCurrency(monthlyIncome);

    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showNotification('Gagal memuat data dashboard', 'error');
    }
}

// ==================== ROOMS MANAGEMENT ====================
async function loadRooms() {
    try {
        const response = await ApiService.getRooms();
        displayRooms(response.data);
    } catch (error) {
        console.error('Error loading rooms:', error);
        showNotification('Gagal memuat data kamar', 'error');
    }
}

function displayRooms(rooms) {
    const roomsContainer = document.getElementById('roomsList');
    
    if (rooms.length === 0) {
        roomsContainer.innerHTML = '<p class="no-data">Belum ada kamar terdaftar</p>';
        return;
    }

    roomsContainer.innerHTML = rooms.map(room => `
        <div class="room-card ${room.status}">
            <div class="room-header">
                <div class="room-number">Kamar ${room.room_number}</div>
                <span class="room-status status-${room.status}">
                    ${getStatusText(room.status)}
                </span>
            </div>
            <div class="room-price">${formatCurrency(room.price_monthly)}/bulan</div>
            <div class="room-facilities">${room.facilities || 'Tidak ada fasilitas'}</div>
            <div class="room-actions">
                <button class="btn-small" onclick="editRoom(${room.id})">Edit</button>
                <button class="btn-small btn-danger" onclick="deleteRoom(${room.id})">Hapus</button>
            </div>
        </div>
    `).join('');
}

// Room Modal Functions
function showRoomModal() {
    document.getElementById('roomModal').style.display = 'flex';
    document.getElementById('roomForm').reset();
}

function hideRoomModal() {
    document.getElementById('roomModal').style.display = 'none';
}

async function handleRoomSubmit(e) {
    e.preventDefault();
    
    const roomData = {
        room_number: document.getElementById('roomNumber').value,
        price_monthly: parseFloat(document.getElementById('roomPrice').value),
        facilities: document.getElementById('roomFacilities').value,
        status: 'kosong'
    };

    try {
        await ApiService.createRoom(roomData);
        hideRoomModal();
        loadRooms();
        loadDashboardData(); // Refresh stats
        showNotification('Kamar berhasil ditambahkan', 'success');
    } catch (error) {
        console.error('Error creating room:', error);
        showNotification('Gagal menambahkan kamar', 'error');
    }
}

// Room Actions
async function deleteRoom(roomId) {
    if (!confirm('Apakah Anda yakin ingin menghapus kamar ini?')) {
        return;
    }

    try {
        await ApiService.deleteRoom(roomId);
        loadRooms();
        loadDashboardData(); // Refresh stats
        showNotification('Kamar berhasil dihapus', 'success');
    } catch (error) {
        console.error('Error deleting room:', error);
        showNotification('Gagal menghapus kamar', 'error');
    }
}

function editRoom(roomId) {
    // Untuk sekarang, kita buka modal edit
    // Nanti bisa dikembangkan dengan form edit
    showRoomModal();
    // TODO: Load room data ke form
    showNotification('Fitur edit akan segera tersedia', 'info');
}

// ==================== TENANTS MANAGEMENT ====================
async function loadTenants() {
    try {
        const response = await ApiService.getTenants();
        displayTenants(response.data);
    } catch (error) {
        console.error('Error loading tenants:', error);
        showNotification('Gagal memuat data penghuni', 'error');
    }
}

function displayTenants(tenants) {
    const tenantsContainer = document.getElementById('tenantsList');
    
    if (tenants.length === 0) {
        tenantsContainer.innerHTML = '<p class="no-data">Belum ada penghuni terdaftar</p>';
        return;
    }

    tenantsContainer.innerHTML = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Nama</th>
                    <th>Kamar</th>
                    <th>No. HP</th>
                    <th>Kontrak</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                ${tenants.map(tenant => `
                    <tr>
                        <td>${tenant.name}</td>
                        <td>${tenant.room_number || 'Tidak ada'}</td>
                        <td>${tenant.phone || '-'}</td>
                        <td>${formatDate(tenant.contract_start)} - ${formatDate(tenant.contract_end)}</td>
                        <td class="action-buttons">
                            <button class="btn-small" onclick="editTenant(${tenant.id})">Edit</button>
                            <button class="btn-small btn-danger" onclick="deleteTenant(${tenant.id})">Hapus</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Tenant Modal Functions
async function showTenantModal() {
    try {
        // Load available rooms untuk dropdown
        const roomsResponse = await ApiService.getRooms();
        const availableRooms = roomsResponse.data.filter(room => room.status === 'kosong');
        
        const roomSelect = document.getElementById('tenantRoom');
        roomSelect.innerHTML = '<option value="">Pilih Kamar</option>' +
            availableRooms.map(room => 
                `<option value="${room.id}">${room.room_number} - ${formatCurrency(room.price_monthly)}</option>`
            ).join('');
        
        document.getElementById('tenantModal').style.display = 'flex';
        document.getElementById('tenantForm').reset();
    } catch (error) {
        console.error('Error loading rooms for tenant modal:', error);
        showNotification('Gagal memuat data kamar', 'error');
    }
}

function hideTenantModal() {
    document.getElementById('tenantModal').style.display = 'none';
}

async function handleTenantSubmit(e) {
    e.preventDefault();
    
    const tenantData = {
        name: document.getElementById('tenantName').value,
        phone: document.getElementById('tenantPhone').value,
        room_id: parseInt(document.getElementById('tenantRoom').value),
        contract_start: document.getElementById('contractStart').value,
        contract_end: document.getElementById('contractEnd').value
    };

    try {
        await ApiService.createTenant(tenantData);
        
        // Update room status to 'terisi'
        await ApiService.updateRoomStatus(tenantData.room_id, 'terisi');
        
        hideTenantModal();
        loadTenants();
        loadRooms(); // Refresh rooms list
        loadDashboardData(); // Refresh stats
        showNotification('Penghuni berhasil ditambahkan', 'success');
    } catch (error) {
        console.error('Error creating tenant:', error);
        showNotification('Gagal menambahkan penghuni', 'error');
    }
}

// Tenant Actions
async function deleteTenant(tenantId) {
    if (!confirm('Apakah Anda yakin ingin menghapus penghuni ini?')) {
        return;
    }

    try {
        await ApiService.deleteTenant(tenantId);
        loadTenants();
        loadDashboardData(); // Refresh stats
        showNotification('Penghuni berhasil dihapus', 'success');
    } catch (error) {
        console.error('Error deleting tenant:', error);
        showNotification('Gagal menghapus penghuni', 'error');
    }
}

function editTenant(tenantId) {
    showNotification('Fitur edit penghuni akan segera tersedia', 'info');
}

// ==================== PAYMENTS MANAGEMENT ====================
async function loadPayments() {
    try {
        const response = await ApiService.getPayments();
        displayPayments(response.data);
    } catch (error) {
        console.error('Error loading payments:', error);
        showNotification('Gagal memuat data pembayaran', 'error');
    }
}

function displayPayments(payments) {
    const paymentsContainer = document.getElementById('paymentsList');
    
    if (payments.length === 0) {
        paymentsContainer.innerHTML = '<p class="no-data">Belum ada data pembayaran</p>';
        return;
    }

    paymentsContainer.innerHTML = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Penghuni</th>
                    <th>Kamar</th>
                    <th>Bulan</th>
                    <th>Jumlah</th>
                    <th>Status</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                ${payments.map(payment => `
                    <tr>
                        <td>${payment.tenant_name}</td>
                        <td>${payment.room_number}</td>
                        <td>${formatPaymentMonth(payment.month)}</td>
                        <td>${formatCurrency(payment.amount)}</td>
                        <td><span class="status-badge status-${payment.status}">${getPaymentStatusText(payment.status)}</span></td>
                        <td class="action-buttons">
                            <button class="btn-small" onclick="updatePaymentStatus(${payment.id}, 'lunas')">Lunas</button>
                            <button class="btn-small" onclick="updatePaymentStatus(${payment.id}, 'pending')">Pending</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Payment Modal Functions
async function showPaymentModal() {
    try {
        // Load tenants untuk dropdown
        const tenantsResponse = await ApiService.getTenants();
        const tenantSelect = document.getElementById('paymentTenant');
        tenantSelect.innerHTML = '<option value="">Pilih Penghuni</option>' +
            tenantsResponse.data.map(tenant => 
                `<option value="${tenant.id}" data-price="${tenant.price_monthly}">${tenant.name} - ${tenant.room_number}</option>`
            ).join('');
        
        // Set default amount ketika tenant dipilih
        tenantSelect.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            const price = selectedOption.getAttribute('data-price');
            if (price) {
                document.getElementById('paymentAmount').value = price;
            }
        });
        
        document.getElementById('paymentModal').style.display = 'flex';
        document.getElementById('paymentForm').reset();
        
        // Set default month ke bulan ini
        const now = new Date();
        document.getElementById('paymentMonth').value = now.toISOString().substring(0, 7);
        
    } catch (error) {
        console.error('Error loading tenants for payment modal:', error);
        showNotification('Gagal memuat data penghuni', 'error');
    }
}

function hidePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

async function handlePaymentSubmit(e) {
    e.preventDefault();
    
    const paymentData = {
        tenant_id: parseInt(document.getElementById('paymentTenant').value),
        amount: parseFloat(document.getElementById('paymentAmount').value),
        month: document.getElementById('paymentMonth').value,
        status: document.getElementById('paymentStatus').value
    };

    try {
        await ApiService.createPayment(paymentData);
        hidePaymentModal();
        loadPayments();
        showNotification('Pembayaran berhasil dicatat', 'success');
    } catch (error) {
        console.error('Error creating payment:', error);
        showNotification('Gagal mencatat pembayaran', 'error');
    }
}

// Payment Actions
async function updatePaymentStatus(paymentId, status) {
    try {
        await ApiService.updatePaymentStatus(paymentId, status);
        loadPayments();
        showNotification(`Status pembayaran diubah menjadi ${getPaymentStatusText(status)}`, 'success');
    } catch (error) {
        console.error('Error updating payment status:', error);
        showNotification('Gagal mengubah status pembayaran', 'error');
    }
}

// ==================== UTILITY FUNCTIONS ====================
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

function formatDate(dateString) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID');
}

function formatPaymentMonth(monthString) {
    if (!monthString) return '-';
    const [year, month] = monthString.split('-');
    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
}

function getStatusText(status) {
    const statusMap = {
        'kosong': 'Kosong',
        'terisi': 'Terisi',
        'maintenance': 'Maintenance'
    };
    return statusMap[status] || status;
}

function getPaymentStatusText(status) {
    const statusMap = {
        'lunas': 'Lunas',
        'pending': 'Pending',
        'telat': 'Telat'
    };
    return statusMap[status] || status;
}

function showNotification(message, type = 'info') {
    // Buat notifikasi sederhana
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#bee5eb'};
        border-radius: 5px;
        z-index: 1000;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}