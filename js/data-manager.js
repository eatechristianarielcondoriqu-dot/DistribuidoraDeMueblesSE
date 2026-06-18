/**
 * SISTEMA S & E - GESTOR DE DATOS
 * Simulación de Base de Datos en Memoria/LocalStorage
 */

class DataManager {
    constructor() {
        this.initializeDatabase();
    }

    initializeDatabase() {
        // Verificar si ya existe datos en localStorage
        if (!localStorage.getItem('sye_db')) {
            localStorage.setItem('sye_db', JSON.stringify(this.getDefaultData()));
        }
    }

    getDefaultData() {
        return {
            roles: [
                { id_rol: 1, nombre_rol: 'Administrador', descripcion: 'Control total del sistema' },
                { id_rol: 2, nombre_rol: 'Vendedor', descripcion: 'Gestión de ventas' },
                { id_rol: 3, nombre_rol: 'Almacenero', descripcion: 'Gestión de inventario' },
                { id_rol: 4, nombre_rol: 'Gerente', descripcion: 'Visualización de reportes' }
            ],
            usuarios: [
                {
                    id_usuario: 1,
                    nombre: 'Christian',
                    apellido: 'Ariel',
                    usuario: 'admin',
                    contrasena: '123456',
                    correo: 'admin@sye.com',
                    estado: true,
                    id_rol: 1,
                    fecha_registro: new Date().toISOString()
                },
                {
                    id_usuario: 2,
                    nombre: 'Juan',
                    apellido: 'Pérez',
                    usuario: 'vendedor',
                    contrasena: '123456',
                    correo: 'vendedor@sye.com',
                    estado: true,
                    id_rol: 2,
                    fecha_registro: new Date().toISOString()
                },
                {
                    id_usuario: 3,
                    nombre: 'María',
                    apellido: 'García',
                    usuario: 'almacen',
                    contrasena: '123456',
                    correo: 'almacen@sye.com',
                    estado: true,
                    id_rol: 3,
                    fecha_registro: new Date().toISOString()
                }
            ],
            clientes: [
                {
                    id_cliente: 1,
                    nombre: 'Carlos',
                    apellido: 'López',
                    telefono: '+591 7 1234567',
                    direccion: 'Calle Principal 123, La Paz',
                    correo: 'carlos@email.com',
                    fecha_registro: new Date().toISOString()
                },
                {
                    id_cliente: 2,
                    nombre: 'Ana',
                    apellido: 'Martínez',
                    telefono: '+591 7 7654321',
                    direccion: 'Avenida Central 456, El Alto',
                    correo: 'ana@email.com',
                    fecha_registro: new Date().toISOString()
                }
            ],
            proveedores: [
                {
                    id_proveedor: 1,
                    nombre_proveedor: 'Muebles Finos SA',
                    telefono: '+591 2 4567890',
                    direccion: 'Zona Industrial, La Paz',
                    correo: 'info@mueblesfinos.com',
                    fecha_registro: new Date().toISOString()
                },
                {
                    id_proveedor: 2,
                    nombre_proveedor: 'Distribuidora de Madera',
                    telefono: '+591 2 3456789',
                    direccion: 'Barrio Obrero, La Paz',
                    correo: 'ventas@madera.com',
                    fecha_registro: new Date().toISOString()
                }
            ],
            productos: [
                {
                    id_producto: 1,
                    nombre_producto: 'Sofá Moderno',
                    descripcion: 'Sofá de cuero gris, diseño contemporáneo',
                    categoria: 'Sala',
                    precio: 2500,
                    stock: 15,
                    estado: true,
                    fecha_registro: new Date().toISOString()
                },
                {
                    id_producto: 2,
                    nombre_producto: 'Mesa de Comedor',
                    descripcion: 'Mesa para 6 personas, madera de pino',
                    categoria: 'Comedor',
                    precio: 1200,
                    stock: 8,
                    estado: true,
                    fecha_registro: new Date().toISOString()
                },
                {
                    id_producto: 3,
                    nombre_producto: 'Cama King Size',
                    descripcion: 'Cama con estructura de madera maciza',
                    categoria: 'Dormitorio',
                    precio: 3500,
                    stock: 5,
                    estado: true,
                    fecha_registro: new Date().toISOString()
                },
                {
                    id_producto: 4,
                    nombre_producto: 'Closet Modular',
                    descripcion: 'Armario modular con puertas corredizas',
                    categoria: 'Dormitorio',
                    precio: 2800,
                    stock: 3,
                    estado: true,
                    fecha_registro: new Date().toISOString()
                }
            ],
            ventas: [
                {
                    id_venta: 1,
                    fecha_venta: '2024-01-15T10:30:00Z',
                    total_venta: 5000,
                    metodo_pago: 'Efectivo',
                    id_cliente: 1,
                    id_usuario: 2,
                    estado: 'Completada'
                }
            ],
            detalleVentas: [
                {
                    id_detalle_venta: 1,
                    cantidad: 2,
                    precio_unitario: 2500,
                    subtotal: 5000,
                    id_venta: 1,
                    id_producto: 1
                }
            ],
            compras: [
                {
                    id_compra: 1,
                    fecha_compra: '2024-01-10T08:00:00Z',
                    total_compra: 5000,
                    id_proveedor: 1,
                    id_usuario: 1,
                    estado: 'Completada'
                }
            ],
            detalleCompras: [
                {
                    id_detalle_compra: 1,
                    cantidad: 2,
                    costo_unitario: 2500,
                    subtotal: 5000,
                    id_compra: 1,
                    id_producto: 1
                }
            ]
        };
    }

