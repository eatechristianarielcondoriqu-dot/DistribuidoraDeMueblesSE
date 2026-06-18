/**
 * MÓDULO DE AUTENTICACIÓN
 * Gestión de usuarios, sesiones y control de acceso
 */

class AuthManager {
    constructor() {
        this.sessionKey = 'sye_session';
        this.currentUser = this.getSessionUser();
    }

    /**
     * Iniciar sesión
     */
    login(username, password) {
        const user = dataManager.getUserByUsername(username);
        
        if (!user) {
            return { success: false, message: 'Usuario no encontrado' };
        }

        if (user.contrasena !== password) {
            return { success: false, message: 'Contraseña incorrecta' };
        }

        if (!user.estado) {
            return { success: false, message: 'Usuario desactivado' };
        }

        // Crear sesión
        const session = {
            id_usuario: user.id_usuario,
            usuario: user.usuario,
            nombre: user.nombre,
            apellido: user.apellido,
            correo: user.correo,
            id_rol: user.id_rol,
            loginTime: new Date().toISOString()
        };

        localStorage.setItem(this.sessionKey, JSON.stringify(session));
        this.currentUser = session;

        return { success: true, message: 'Sesión iniciada correctamente', user: session };
    }

    /**
     * Cerrar sesión
     */
    logout() {
        localStorage.removeItem(this.sessionKey);
        this.currentUser = null;
        return { success: true, message: 'Sesión cerrada correctamente' };
    }

    /**
     * Obtener usuario actual
     */
    getSessionUser() {
        const sessionData = localStorage.getItem(this.sessionKey);
        return sessionData ? JSON.parse(sessionData) : null;
    }

    /**
     * Verificar si hay sesión activa
     */
    isAuthenticated() {
        return this.currentUser !== null;
    }

    /**
     * Obtener rol del usuario actual
     */
    getCurrentRole() {
        if (!this.currentUser) return null;
        return dataManager.getRoleById(this.currentUser.id_rol);
    }

    /**
     * Verificar permisos del usuario
     */
    hasPermission(roleId) {
        if (!this.currentUser) return false;
        return this.currentUser.id_rol <= roleId;
    }

    /**
     * Verificar si el usuario es administrador
     */
    isAdmin() {
        return this.currentUser && this.currentUser.id_rol === 1;
    }

    /**
     * Verificar si el usuario es vendedor
     */
    isSeller() {
        return this.currentUser && this.currentUser.id_rol === 2;
    }

    /**
     * Verificar si el usuario es almacenero
     */
    isWarehouse() {
        return this.currentUser && this.currentUser.id_rol === 3;
    }

    /**
     * Cambiar contraseña
     */
    changePassword(oldPassword, newPassword) {
        if (!this.currentUser) {
            return { success: false, message: 'No hay sesión activa' };
        }

        const user = dataManager.getUserById(this.currentUser.id_usuario);

        if (user.contrasena !== oldPassword) {
            return { success: false, message: 'Contraseña actual incorrecta' };
        }

        dataManager.updateUser(user.id_usuario, { contrasena: newPassword });
        return { success: true, message: 'Contraseña actualizada correctamente' };
    }
}

// Instancia global
const authManager = new AuthManager();

// Verificar sesión al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    const isIndexPage = location.pathname.endsWith('index.html') || location.pathname.endsWith('/');
    if (!authManager.isAuthenticated() && !isIndexPage) {
        // Calcula la ruta correcta según la profundidad de la carpeta actual (raíz o /html/)
        const isInSubfolder = location.pathname.includes('/html/');
        location.href = isInSubfolder ? '../index.html' : 'index.html';
    }
});