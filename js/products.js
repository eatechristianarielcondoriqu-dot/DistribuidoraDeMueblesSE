/**
 * MÓDULO DE GESTIÓN DE PRODUCTOS
 * Registrar, actualizar y consultar productos
 */

const ProductosModule = {
    render: function() {
        const products = dataManager.getProducts();
        const categories = Utils.getProductCategories();

        return `
            <div class="row g-4 mb-4">
                <div class="col-md-3">
                    <input type="text" id="searchProduct" class="form-control" placeholder="Buscar producto...">
                </div>
                <div class="col-md-3">
                    <select id="filterCategory" class="form-select">
                        <option value="">Todas las categorías</option>
                        ${categories.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                    </select>
                </div>
                <div class="col-md-3">
                    <select id="filterStock" class="form-select">
                        <option value="">Todos los estados</option>
                        <option value="bajo">Stock Bajo (&lt;5)</option>
                        <option value="medio">Stock Medio (5-15)</option>
                        <option value="alto">Stock Alto (&gt;15)</option>
                    </select>
                </div>
                <div class="col-md-3">
                    <button class="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#productModal">
                        <i class="fas fa-plus me-2"></i> Nuevo Producto
                    </button>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h5 class="mb-0"><i class="fas fa-boxes me-2"></i>Inventario de Productos</h5>
                </div>
                <div class="card-body">
                    <table class="table table-hover" id="productsTable">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Producto</th>
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th>Estado</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${products.map(product => `
                                <tr>
                                    <td><small>${product.id_producto}</small></td>
                                    <td>
                                        <strong>${product.nombre_producto}</strong>
                                        <br><small class="text-muted">${product.descripcion}</small>
                                    </td>
                                    <td><span class="badge bg-secondary">${product.categoria}</span></td>
                                    <td>${Utils.formatCurrency(product.precio)}</td>
                                    <td>
                                        ${product.stock < 5 ? `<span class="badge badge-stock-bajo">${product.stock}</span>` : 
                                          product.stock < 15 ? `<span class="badge badge-stock-medio">${product.stock}</span>` :
                                          `<span class="badge badge-stock-alto">${product.stock}</span>`}
                                    </td>
                                    <td>
                                        ${product.estado ? '<span class="badge bg-success">Activo</span>' : '<span class="badge bg-danger">Inactivo</span>'}
                                    </td>
                                    <td>
                                        <button class="btn btn-sm btn-info" onclick="editProduct(${product.id_producto})">
                                            <i class="fas fa-edit"></i>
                                        </button>
                                        <button class="btn btn-sm btn-danger" onclick="deleteProduct(${product.id_producto})">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal de Producto -->
            <div class="modal fade" id="productModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header bg-dark-brown text-white">
                            <h5 class="modal-title" id="productModalTitle">Nuevo Producto</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="productForm">
                                <input type="hidden" id="productId">
                                
                                <div class="mb-3">
                                    <label class="form-label">Nombre del Producto *</label>
                                    <input type="text" class="form-control" id="productName" required>
                                </div>

                                <div class="mb-3">
                                    <label class="form-label">Descripción</label>
                                    <textarea class="form-control" id="productDescription" rows="3"></textarea>
                                </div>

                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Categoría *</label>
                                            <input type="text" class="form-control" id="productCategory" required>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Precio (Bs.) *</label>
                                            <input type="number" class="form-control" id="productPrice" step="0.01" required>
                                        </div>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Stock *</label>
                                            <input type="number" class="form-control" id="productStock" required>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Estado</label>
                                            <select class="form-select" id="productStatus">
                                                <option value="true">Activo</option>
                                                <option value="false">Inactivo</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                            <button type="button" class="btn btn-primary" onclick="saveProduct()">Guardar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    setup: function() {
        // Búsqueda
        document.getElementById('searchProduct').addEventListener('input', (e) => {
            filterProducts();
        });

        // Filtro de categoría
        document.getElementById('filterCategory').addEventListener('change', (e) => {
            filterProducts();
        });

        // Filtro de stock
        document.getElementById('filterStock').addEventListener('change', (e) => {
            filterProducts();
        });

        // Limpiar formulario al abrir modal
        const productModal = document.getElementById('productModal');
        productModal.addEventListener('show.bs.modal', () => {
            document.getElementById('productForm').reset();
            document.getElementById('productId').value = '';
            document.getElementById('productModalTitle').textContent = 'Nuevo Producto';
        });
    }
};

/**
 * Filtrar productos
 */
function filterProducts() {
    const searchTerm = document.getElementById('searchProduct').value.toLowerCase();
    const categoryFilter = document.getElementById('filterCategory').value;
    const stockFilter = document.getElementById('filterStock').value;

    const rows = document.querySelectorAll('#productsTable tbody tr');

    rows.forEach(row => {
        const name = row.cells[1].textContent.toLowerCase();
        const category = row.cells[2].textContent;
        const stock = parseInt(row.cells[4].textContent);

        let matchSearch = name.includes(searchTerm);
        let matchCategory = !categoryFilter || category.includes(categoryFilter);
        let matchStock = true;

        if (stockFilter === 'bajo') matchStock = stock < 5;
        if (stockFilter === 'medio') matchStock = stock >= 5 && stock < 15;
        if (stockFilter === 'alto') matchStock = stock >= 15;

        row.style.display = (matchSearch && matchCategory && matchStock) ? '' : 'none';
    });
}

/**
 * Editar producto
 */
function editProduct(productId) {
    const product = dataManager.getProductById(productId);
    if (!product) return;

    document.getElementById('productId').value = product.id_producto;
    document.getElementById('productName').value = product.nombre_producto;
    document.getElementById('productDescription').value = product.descripcion;
    document.getElementById('productCategory').value = product.categoria;
    document.getElementById('productPrice').value = product.precio;
    document.getElementById('productStock').value = product.stock;
    document.getElementById('productStatus').value = product.estado;
    document.getElementById('productModalTitle').textContent = 'Editar Producto';

    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

/**
 * Guardar producto
 */
function saveProduct() {
    const form = document.getElementById('productForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const productId = document.getElementById('productId').value;
    const productData = {
        nombre_producto: document.getElementById('productName').value,
        descripcion: document.getElementById('productDescription').value,
        categoria: document.getElementById('productCategory').value,
        precio: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        estado: document.getElementById('productStatus').value === 'true'
    };

    if (productId) {
        dataManager.updateProduct(parseInt(productId), productData);
        showAlert('Producto actualizado correctamente', 'success');
    } else {
        dataManager.addProduct(productData);
        showAlert('Producto registrado correctamente', 'success');
    }

    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    loadModule('productos');
}

/**
 * Eliminar producto
 */
function deleteProduct(productId) {
    if (Utils.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
        dataManager.deleteProduct(productId);
        showAlert('Producto eliminado correctamente', 'success');
        loadModule('productos');
    }
}