    // GET - Obtener datos
    getDatabase() {
        return JSON.parse(localStorage.getItem('sye_db')) || this.getDefaultData();
    }

    saveDatabase(data) {
        localStorage.setItem('sye_db', JSON.stringify(data));
    }

    // USUARIOS
    getUsers() {
        return this.getDatabase().usuarios;
    }

    getUserById(id) {
        return this.getUsers().find(u => u.id_usuario === id);
    }

    getUserByUsername(username) {
        return this.getUsers().find(u => u.usuario === username);
    }

    addUser(userData) {
        const db = this.getDatabase();
        const newId = Math.max(...db.usuarios.map(u => u.id_usuario), 0) + 1;
        const newUser = { ...userData, id_usuario: newId, fecha_registro: new Date().toISOString() };
        db.usuarios.push(newUser);
        this.saveDatabase(db);
        return newUser;
    }

    updateUser(id, userData) {
        const db = this.getDatabase();
        const index = db.usuarios.findIndex(u => u.id_usuario === id);
        if (index !== -1) {
            db.usuarios[index] = { ...db.usuarios[index], ...userData };
            this.saveDatabase(db);
            return db.usuarios[index];
        }
        return null;
    }

    deleteUser(id) {
        const db = this.getDatabase();
        db.usuarios = db.usuarios.filter(u => u.id_usuario !== id);
        this.saveDatabase(db);
        return true;
    }

    // CLIENTES
    getClients() {
        return this.getDatabase().clientes;
    }

    addClient(clientData) {
        const db = this.getDatabase();
        const newId = Math.max(...db.clientes.map(c => c.id_cliente), 0) + 1;
        const newClient = { ...clientData, id_cliente: newId, fecha_registro: new Date().toISOString() };
        db.clientes.push(newClient);
        this.saveDatabase(db);
        return newClient;
    }

    updateClient(id, clientData) {
        const db = this.getDatabase();
        const index = db.clientes.findIndex(c => c.id_cliente === id);
        if (index !== -1) {
            db.clientes[index] = { ...db.clientes[index], ...clientData };
            this.saveDatabase(db);
            return db.clientes[index];
        }
        return null;
    }

    deleteClient(id) {
        const db = this.getDatabase();
        db.clientes = db.clientes.filter(c => c.id_cliente !== id);
        this.saveDatabase(db);
        return true;
    }

    // PRODUCTOS
    getProducts() {
        return this.getDatabase().productos;
    }

    getProductById(id) {
        return this.getProducts().find(p => p.id_producto === id);
    }

    addProduct(productData) {
        const db = this.getDatabase();
        const newId = Math.max(...db.productos.map(p => p.id_producto), 0) + 1;
        const newProduct = { ...productData, id_producto: newId, fecha_registro: new Date().toISOString() };
        db.productos.push(newProduct);
        this.saveDatabase(db);
        return newProduct;
    }

    updateProduct(id, productData) {
        const db = this.getDatabase();
        const index = db.productos.findIndex(p => p.id_producto === id);
        if (index !== -1) {
            db.productos[index] = { ...db.productos[index], ...productData };
            this.saveDatabase(db);
            return db.productos[index];
        }
        return null;
    }

