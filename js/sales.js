/**
 * MÓDULO DE GESTIÓN DE VENTAS
 * Registrar y gestionar ventas con sincronización de inventario
 */

const VentasModule = {
    render: function() {
        const sales = dataManager.getSales();
        const clients = dataManager.getClients();
        const products = dataManager.getProducts();

        return `
            <div class="row g-4 mb-4">
                <div class="col-md-6">
                    <input type="text" id="searchSale" class="form-control" placeholder="Buscar por cliente...">
                </div>
                <div class="col-md-6">
                    <button class="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#saleModal">
                        <i class="fas fa-plus me-2"></i> Nueva Venta
                    </button>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h5 class="mb-0"><i class="fas fa-shopping-cart me-2"></i>Registro de Ventas</h5>
                </div>
                <div class="card-body">
                    <table class="table table-hover" id="salesTable">
                        <thead>
                            <tr>
                                <th>ID Venta</th>
                                <th>Cliente</th>
                                <th>Fecha</th>
                                <th>Total (Bs.)</th>
                                <th>Método Pago</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${sales.map(sale => {
                                const client = clients.find(c => c.id_cliente === sale.id_cliente);
                                return `
                                    <tr>
                                        <td><small>#${sale.id_venta}</small></td>
                                        <td>${client ? `${client.nombre} ${client.apellido}` : 'Sin cliente'}</td>
                                        <td>${Utils.formatDate(sale.fecha_venta)}</td>
                                        <td><strong>${Utils.formatCurrency(sale.total_venta)}</strong></td>
                                        <td><span class="badge bg-info">${sale.metodo_pago}</span></td>
                                        <td><span class="badge bg-success">${sale.estado}</span></td>
                                        <td>
                                            <button class="btn btn-sm btn-info" onclick="viewSale(${sale.id_venta})">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                            <button class="btn btn-sm btn-warning" onclick="printReceipt(${sale.id_venta})">
                                                <i class="fas fa-print"></i>
                                            </button>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal de Venta -->
            <div class="modal fade" id="saleModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header bg-dark-brown text-white">
                            <h5 class="modal-title">Nueva Venta</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="saleForm">
                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Cliente</label>
                                            <select class="form-select" id="saleClient">
                                                <option value="0">Consumidor Final</option>
                                                ${clients.map(c => `<option value="${c.id_cliente}">${c.nombre} ${c.apellido}</option>`).join('')}
                                            </select>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Método de Pago *</label>
                                            <select class="form-select" id="salePaymentMethod" required>
                                                ${Utils.getPaymentMethods().map(method => `<option value="${method}">${method}</option>`).join('')}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div class="mb-3">
                                    <h6>Productos de la Venta</h6>
                                    <div id="saleProducts"></div>
                                    <button type="button" class="btn btn-sm btn-secondary mt-2" onclick="addProductToSale()">
                                        <i class="fas fa-plus me-1"></i> Agregar Producto
                                    </button>
                                </div>

                                <hr>

                                <div class="row">
                                    <div class="col-md-6"></div>
                                    <div class="col-md-6">
                                        <div class="input-group">
                                            <span class="input-group-text">Total (Bs.)</span>
                                            <input type="number" class="form-control" id="saleTotalAmount" readonly value="0">
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                            <button type="button" class="btn btn-primary" onclick="saveSale()">Registrar Venta</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    setup: function() {
        document.getElementById('searchSale').addEventListener('input', () => {
            filterSales();
        });

        const saleModal = document.getElementById('saleModal');
        saleModal.addEventListener('show.bs.modal', () => {
            document.getElementById('saleForm').reset();
            document.getElementById('saleProducts').innerHTML = '';
            addProductToSale();
        });
    }
};

/**
 * Agregar producto a la venta
 */
function addProductToSale() {
    const products = dataManager.getProducts();
    const container = document.getElementById('saleProducts');
    const index = container.children.length;

    const html = `
        <div class="card mb-2" id="saleProductCard${index}">
            <div class="card-body p-2">
                <div class="row align-items-end g-2">
                    <div class="col-md-6">
                        <select class="form-select form-select-sm" id="saleProduct${index}" onchange="updateSaleTotal()">
                            <option value="">Selecciona un producto</option>
                            ${products.map(p => `<option value="${p.id_producto}" data-price="${p.precio}" data-stock="${p.stock}">${p.nombre_producto} (Stock: ${p.stock})</option>`).join('')}
                        </select>
                    </div>
                    <div class="col-md-3">
                        <input type="number" class="form-control form-control-sm" id="saleQty${index}" value="1" min="1" onchange="updateSaleTotal()">
                    </div>
                    <div class="col-md-2">
                        <input type="number" class="form-control form-control-sm" id="salePrice${index}" readonly value="0">
                    </div>
                    <div class="col-md-1">
                        <button type="button" class="btn btn-sm btn-danger" onclick="removeProductFromSale(${index})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML += html;
}

/**
 * Eliminar producto de la venta
 */
function removeProductFromSale(index) {
    const card = document.getElementById(`saleProductCard${index}`);
    if (card) card.remove();
    updateSaleTotal();
}

/**
 * Actualizar total de venta
 */
function updateSaleTotal() {
    const container = document.getElementById('saleProducts');
    let total = 0;

    for (let i = 0; i < container.children.length; i++) {
        const select = document.getElementById(`saleProduct${i}`);
        const qty = document.getElementById(`saleQty${i}`);
        const price = document.getElementById(`salePrice${i}`);

        if (select && select.value) {
            const option = select.options[select.selectedIndex];
            const unitPrice = parseFloat(option.dataset.price);
            const quantity = parseInt(qty.value) || 0;
            const subtotal = unitPrice * quantity;
            
            price.value = subtotal.toFixed(2);
            total += subtotal;
        }
    }

    document.getElementById('saleTotalAmount').value = total.toFixed(2);
}

/**
 * Guardar venta
 */
function saveSale() {
    const clientId = parseInt(document.getElementById('saleClient').value);
    const paymentMethod = document.getElementById('salePaymentMethod').value;
    const total = parseFloat(document.getElementById('saleTotalAmount').value);

    if (total <= 0) {
        showAlert('Debes agregar al menos un producto', 'warning');
        return;
    }

    // Crear venta
    const sale = dataManager.addSale({
        fecha_venta: new Date().toISOString(),
        total_venta: total,
        metodo_pago: paymentMethod,
        id_cliente: clientId,
        id_usuario: authManager.currentUser.id_usuario
    });

    // Agregar detalles de venta y actualizar stock
    const container = document.getElementById('saleProducts');
    for (let i = 0; i < container.children.length; i++) {
        const select = document.getElementById(`saleProduct${i}`);
        const qty = document.getElementById(`saleQty${i}`);
        const price = document.getElementById(`salePrice${i}`);

        if (select && select.value) {
            const productId = parseInt(select.value);
            const quantity = parseInt(qty.value);
            const option = select.options[select.selectedIndex];
            const unitPrice = parseFloat(option.dataset.price);

            // Agregar detalle de venta
            dataManager.addSaleDetail({
                cantidad: quantity,
                precio_unitario: unitPrice,
                subtotal: parseFloat(price.value),
                id_venta: sale.id_venta,
                id_producto: productId
            });

            // Actualizar stock del producto
            const product = dataManager.getProductById(productId);
            dataManager.updateProduct(productId, {
                stock: product.stock - quantity
            });
        }
    }

    showAlert('Venta registrada correctamente', 'success');
    bootstrap.Modal.getInstance(document.getElementById('saleModal')).hide();
    loadModule('ventas');
}

/**
 * Ver detalles de venta
 */
function viewSale(saleId) {
    const sale = dataManager.getSaleById(saleId);
    const details = dataManager.getSaleDetails(saleId);
    const client = dataManager.getClients().find(c => c.id_cliente === sale.id_cliente);

    let html = `
        <div class="card">
            <div class="card-body">
                <p><strong>ID Venta:</strong> #${sale.id_venta}</p>
                <p><strong>Cliente:</strong> ${client ? `${client.nombre} ${client.apellido}` : 'Sin cliente'}</p>
                <p><strong>Fecha:</strong> ${Utils.formatDate(sale.fecha_venta)}</p>
                <p><strong>Método de Pago:</strong> ${sale.metodo_pago}</p>
                
                <h6>Productos</h6>
                <table class="table table-sm">
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Cantidad</th>
                            <th>Precio Unitario</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${details.map(detail => {
                            const product = dataManager.getProductById(detail.id_producto);
                            return `
                                <tr>
                                    <td>${product.nombre_producto}</td>
                                    <td>${detail.cantidad}</td>
                                    <td>${Utils.formatCurrency(detail.precio_unitario)}</td>
                                    <td>${Utils.formatCurrency(detail.subtotal)}</td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
                <p><strong>Total:</strong> ${Utils.formatCurrency(sale.total_venta)}</p>
            </div>
        </div>
    `;

    const content = document.getElementById('moduleContent');
    content.insertBefore(
        Object.assign(document.createElement('div'), { innerHTML: html, className: 'mb-4' }),
        content.firstChild
    );
}

/**
 * Imprimir comprobante
 */
function printReceipt(saleId) {
    const sale = dataManager.getSaleById(saleId);
    const details = dataManager.getSaleDetails(saleId);
    const receipt = Utils.generateReceipt(sale, details);

    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<pre style="font-family: monospace; padding: 20px;">' + Utils.sanitize(receipt) + '</pre>');
    printWindow.document.close();
    printWindow.print();
}

/**
 * Filtrar ventas
 */
function filterSales() {
    const searchTerm = document.getElementById('searchSale').value.toLowerCase();
    const rows = document.querySelectorAll('#salesTable tbody tr');

    rows.forEach(row => {
        const clientName = row.cells[1].textContent.toLowerCase();
        row.style.display = clientName.includes(searchTerm) ? '' : 'none';
    });
}