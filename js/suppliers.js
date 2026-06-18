/**
 * MÓDULO DE GESTIÓN DE PROVEEDORES
 * Administrar información de proveedores (RF-07)
 * Acceso restringido: solo visible y operable por el rol Administrador
 */

const ProveedoresModule = {
    render: function() {
        const suppliers = dataManager.getSuppliers();

        return `
            <div class="row g-4 mb-4">
                <div class="col-md-6">
                    <input type="text" id="searchSupplier" class="form-control" placeholder="Buscar proveedor...">
                </div>
                <div class="col-md-6">
                    <button class="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#supplierModal">
                        <i class="fas fa-plus me-2"></i> Nuevo Proveedor
                    </button>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h5 class="mb-0"><i class="fas fa-industry me-2"></i>Base de Proveedores</h5>
                </div>
                <div class="card-body">
                    <table class="table table-hover" id="suppliersTable">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre del Proveedor</th>
                                <th>Teléfono</th>
                                <th>Correo</th>
                                <th>Dirección</th>
                                <th>Fecha Registro</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${suppliers.map(supplier => `
                                <tr>
                                    <td><small>${supplier.id_proveedor}</small></td>
                                    <td><strong>${supplier.nombre_proveedor}</strong></td>
                                    <td>${supplier.telefono}</td>
                                    <td>${supplier.correo}</td>
                                    <td><small>${supplier.direccion}</small></td>
                                    <td><small>${Utils.formatDate(supplier.fecha_registro)}</small></td>
                                    <td>
                                        <button class="btn btn-sm btn-info" onclick="editSupplier(${supplier.id_proveedor})">
                                            <i class="fas fa-edit"></i>
                                        </button>
                                        <button class="btn btn-sm btn-danger" onclick="deleteSupplier(${supplier.id_proveedor})">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    ${suppliers.length === 0 ? '<p class="text-center text-muted">No hay proveedores registrados</p>' : ''}
                </div>
            </div>

            <!-- Modal de Proveedor -->
            <div class="modal fade" id="supplierModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header bg-dark-brown text-white">
                            <h5 class="modal-title" id="supplierModalTitle">Nuevo Proveedor</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="supplierForm">
                                <input type="hidden" id="supplierId">

                                <div class="mb-3">
                                    <label class="form-label">Nombre del Proveedor *</label>
                                    <input type="text" class="form-control" id="supplierName" required>
                                </div>

                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Teléfono *</label>
                                            <input type="tel" class="form-control" id="supplierPhone" required>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Correo *</label>
                                            <input type="email" class="form-control" id="supplierEmail" required>
                                        </div>
                                    </div>
                                </div>

                                <div class="mb-3">
                                    <label class="form-label">Dirección *</label>
                                    <textarea class="form-control" id="supplierAddress" rows="2" required></textarea>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                            <button type="button" class="btn btn-primary" onclick="saveSupplier()">Guardar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    setup: function() {
        document.getElementById('searchSupplier').addEventListener('input', () => {
            filterSuppliers();
        });

        const supplierModal = document.getElementById('supplierModal');
        supplierModal.addEventListener('show.bs.modal', () => {
            if (!document.getElementById('supplierId').value) {
                document.getElementById('supplierForm').reset();
                document.getElementById('supplierId').value = '';
                document.getElementById('supplierModalTitle').textContent = 'Nuevo Proveedor';
            }
        });
    }
};

/**
 * Filtrar proveedores
 */
function filterSuppliers() {
    const searchTerm = document.getElementById('searchSupplier').value.toLowerCase();
    const rows = document.querySelectorAll('#suppliersTable tbody tr');

    rows.forEach(row => {
        const name = row.cells[1].textContent.toLowerCase();
        const phone = row.cells[2].textContent.toLowerCase();
        const email = row.cells[3].textContent.toLowerCase();

        const matches = name.includes(searchTerm) || phone.includes(searchTerm) || email.includes(searchTerm);
        row.style.display = matches ? '' : 'none';
    });
}

/**
 * Editar proveedor
 */
function editSupplier(supplierId) {
    const supplier = dataManager.getSuppliers().find(s => s.id_proveedor === supplierId);
    if (!supplier) return;

    document.getElementById('supplierId').value = supplier.id_proveedor;
    document.getElementById('supplierName').value = supplier.nombre_proveedor;
    document.getElementById('supplierPhone').value = supplier.telefono;
    document.getElementById('supplierEmail').value = supplier.correo;
    document.getElementById('supplierAddress').value = supplier.direccion;
    document.getElementById('supplierModalTitle').textContent = 'Editar Proveedor';

    const modal = new bootstrap.Modal(document.getElementById('supplierModal'));
    modal.show();
}

/**
 * Guardar proveedor (nuevo o edición)
 */
function saveSupplier() {
    const form = document.getElementById('supplierForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const supplierId = document.getElementById('supplierId').value;
    const supplierData = {
        nombre_proveedor: document.getElementById('supplierName').value,
        telefono: document.getElementById('supplierPhone').value,
        correo: document.getElementById('supplierEmail').value,
        direccion: document.getElementById('supplierAddress').value
    };

    if (supplierId) {
        dataManager.updateSupplier(parseInt(supplierId), supplierData);
        showAlert('Proveedor actualizado correctamente', 'success');
    } else {
        dataManager.addSupplier(supplierData);
        showAlert('Proveedor registrado correctamente', 'success');
    }

    bootstrap.Modal.getInstance(document.getElementById('supplierModal')).hide();
    loadModule('proveedores');
}

/**
 * Eliminar proveedor
 */
function deleteSupplier(supplierId) {
    // Evitar eliminar un proveedor que ya tiene compras registradas, para no romper el historial
    const hasPurchases = dataManager.getPurchases().some(c => c.id_proveedor === supplierId);
    if (hasPurchases) {
        showAlert('No se puede eliminar: este proveedor tiene compras registradas en el historial', 'warning');
        return;
    }

    if (Utils.confirm('¿Estás seguro de que deseas eliminar este proveedor?')) {
        dataManager.deleteSupplier(supplierId);
        showAlert('Proveedor eliminado correctamente', 'success');
        loadModule('proveedores');
    }
}
