/**
 * MÓDULO DE REPORTES
 * Generar reportes de ventas, inventarios y análisis
 */

const ReportesModule = {
    render: function() {
        const salesReport = dataManager.getSalesReport();
        const inventoryReport = dataManager.getInventoryReport();
        const purchaseReport = dataManager.getPurchaseReport();

        return `
            <div class="row g-4 mb-4">
                <div class="col-lg-3">
                    <div class="card">
                        <div class="card-body">
                            <h6 class="text-muted mb-2">Total de Ventas</h6>
                            <h3 class="text-primary">${salesReport.totalSales}</h3>
                            <small class="text-success"><i class="fas fa-arrow-up"></i> vs periodo anterior</small>
                        </div>
                    </div>
                </div>

                <div class="col-lg-3">
                    <div class="card">
                        <div class="card-body">
                            <h6 class="text-muted mb-2">Ingresos Totales</h6>
                            <h3 class="text-success">Bs. ${salesReport.totalRevenue.toFixed(2)}</h3>
                            <small class="text-success"><i class="fas fa-arrow-up"></i> ${(salesReport.totalRevenue * 0.15).toFixed(2)} vs período</small>
                        </div>
                    </div>
                </div>

                <div class="col-lg-3">
                    <div class="card">
                        <div class="card-body">
                            <h6 class="text-muted mb-2">Compras Realizadas</h6>
                            <h3 class="text-warning">Bs. ${purchaseReport.totalSpent.toFixed(2)}</h3>
                            <small class="text-danger"><i class="fas fa-arrow-down"></i> Presupuesto vs real</small>
                        </div>
                    </div>
                </div>

                <div class="col-lg-3">
                    <div class="card">
                        <div class="card-body">
                            <h6 class="text-muted mb-2">Stock Total</h6>
                            <h3 class="text-info">${inventoryReport.totalStock} un.</h3>
                            <small class="text-danger"><i class="fas fa-exclamation"></i> ${inventoryReport.lowStockProducts.length} productos bajo stock</small>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row g-4">
                <div class="col-lg-6">
                    <div class="card">
                        <div class="card-header">
                            <h5 class="mb-0"><i class="fas fa-chart-pie me-2"></i>Distribución de Stock por Categoría</h5>
                        </div>
                        <div class="card-body">
                            <div style="height: 300px;">
                                <canvas id="stockByCategory"></canvas>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-6">
                    <div class="card">
                        <div class="card-header">
                            <h5 class="mb-0"><i class="fas fa-list me-2"></i>Top 5 Productos Vendidos</h5>
                        </div>
                        <div class="card-body">
                            ${renderTopProducts()}
                        </div>
                    </div>
                </div>
            </div>

            <div class="row g-4 mt-4">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h5 class="mb-0"><i class="fas fa-exclamation-triangle me-2"></i>Productos con Bajo Stock</h5>
                        </div>
                        <div class="card-body">
                            ${renderLowStockProducts(inventoryReport)}
                        </div>
                    </div>
                </div>
            </div>

            <div class="row g-4 mt-4">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <div class="d-flex justify-content-between align-items-center">
                                <h5 class="mb-0"><i class="fas fa-download me-2"></i>Exportar Reportes</h5>
                            </div>
                        </div>
                        <div class="card-body">
                            <button class="btn btn-success me-2" onclick="exportSalesReport()">
                                <i class="fas fa-file-csv me-2"></i> Exportar Ventas (CSV)
                            </button>
                            <button class="btn btn-info me-2" onclick="exportInventoryReport()">
                                <i class="fas fa-file-csv me-2"></i> Exportar Inventario (CSV)
                            </button>
                            <button class="btn btn-warning" onclick="exportPurchasesReport()">
                                <i class="fas fa-file-csv me-2"></i> Exportar Compras (CSV)
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    setup: function() {
        createStockByCategoryChart();
    }
};

/**
 * Renderizar top 5 productos vendidos
 */
function renderTopProducts() {
    const sales = dataManager.getSales();
    const details = dataManager.detalleVentas || [];
    
    // Contar cantidad de productos vendidos
    const productSales = {};
    
    if (details.length > 0) {
        details.forEach(detail => {
            const productId = detail.id_producto;
            productSales[productId] = (productSales[productId] || 0) + detail.cantidad;
        });
    }

    const products = dataManager.getProducts();
    const topProducts = products
        .map(p => ({ ...p, vendidos: productSales[p.id_producto] || 0 }))
        .sort((a, b) => b.vendidos - a.vendidos)
        .slice(0, 5);

    if (topProducts.length === 0) {
        return '<p class="text-muted text-center">Sin datos de venta disponibles</p>';
    }

    let html = '<table class="table table-sm">';
    html += '<thead><tr><th>Producto</th><th>Cantidad Vendida</th></tr></thead>';
    html += '<tbody>';

    topProducts.forEach((product, index) => {
        html += `
            <tr>
                <td>${index + 1}. ${product.nombre_producto}</td>
                <td><span class="badge bg-primary">${product.vendidos}</span></td>
            </tr>
        `;
    });

    html += '</tbody></table>';
    return html;
}

/**
 * Renderizar productos con bajo stock
 */
function renderLowStockProducts(report) {
    if (report.lowStockProducts.length === 0) {
        return '<p class="text-success text-center"><i class="fas fa-check-circle me-2"></i>Todos los productos tienen stock adecuado</p>';
    }

    let html = '<table class="table table-sm">';
    html += '<thead><tr><th>Producto</th><th>Categoría</th><th>Stock</th><th>Acción</th></tr></thead>';
    html += '<tbody>';

    report.lowStockProducts.forEach(product => {
        html += `
            <tr>
                <td>${product.nombre_producto}</td>
                <td><span class="badge bg-secondary">${product.categoria}</span></td>
                <td><span class="badge badge-stock-bajo">${product.stock}</span></td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="loadModule('compras')">
                        Realizar Compra
                    </button>
                </td>
            </tr>
        `;
    });

    html += '</tbody></table>';
    return html;
}

/**
 * Crear gráfico de stock por categoría
 */
function createStockByCategoryChart() {
    const products = dataManager.getProducts();
    const categories = {};

    products.forEach(product => {
        if (!categories[product.categoria]) {
            categories[product.categoria] = 0;
        }
        categories[product.categoria] += product.stock;
    });

    const ctx = document.getElementById('stockByCategory');
    if (!ctx) return;

    if (currentChart) currentChart.destroy();

    currentChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(categories),
            datasets: [{
                data: Object.values(categories),
                backgroundColor: [
                    '#8B4513',
                    '#D2691E',
                    '#FFA500',
                    '#FF8C00',
                    '#FF7F50',
                    '#CD853F'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

/**
 * Exportar reporte de ventas
 */
function exportSalesReport() {
    const sales = dataManager.getSales();
    const clients = dataManager.getClients();
    
    const data = sales.map(sale => ({
        'ID Venta': sale.id_venta,
        'Cliente': clients.find(c => c.id_cliente === sale.id_cliente)?.nombre || 'N/A',
        'Fecha': Utils.formatDate(sale.fecha_venta),
        'Total (Bs.)': sale.total_venta,
        'Método Pago': sale.metodo_pago,
        'Estado': sale.estado
    }));

    Utils.exportToCSV('reporte_ventas.csv', data);
    showAlert('Reporte de ventas exportado correctamente', 'success');
}

/**
 * Exportar reporte de inventario
 */
function exportInventoryReport() {
    const products = dataManager.getProducts();
    
    const data = products.map(product => ({
        'ID Producto': product.id_producto,
        'Nombre': product.nombre_producto,
        'Categoría': product.categoria,
        'Precio (Bs.)': product.precio,
        'Stock': product.stock,
        'Estado': product.estado ? 'Activo' : 'Inactivo'
    }));

    Utils.exportToCSV('reporte_inventario.csv', data);
    showAlert('Reporte de inventario exportado correctamente', 'success');
}

/**
 * Exportar reporte de compras
 */
function exportPurchasesReport() {
    const purchases = dataManager.getPurchases();
    const suppliers = dataManager.getSuppliers();
    
    const data = purchases.map(purchase => ({
        'ID Compra': purchase.id_compra,
        'Proveedor': suppliers.find(s => s.id_proveedor === purchase.id_proveedor)?.nombre_proveedor || 'N/A',
        'Fecha': Utils.formatDate(purchase.fecha_compra),
        'Total (Bs.)': purchase.total_compra,
        'Estado': purchase.estado
    }));

    Utils.exportToCSV('reporte_compras.csv', data);
    showAlert('Reporte de compras exportado correctamente', 'success');
}