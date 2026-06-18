/**
 * MÓDULO DE ADMINISTRACIÓN
 * Gestión de usuarios y roles del sistema (RF-09 / RF-10)
 * Solo visible y accesible para el rol Administrador
 */

const AdministracionModule = {
    render: function() {
        const users = dataManager.getUsers();
        const roles = dataManager.getRoles();

        return `
            <div class="row g-4 mb-4">
                <div class="col-md-6">
                    <input type="text" id="searchUser" class="form-control" placeholder="Buscar usuario...">
                </div>
                <div class="col-md-6">
                    <button class="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#userModal">
                        <i class="fas fa-user-plus me-2"></i> Nuevo Usuario
                    </button>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h5 class="mb-0"><i class="fas fa-users-cog me-2"></i>Usuarios del Sistema</h5>
                </div>
                <div class="card-body">
                    <table class="table table-hover" id="usersTable">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre Completo</th>
                                <th>Usuario</th>
                                <th>Correo</th>
                                <th>Rol</th>
                                <th>Estado</th>
                                <th>Fecha Registro</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${users.map(user => {
                                const role = dataManager.getRoleById(user.id_rol);
                                return `
                                <tr>
                                    <td><small>${user.id_usuario}</small></td>
                                    <td><strong>${user.nombre} ${user.apellido}</strong></td>
                                    <td>${user.usuario}</td>
                                    <td>${user.correo}</td>
                                    <td><span class="badge bg-secondary">${role ? role.nombre_rol : 'Sin rol'}</span></td>
                                    <td>
                                        <span class="badge ${user.estado ? 'bg-success' : 'bg-danger'}">
                                            ${user.estado ? 'Activo' : 'Inactivo'}
                                        </span>
                                    </td>
                                    <td><small>${Utils.formatDate(user.fecha_registro)}</small></td>
                                    <td>
                                        <button class="btn btn-sm btn-info" onclick="editUser(${user.id_usuario})">
                                            <i class="fas fa-edit"></i>
                                        </button>
                                        <button class="btn btn-sm btn-warning" onclick="toggleUserStatus(${user.id_usuario})">
                                            <i class="fas fa-power-off"></i>
                                        </button>
                                        <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id_usuario})">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            `}).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="card mt-4">
                <div class="card-header">
                    <h5 class="mb-0"><i class="fas fa-user-shield me-2"></i>Roles del Sistema</h5>
                </div>
                <div class="card-body">
                    <table class="table table-sm">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre del Rol</th>
                                <th>Descripción</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${roles.map(role => `
                                <tr>
                                    <td><small>${role.id_rol}</small></td>
                                    <td><strong>${role.nombre_rol}</strong></td>
                                    <td>${role.descripcion}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Modal de Usuario -->
            <div class="modal fade" id="userModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header bg-dark-brown text-white">
                            <h5 class="modal-title" id="userModalTitle">Nuevo Usuario</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="userForm">
                                <input type="hidden" id="userId">

                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Nombre *</label>
                                            <input type="text" class="form-control" id="userFirstName" required>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Apellido *</label>
                                            <input type="text" class="form-control" id="userLastName" required>
                                        </div>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Usuario (login) *</label>
                                            <input type="text" class="form-control" id="userUsername" required>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Correo *</label>
                                            <input type="email" class="form-control" id="userEmail" required>
                                        </div>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Contraseña <span id="passwordHint">*</span></label>
                                            <input type="password" class="form-control" id="userPassword">
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Rol *</label>
                                            <select class="form-select" id="userRole" required>
                                                ${dataManager.getRoles().map(role => `
                                                    <option value="${role.id_rol}">${role.nombre_rol}</option>
                                                `).join('')}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div class="mb-3 form-check">
                                    <input type="checkbox" class="form-check-input" id="userStatus" checked>
                                    <label class="form-check-label" for="userStatus">Usuario activo</label>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                            <button type="button" class="btn btn-primary" onclick="saveUser()">Guardar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    setup: function() {
        document.getElementById('searchUser').addEventListener('input', () => {
            filterUsers();
        });

        const userModal = document.getElementById('userModal');
        userModal.addEventListener('show.bs.modal', () => {
            if (!document.getElementById('userId').value) {
                document.getElementById('userForm').reset();
                document.getElementById('userId').value = '';
                document.getElementById('userModalTitle').textContent = 'Nuevo Usuario';
                document.getElementById('userPassword').required = true;
                document.getElementById('passwordHint').textContent = '*';
            }
        });
    }
};

/**
 * Filtrar usuarios
 */
function filterUsers() {
    const searchTerm = document.getElementById('searchUser').value.toLowerCase();
    const rows = document.querySelectorAll('#usersTable tbody tr');

    rows.forEach(row => {
        const fullName = row.cells[1].textContent.toLowerCase();
        const username = row.cells[2].textContent.toLowerCase();
        const email = row.cells[3].textContent.toLowerCase();

        const matches = fullName.includes(searchTerm) || username.includes(searchTerm) || email.includes(searchTerm);
        row.style.display = matches ? '' : 'none';
    });
}

/**
 * Editar usuario
 */
function editUser(userId) {
    const user = dataManager.getUserById(userId);
    if (!user) return;

    document.getElementById('userId').value = user.id_usuario;
    document.getElementById('userFirstName').value = user.nombre;
    document.getElementById('userLastName').value = user.apellido;
    document.getElementById('userUsername').value = user.usuario;
    document.getElementById('userEmail').value = user.correo;
    document.getElementById('userPassword').value = '';
    document.getElementById('userPassword').required = false;
    document.getElementById('passwordHint').textContent = '(dejar en blanco para no cambiar)';
    document.getElementById('userRole').value = user.id_rol;
    document.getElementById('userStatus').checked = user.estado;
    document.getElementById('userModalTitle').textContent = 'Editar Usuario';

    const modal = new bootstrap.Modal(document.getElementById('userModal'));
    modal.show();
}

/**
 * Guardar usuario (nuevo o edición)
 */
function saveUser() {
    const form = document.getElementById('userForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const userId = document.getElementById('userId').value;
    const password = document.getElementById('userPassword').value;

    const userData = {
        nombre: document.getElementById('userFirstName').value,
        apellido: document.getElementById('userLastName').value,
        usuario: document.getElementById('userUsername').value,
        correo: document.getElementById('userEmail').value,
        id_rol: parseInt(document.getElementById('userRole').value),
        estado: document.getElementById('userStatus').checked
    };

    const existing = dataManager.getUserByUsername(userData.usuario);
    if (existing && existing.id_usuario !== parseInt(userId)) {
        showAlert('Ese nombre de usuario ya está en uso', 'danger');
        return;
    }

    if (userId) {
        if (password) {
            userData.contrasena = password;
        }
        dataManager.updateUser(parseInt(userId), userData);
        showAlert('Usuario actualizado correctamente', 'success');
    } else {
        if (!password) {
            showAlert('La contraseña es obligatoria para nuevos usuarios', 'danger');
            return;
        }
        userData.contrasena = password;
        dataManager.addUser(userData);
        showAlert('Usuario registrado correctamente', 'success');
    }

    bootstrap.Modal.getInstance(document.getElementById('userModal')).hide();
    loadModule('administracion');
}

/**
 * Activar / desactivar usuario
 */
function toggleUserStatus(userId) {
    const user = dataManager.getUserById(userId);
    if (!user) return;

    if (user.usuario === authManager.currentUser.usuario) {
        showAlert('No puedes desactivar tu propio usuario', 'warning');
        return;
    }

    dataManager.updateUser(userId, { estado: !user.estado });
    showAlert(`Usuario ${!user.estado ? 'desactivado' : 'activado'} correctamente`, 'success');
    loadModule('administracion');
}

/**
 * Eliminar usuario
 */
function deleteUser(userId) {
    if (userId === authManager.currentUser.id_usuario) {
        showAlert('No puedes eliminar tu propio usuario', 'warning');
        return;
    }

    if (Utils.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
        dataManager.deleteUser(userId);
        showAlert('Usuario eliminado correctamente', 'success');
        loadModule('administracion');
    }
}