    deleteProduct(id) {
        const db = this.getDatabase();
        db.productos = db.productos.filter(p => p.id_producto !== id);
        this.saveDatabase(db);
        return true;
    }

    // PROVEEDORES
    getSuppliers() {
        return this.getDatabase().proveedores;
    }

    addSupplier(supplierData) {
        const db = this.getDatabase();
        const newId = Math.max(...db.proveedores.map(p => p.id_proveedor), 0) + 1;
        const newSupplier = { ...supplierData, id_proveedor: newId, fecha_registro: new Date().toISOString() };
        db.proveedores.push(newSupplier);
        this.saveDatabase(db);
        return newSupplier;
    }

    updateSupplier(id, supplierData) {
        const db = this.getDatabase();
        const index = db.proveedores.findIndex(p => p.id_proveedor === id);
        if (index !== -1) {
            db.proveedores[index] = { ...db.proveedores[index], ...supplierData };
            this.saveDatabase(db);
            return db.proveedores[index];
        }
        return null;
    }

    deleteSupplier(id) {
        const db = this.getDatabase();
        db.proveedores = db.proveedores.filter(p => p.id_proveedor !== id);
        this.saveDatabase(db);
        return true;
    }

    // VENTAS
    getSales() {
        return this.getDatabase().ventas;
    }

    getSaleById(id) {
        return this.getSales().find(v => v.id_venta === id);
    }

    addSale(saleData) {
        const db = this.getDatabase();
        const newId = Math.max(...db.ventas.map(v => v.id_venta), 0) + 1;
        const newSale = { ...saleData, id_venta: newId, estado: 'Completada' };
        db.ventas.push(newSale);
        this.saveDatabase(db);
        return newSale;
    }

    // DETALLES DE VENTA
    getSaleDetails(saleId) {
        return this.getDatabase().detalleVentas.filter(dv => dv.id_venta === saleId);
    }

    addSaleDetail(detailData) {
        const db = this.getDatabase();
        const newId = Math.max(...db.detalleVentas.map(d => d.id_detalle_venta), 0) + 1;
        const newDetail = { ...detailData, id_detalle_venta: newId };
        db.detalleVentas.push(newDetail);
        this.saveDatabase(db);
        return newDetail;
    }

    // COMPRAS
    getPurchases() {
        return this.getDatabase().compras;
    }

    getPurchaseById(id) {
        return this.getPurchases().find(c => c.id_compra === id);
    }

    addPurchase(purchaseData) {
        const db = this.getDatabase();
        const newId = Math.max(...db.compras.map(c => c.id_compra), 0) + 1;
        const newPurchase = { ...purchaseData, id_compra: newId, estado: 'Completada' };
        db.compras.push(newPurchase);
        this.saveDatabase(db);
        return newPurchase;
    }

    // DETALLES DE COMPRA
    getPurchaseDetails(purchaseId) {
        return this.getDatabase().detalleCompras.filter(dc => dc.id_compra === purchaseId);
    }

    addPurchaseDetail(detailData) {
        const db = this.getDatabase();
        const newId = Math.max(...db.detalleCompras.map(d => d.id_detalle_compra), 0) + 1;
        const newDetail = { ...detailData, id_detalle_compra: newId };
        db.detalleCompras.push(newDetail);
        this.saveDatabase(db);
        return newDetail;
    }

    // ROLES
    getRoles() {
        return this.getDatabase().roles;
    }

    getRoleById(id) {
        return this.getRoles().find(r => r.id_rol === id);
    }

    // REPORTES
    getSalesReport() {
        const sales = this.getSales();
        return {
            totalSales: sales.length,
            totalRevenue: sales.reduce((sum, sale) => sum + sale.total_venta, 0),
            averageSale: sales.length > 0 ? sales.reduce((sum, sale) => sum + sale.total_venta, 0) / sales.length : 0,
            sales: sales
        };
    }

    getInventoryReport() {
        const products = this.getProducts();
        return {
            totalProducts: products.length,
            totalStock: products.reduce((sum, p) => sum + p.stock, 0),
            lowStockProducts: products.filter(p => p.stock < 5),
            products: products
        };
    }

    getPurchaseReport() {
        const purchases = this.getPurchases();
        return {
            totalPurchases: purchases.length,
            totalSpent: purchases.reduce((sum, p) => sum + p.total_compra, 0),
            purchases: purchases
        };
    }
}

// Instancia global del DataManager
const dataManager = new DataManager();