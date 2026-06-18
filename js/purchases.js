/**
 * MÓDULO DE GESTIÓN DE COMPRAS
 * Registrar compras a proveedores
 */

const ComprasModule = {
    render: function() {
        const purchases = dataManager.getPurchases();
        const suppliers = dataManager.getSuppliers();

        return `
            <div class="row g-4 mb-4">
                <div class="col-md-6">
                    <input type="text" id="searchPurchase" class="form-control" placeholder="Buscar por proveedor...">
                </div>
                <div class="col-md-6">
                    <button class="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#purchaseModal">
                        <i class="fas fa-plus me-2"></i> Nueva Compra
                    </button>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h5 class="mb-0"><i class="fas fa-truck me-2"></i>Registro de Compras</h5>
                </div>
                <div class="card-body">
                    <table class="table table-hover" id="purchasesTable">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Proveedor</th>
                                <th>Fecha</th>
                                <th>Total (Bs.)</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${purchases.map(purchase => {
                                const supplier = suppliers.find(s => s.id_proveedor === purchase.id_proveedor);
                                return `
                                    <tr>
                                        <td><small>#${purchase.id_compra}</small></td>
                                        <td>${supplier ? supplier.nombre_proveedor : 'Sin proveedor'}</td>
                                        <td>${Utils.formatDate(purchase.fecha_compra)}</td>
                                        <td><strong>${Utils.formatCurrency(purchase.total_compra)}</strong></td>
                                        <td><span class="badge bg-success">${purchase.estado}</span></td>
                                        <td>
                                            <button class="btn btn-sm btn-info" onclick="viewPurchase(${purchase.id_compra})">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal de Compra -->
            <div class="modal fade" id="purchaseModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header bg-dark-brown text-white">
                            <h5 class="modal-title">Nueva Compra</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="purchaseForm">
                                <div class="mb-3">
                                    <label class="form-label">Proveedor *</label>
                                    <select class="form-select" id="purchaseSupplier" required>
                                        <option value="">Selecciona un proveedor</option>
                                        ${suppliers.map(s => `<option value="${s.id_proveedor}">${s.nombre_proveedor}</option>`).join('')}
                                    </select>
                                </div>

                                <div class="mb-3">
                                    <h6>Productos</h6>
                                    <div id="purchaseProducts"></div>
                                    <button type="button" class="btn btn-sm btn-secondary mt-2" onclick="addProductToPurchase()">
                                        <i class="fas fa-plus me-1"></i> Agregar Producto
                                    </button>
                                </div>

                                <hr>

                                <div class="row">
                                    <div class="col-md-6"></div>
                                    <div class="col-md-6">
                                        <div class="input-group">
                                            <span class="input-group-text">Total (Bs.)</span>
                                            <input type="number" class="form-control" id="purchaseTotalAmount" readonly value="0">
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                            <button type="button" class="btn btn-primary" onclick="savePurchase()">Registrar Compra</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    setup: function() {
        document.getElementById('searchPurchase').addEventListener('input', () => {
            filterPurchases();
        });

        const purchaseModal = document.getElementById('purchaseModal');
        purchaseModal.addEventListener('show.bs.modal', () => {
            document.getElementById('purchaseForm').reset();
            document.getElementById('purchaseProducts').innerHTML = '';
            addProductToPurchase();
        });
    }
};

/**
 * Agregar producto a la compra
 */
function addProductToPurchase() {
    const products = dataManager.getProducts();
    const container = document.getElementById('purchaseProducts');
    const index = container.children.length;

    const html = `
        <div class="card mb-2" id="purchaseProductCard${index}">
            <div class="card-body p-2">
                <div class="row align-items-end g-2">
                    <div class="col-md-6">
                        <select class="form-select form-select-sm" id="purchaseProduct${index}" onchange="updatePurchaseTotal()">
                            <option value="">Selecciona un producto</option>
                            ${products.map(p => `<option value="${p.id_producto}" data-price="${p.precio}">${p.nombre_producto}</option>`).join('')}
                        </select>
                    </div>
                    <div class="col-md-3">
                        <input type="number" class="form-control form-control-sm" id="purchaseQty${index}" value="1" min="1" onchange="updatePurchaseTotal()">
                    </div>
                    <div class="col-md-2">
                        <input type="number" class="form-control form-control-sm" id="purchasePrice${index}" readonly value="0">
                    </div>
                    <div class="col-md-1">
                        <button type="button" class="btn btn-sm btn-danger" onclick="removeProductFromPurchase(${index})">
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
 * Eliminar producto de la compra
 */
function removeProductFromPurchase(index) {
    const card = document.getElementById(`purchaseProductCard${index}`);
    if (card) card.remove();
    updatePurchaseTotal();
}

/**
 * Actualizar total de compra
 */
function updatePurchaseTotal() {
    const container = document.getElementById('purchaseProducts');
    let total = 0;

    for (let i = 0; i < container.children.length; i++) {
        const select = document.getElementById(`purchaseProduct${i}`);
        const qty = document.getElementById(`purchaseQty${i}`);
        const price = document.getElementById(`purchasePrice${i}`);

        if (select && select.value) {
            const option = select.options[select.selectedIndex];
            const unitPrice = parseFloat(option.dataset.price);
            const quantity = parseInt(qty.value) || 0;
            const subtotal = unitPrice * quantity;
            
            price.value = subtotal.toFixed(2);
            total += subtotal;
        }
    }

    document.getElementById('purchaseTotalAmount').value = total.toFixed(2);
}

/**
 * Guardar compra
 */
function savePurchase() {
    const supplierId = parseInt(document.getElementById('purchaseSupplier').value);
    const total = parseFloat(document.getElementById('purchaseTotalAmount').value);

    if (!supplierId) {
        showAlert('Debes seleccionar un proveedor', 'warning');
        return;
    }

    if (total <= 0) {
        showAlert('Debes agregar al menos un producto', 'warning');
        return;
    }

    // Crear compra
    const purchase = dataManager.addPurchase({
        fecha_compra: new Date().toISOString(),
        total_compra: total,
        id_proveedor: supplierId,
        id_usuario: authManager.currentUser.id_usuario
    });

    // Agregar detalles de compra y actualizar stock
    const container = document.getElementById('purchaseProducts');
    for (let i = 0; i < container.children.length; i++) {
        const select = document.getElementById(`purchaseProduct${i}`);
        const qty = document.getElementById(`purchaseQty${i}`);
        const price = document.getElementById(`purchasePrice${i}`);

        if (select && select.value) {
            const productId = parseInt(select.value);
            const quantity = parseInt(qty.value);
            const option = select.options[select.selectedIndex];
            const unitPrice = parseFloat(option.dataset.price);

            // Agregar detalle de compra
            dataManager.addPurchaseDetail({
                cantidad: quantity,
                costo_unitario: unitPrice,
                subtotal: parseFloat(price.value),
                id_compra: purchase.id_compra,
                id_producto: productId
            });

            // Actualizar stock del producto
            const product = dataManager.getProductById(productId);
            dataManager.updateProduct(productId, {
                stock: product.stock + quantity
            });
        }
    }

    showAlert('Compra registrada correctamente', 'success');
    bootstrap.Modal.getInstance(document.getElementById('purchaseModal')).hide();
    loadModule('compras');
}

/**
 * Ver detalles de compra
 */
function viewPurchase(purchaseId) {
    const purchase = dataManager.getPurchaseById(purchaseId);
    const details = dataManager.getPurchaseDetails(purchaseId);
    const supplier = dataManager.getSuppliers().find(s => s.id_proveedor === purchase.id_proveedor);

    let html = `
        <div class="card">
            <div class="card-body">
                <p><strong>ID Compra:</strong> #${purchase.id_compra}</p>
                <p><strong>Proveedor:</strong> ${supplier ? supplier.nombre_proveedor : 'Sin proveedor'}</p>
                <p><strong>Fecha:</strong> ${Utils.formatDate(purchase.fecha_compra)}</p>
                
                <h6>Productos</h6>
                <table class="table table-sm">
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Cantidad</th>
                            <th>Costo Unitario</th>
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
                                    <td>${Utils.formatCurrency(detail.costo_unitario)}</td>
                                    <td>${Utils.formatCurrency(detail.subtotal)}</td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
                <p><strong>Total:</strong> ${Utils.formatCurrency(purchase.total_compra)}</p>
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
 * Filtrar compras
 */
function filterPurchases() {
    const searchTerm = document.getElementById('searchPurchase').value.toLowerCase();
    const rows = document.querySelectorAll('#purchasesTable tbody tr');

    rows.forEach(row => {
        const supplierName = row.cells[1].textContent.toLowerCase();
        row.style.display = supplierName.includes(searchTerm) ? '' : 'none';
    });
}