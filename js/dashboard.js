/**
 * SCRIPT DEL DASHBOARD
 * Gestión principal del sistema después de autenticación
 */

let currentModule = 'inicio';
let currentChart = null;

document.addEventListener('DOMContentLoaded', () => {
    // Verificar autenticación
    if (!authManager.isAuthenticated()) {
        location.href = '../index.html';
        return;
    }

    // Cargar información del usuario
    loadUserInfo();

    // Mostrar/ocultar menú de administración y proveedores (solo admin)
    if (authManager.isAdmin()) {
        document.getElementById('adminMenu').style.display = 'flex';
        document.getElementById('suppliersMenu').style.display = 'flex';
    }

    // Cargar módulo inicial
    loadModule('inicio');
});

/**
 * Cargar información del usuario
 */
function loadUserInfo() {
    const user = authManager.currentUser;
    const userNameEl = document.getElementById('userName');
    const userInfoEl = document.getElementById('userInfo');

    if (user) {
        const fullName = `${user.nombre} ${user.apellido}`;
        const role = dataManager.getRoleById(user.id_rol);
        
        userNameEl.textContent = fullName;
        userInfoEl.textContent = `${fullName} (${role.nombre_rol})`;
    }
}

/**
 * Cargar módulos dinámicamente
 * @param {string} moduleName - nombre del módulo a cargar
 * @param {HTMLElement} [clickedElement] - elemento del menú que disparó la carga (opcional)
 */
function loadModule(moduleName, clickedElement) {
    currentModule = moduleName;

    // Actualizar menú activo
    document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
        item.classList.remove('active');
    });

    // Si se pasó el elemento clickeado, márcalo como activo.
    // Si no (ej. carga inicial programática), busca el menú correspondiente por su atributo data-module.
    const menuItem = clickedElement || document.querySelector(`.menu-item[data-module="${moduleName}"]`);
    if (menuItem) {
        menuItem.classList.add('active');
    }

    // Cargar contenido del módulo
    const content = document.getElementById('moduleContent');
    const title = document.getElementById('pageTitle');

    switch(moduleName) {
        case 'inicio':
            title.textContent = 'Inicio';
            content.innerHTML = renderInicio();
            setupInicio();
            break;
        case 'productos':
            title.textContent = 'Gestión de Productos';
            content.innerHTML = renderProductos();
            setupProductos();
            break;
        case 'ventas':
            title.textContent = 'Gestión de Ventas';
            content.innerHTML = renderVentas();
            setupVentas();
            break;
        case 'compras':
            title.textContent = 'Gestión de Compras';
            content.innerHTML = renderCompras();
            setupCompras();
            break;
        case 'proveedores':
            // Guardia de seguridad: solo el administrador puede acceder a este módulo,
            // incluso si alguien intenta forzar la carga manualmente desde la consola.
            if (!authManager.isAdmin()) {
                title.textContent = 'Acceso denegado';
                content.innerHTML = '<div class="alert alert-danger">No tienes permisos para acceder a este módulo.</div>';
                break;
            }
            title.textContent = 'Gestión de Proveedores';
            content.innerHTML = renderProveedores();
            setupProveedores();
            break;
        case 'clientes':
            title.textContent = 'Gestión de Clientes';
            content.innerHTML = renderClientes();
            setupClientes();
            break;
        case 'reportes':
            title.textContent = 'Reportes';
            content.innerHTML = renderReportes();
            setupReportes();
            break;
        case 'administracion':
            title.textContent = 'Administración';
            content.innerHTML = renderAdministracion();
            setupAdministracion();
            break;
    }
}

/**
 * INICIO - Panel principal
 */
