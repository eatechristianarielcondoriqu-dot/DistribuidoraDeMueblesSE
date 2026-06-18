/**
 * MÓDULO DE GESTIÓN DE CLIENTES
 * Administrar información de clientes
 */

const ClientesModule = {
    render: function() {
        const clients = dataManager.getClients();

        return `
            <div class="row g-4 mb-4">
                <div class="col-md-6">
                    <input type="text" id="searchClient" class="form-control" placeholder="Buscar cliente...">
                </div>
                <div class="col-md-6">
                    <button class="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#clientModal">
                        <i class="fas fa-plus me-2"></i> Nuevo Cliente
                    </button>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h5 class="mb-0"><i class="fas fa-users me-2"></i>Base de Clientes</h5>
                </div>
                <div class="card-body">
                    <table class="table table-hover" id="clientsTable">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre Completo</th>
                                <th>Teléfono</th>
                                <th>Correo</th>
                                <th>Dirección</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${clients.map(client => `
                                <tr>
                                    <td><small>${client.id_cliente}</small></td>
                                    <td><strong>${client.nombre} ${client.apellido}</strong></td>
                                    <td>${client.telefono}</td>
                                    <td>${client.correo}</td>
                                    <td><small>${client.direccion}</small></td>
                                    <td>
                                        <button class="btn btn-sm btn-info" onclick="editClient(${client.id_cliente})">
                                            <i class="fas fa-edit"></i>
                                        </button>
                                        <button class="btn btn-sm btn-danger" onclick="deleteClient(${client.id_cliente})">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal de Cliente -->
            <div class="modal fade" id="clientModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header bg-dark-brown text-white">
                            <h5 class="modal-title" id="clientModalTitle">Nuevo Cliente</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="clientForm">
                                <input type="hidden" id="clientId">
                                
                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Nombre *</label>
                                            <input type="text" class="form-control" id="clientName" required>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Apellido *</label>
                                            <input type="text" class="form-control" id="clientLastName" required>
                                        </div>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Teléfono *</label>
                                            <input type="tel" class="form-control" id="clientPhone" required>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Correo *</label>
                                            <input type="email" class="form-control" id="clientEmail" required>
                                        </div>
                                    </div>
                                </div>

                                <div class="mb-3">
                                    <label class="form-label">Dirección *</label>
                                    <textarea class="form-control" id="clientAddress" rows="2" required></textarea>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                            <button type="button" class="btn btn-primary" onclick="saveClient()">Guardar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    setup: function() {
        document.getElementById('searchClient').addEventListener('input', () => {
            filterClients();
        });

        const clientModal = document.getElementById('clientModal');
        clientModal.addEventListener('show.bs.modal', () => {
            document.getElementById('clientForm').reset();
            document.getElementById('clientId').value = '';
            document.getElementById('clientModalTitle').textContent = 'Nuevo Cliente';
        });
    }
};

/**
 * Filtrar clientes
 */
function filterClients() {
    const searchTerm = document.getElementById('searchClient').value.toLowerCase();
    const rows = document.querySelectorAll('#clientsTable tbody tr');

    rows.forEach(row => {
        const fullName = row.cells[1].textContent.toLowerCase();
        const phone = row.cells[2].textContent.toLowerCase();
        const email = row.cells[3].textContent.toLowerCase();

        const matches = fullName.includes(searchTerm) || phone.includes(searchTerm) || email.includes(searchTerm);
        row.style.display = matches ? '' : 'none';
    });
}

/**
 * Editar cliente
 */
function editClient(clientId) {
    const client = dataManager.getClients().find(c => c.id_cliente === clientId);
    if (!client) return;

    document.getElementById('clientId').value = client.id_cliente;
    document.getElementById('clientName').value = client.nombre;
    document.getElementById('clientLastName').value = client.apellido;
    document.getElementById('clientPhone').value = client.telefono;
    document.getElementById('clientEmail').value = client.correo;
    document.getElementById('clientAddress').value = client.direccion;
    document.getElementById('clientModalTitle').textContent = 'Editar Cliente';

    const modal = new bootstrap.Modal(document.getElementById('clientModal'));
    modal.show();
}

/**
 * Guardar cliente
 */
function saveClient() {
    const form = document.getElementById('clientForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const clientId = document.getElementById('clientId').value;
    const clientData = {
        nombre: document.getElementById('clientName').value,
        apellido: document.getElementById('clientLastName').value,
        telefono: document.getElementById('clientPhone').value,
        correo: document.getElementById('clientEmail').value,
        direccion: document.getElementById('clientAddress').value
    };

    if (clientId) {
        dataManager.updateClient(parseInt(clientId), clientData);
        showAlert('Cliente actualizado correctamente', 'success');
    } else {
        dataManager.addClient(clientData);
        showAlert('Cliente registrado correctamente', 'success');
    }

    bootstrap.Modal.getInstance(document.getElementById('clientModal')).hide();
    loadModule('clientes');
}

/**
 * Eliminar cliente
 */
function deleteClient(clientId) {
    if (Utils.confirm('¿Estás seguro de que deseas eliminar este cliente?')) {
        dataManager.deleteClient(clientId);
        showAlert('Cliente eliminado correctamente', 'success');
        loadModule('clientes');
    }
}