function renderInicio() {
    const salesReport = dataManager.getSalesReport();
    const inventoryReport = dataManager.getInventoryReport();
    const purchaseReport = dataManager.getPurchaseReport();
    const user = authManager.currentUser;

    return `
        <div class="row g-4 mb-4">
            <div class="col-md-3">
                <div class="card">
                    <div class="card-body">
                        <div class="d-flex align-items-center">
                            <div>
                                <p class="text-muted mb-0">Total de Ventas</p>
                                <h3 class="text-primary">${salesReport.totalSales}</h3>
                            </div>
                            <div style="margin-left: auto;">
                                <i class="fas fa-shopping-cart fa-3x" style="color: #8B4513; opacity: 0.3;"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-md-3">
                <div class="card">
                    <div class="card-body">
                        <div class="d-flex align-items-center">
                            <div>
                                <p class="text-muted mb-0">Ingresos Totales</p>
                                <h3 class="text-success">Bs. ${salesReport.totalRevenue.toFixed(2)}</h3>
                            </div>
                            <div style="margin-left: auto;">
                                <i class="fas fa-money-bill-wave fa-3x" style="color: #28a745; opacity: 0.3;"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-md-3">
                <div class="card">
                    <div class="card-body">
                        <div class="d-flex align-items-center">
                            <div>
                                <p class="text-muted mb-0">Stock Total</p>
                                <h3 class="text-info">${inventoryReport.totalStock}</h3>
                            </div>
                            <div style="margin-left: auto;">
                                <i class="fas fa-boxes fa-3x" style="color: #17a2b8; opacity: 0.3;"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-md-3">
                <div class="card">
                    <div class="card-body">
                        <div class="d-flex align-items-center">
                            <div>
                                <p class="text-muted mb-0">Gasto en Compras</p>
                                <h3 class="text-warning">Bs. ${purchaseReport.totalSpent.toFixed(2)}</h3>
                            </div>
                            <div style="margin-left: auto;">
                                <i class="fas fa-truck fa-3x" style="color: #ffc107; opacity: 0.3;"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="row g-4">
            <div class="col-lg-6">
                <div class="card">
                    <div class="card-header">
                        <h5 class="mb-0"><i class="fas fa-chart-line me-2"></i>Ventas Recientes</h5>
                    </div>
                    <div class="card-body">
                        <div style="height: 300px;">
                            <canvas id="ventasChart"></canvas>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-lg-6">
                <div class="card">
                    <div class="card-header">
                        <h5 class="mb-0"><i class="fas fa-exclamation-triangle me-2"></i>Productos con Bajo Stock</h5>
                    </div>
                    <div class="card-body">
                        ${inventoryReport.lowStockProducts.length > 0 ? `
                            <table class="table table-sm">
                                <thead>
                                    <tr>
                                        <th>Producto</th>
                                        <th>Stock</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${inventoryReport.lowStockProducts.map(p => `
                                        <tr>
                                            <td>${p.nombre_producto}</td>
                                            <td><span class="badge badge-stock-bajo">${p.stock}</span></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        ` : `<p class="text-center text-muted">No hay productos con bajo stock</p>`}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function setupInicio() {
    const salesReport = dataManager.getSalesReport();
    
    // Crear gráfico de ventas
    const ctx = document.getElementById('ventasChart');
    if (ctx && currentChart) {
        currentChart.destroy();
    }
    
    if (ctx) {
        const labels = salesReport.sales.map((s, i) => `Venta ${i + 1}`);
        const data = salesReport.sales.map(s => s.total_venta);

        currentChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Monto (Bs.)',
                    data: data,
                    backgroundColor: '#8B4513',
                    borderColor: '#D2691E',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    }
                }
            }
        });
    }
}

/**
 * Cerrar sesión
 */
function logout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        authManager.logout();
        location.href = '../index.html';
    }
}

/**
 * Mostrar alerta
 */
function showAlert(message, type = 'info') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const content = document.getElementById('moduleContent');
    content.insertBefore(alert, content.firstChild);

    setTimeout(() => {
        alert.remove();
    }, 5000);
}

// Importar funciones de módulos
function renderProductos() { return ProductosModule.render(); }
function setupProductos() { ProductosModule.setup(); }
function renderVentas() { return VentasModule.render(); }
function setupVentas() { VentasModule.setup(); }
function renderCompras() { return ComprasModule.render(); }
function setupCompras() { ComprasModule.setup(); }
function renderProveedores() { return ProveedoresModule.render(); }
function setupProveedores() { ProveedoresModule.setup(); }
function renderClientes() { return ClientesModule.render(); }
function setupClientes() { ClientesModule.setup(); }
function renderReportes() { return ReportesModule.render(); }
function setupReportes() { ReportesModule.setup(); }
function renderAdministracion() { return AdministracionModule.render(); }
function setupAdministracion() { AdministracionModule.setup(); }