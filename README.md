# SISTEMA WEB DE CONTROL DE VENTAS E INVENTARIOS
## S & E - Distribuidora de Muebles

### 📋 Descripción del Proyecto

Sistema web centralizado 100% estático que simula funcionalidad completa de un sistema de gestión de ventas e inventarios para la distribuidora de muebles "S & E". El sistema permite:

- ✅ Gestión de Productos e Inventario (CRUD completo)
- ✅ Registro de Ventas físicas y virtuales con sincronización automática de stock
- ✅ Gestión de Compras a proveedores
- ✅ Administración de Clientes
- ✅ Generación de Reportes y Análisis
- ✅ Control de Acceso por Roles (Administrador, Vendedor, Almacenero, Gerente)
- ✅ Autenticación de Usuarios
- ✅ Sistema 100% estático (sin backend - datos en localStorage)

---

### 🏗️ Estructura del Proyecto

```
SYE-Mejorado/
├── index.html                 # Página principal del sistema
├── html/
│   └── dashboard.html         # Dashboard principal (protegido)
├── css/
│   └── styles.css             # Estilos personalizados del sistema
├── js/
│   ├── data-manager.js        # Gestor de datos (simulación de BD)
│   ├── auth.js                # Módulo de autenticación
│   ├── utils.js               # Utilidades generales
│   ├── products.js            # Módulo de Productos
│   ├── sales.js               # Módulo de Ventas
│   ├── purchases.js           # Módulo de Compras
│   ├── clients.js             # Módulo de Clientes
│   ├── reports.js             # Módulo de Reportes
│   ├── admin.js               # Módulo de Administración
│   └── dashboard.js           # Script principal del dashboard
└── README.md                  # Este archivo
```

---

### 🔧 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos y responsive
- **JavaScript Vanilla**: Funcionalidad sin dependencias externas
- **Bootstrap 5**: Framework CSS para UI/UX
- **Font Awesome**: Iconografía
- **Chart.js**: Gráficos y análisis
- **LocalStorage**: Persistencia de datos en cliente

---

### 👤 Credenciales de Prueba

| Usuario | Contraseña | Rol | Acceso |
|---------|-----------|-----|--------|
| admin | 123456 | Administrador | Control total |
| vendedor | 123456 | Vendedor | Ventas y reportes |
| almacen | 123456 | Almacenero | Inventario y compras |

---

### 📚 Módulos del Sistema

#### 1. **Módulo de Gestión de Productos**
- Registrar nuevos productos
- Actualizar información de muebles
- Consultar disponibilidad y stock
- Filtrar por categoría y estado
- Búsqueda de productos

**Atributos del Producto:**
- ID Producto
- Nombre del Producto
- Descripción
- Categoría
- Precio
- Stock
- Estado (Activo/Inactivo)
- Fecha de Registro

#### 2. **Módulo de Gestión de Ventas**
- Registro de ventas en tiempo real
- Sincronización automática de inventario
- Selección de cliente (o venta a consumidor final)
- Generación de comprobantes
- Control de métodos de pago

**Atributos de Venta:**
- ID Venta
- Cliente
- Fecha de Venta
- Total
- Método de Pago
- Detalles de Productos
- Usuario que registró

#### 3. **Módulo de Compras y Proveedores**
- Registro de compras a proveedores
- Incremento automático de inventario
- Administración de información de proveedores
- Historial de abastecimiento

**Atributos de Compra:**
- ID Compra
- Proveedor
- Fecha
- Productos adquiridos
- Cantidad
- Costo
- Usuario que registró

#### 4. **Módulo de Reportes y Consultas**
- Reportes de ventas
- Análisis de inventario
- Movimientos de stock
- Gráficos estadísticos
- Exportación a CSV
- Top productos vendidos
- Productos con bajo stock

#### 5. **Módulo de Gestión de Clientes**
- Registro de clientes
- Actualización de información
- Búsqueda y filtrado
- Historial de compras

**Atributos del Cliente:**
- ID Cliente
- Nombre y Apellido
- Teléfono
- Correo
- Dirección
- Fecha de Registro

#### 6. **Módulo de Seguridad y Control de Accesos**
- Autenticación de usuarios
- Control de acceso por roles
- Gestión de permisos
- Historial de sesiones

**Roles Disponibles:**
1. **Administrador**: Acceso completo (usuarios, configuración)
2. **Vendedor**: Gestión de ventas y reportes
3. **Almacenero**: Gestión de inventario y compras
4. **Gerente**: Visualización de reportes

#### 7. **Módulo de Administración** (Solo Admin)
- Gestión de usuarios
- Gestión de proveedores
- Configuración del sistema
- Respaldo de datos
- Reinicio de base de datos

---

### 🔄 Flujo de Datos

```
1. LOGIN
   └─ Validar credenciales
   └─ Crear sesión en localStorage
   └─ Redirigir a Dashboard

2. GESTIÓN DE PRODUCTOS
   ├─ Registrar → Agregar a BD
   ├─ Actualizar → Modificar en BD
   ├─ Eliminar → Remover de BD
   └─ Consultar → Listar y filtrar

3. VENTA
   ├─ Seleccionar cliente/productos
   ├─ Calcular subtotales
   ├─ Registrar venta en BD
   ├─ Crear detalle de venta
   └─ Actualizar stock automáticamente

4. COMPRA
   ├─ Seleccionar proveedor/productos
   ├─ Registrar compra en BD
   ├─ Crear detalle de compra
   └─ Incrementar stock automáticamente

5. REPORTES
   └─ Analizar datos de BD
   └─ Generar gráficos
   └─ Exportar a CSV
```

---

### 💾 Persistencia de Datos

Los datos se almacenan en **localStorage** del navegador:
- Clave: `sye_db`
- Formato: JSON
- Capacidad: ~5-10MB por dominio

**Estructura de la Base de Datos:**
```javascript
{
  roles: [],
  usuarios: [],
  clientes: [],
  proveedores: [],
  productos: [],
  ventas: [],
  detalleVentas: [],
  compras: [],
  detalleCompras: []
}
```

---

### 🎨 Diseño y Estilos

**Colores Corporativos:**
- Marrón Oscuro (#8B4513): Color primario
- Marrón Claro (#D2691E): Color secundario
- Naranja (#FFA500): Color de alerta/éxito
- Blanco/Gris: Fondo neutro

**Características de UI:**
- Responsive (mobile, tablet, desktop)
- Menú sidebar fijo
- Topbar con información de usuario
- Modales para formularios
- Tablas con búsqueda y filtrado
- Gráficos interactivos con Chart.js
- Animaciones suaves
- Iconos Font Awesome

---

### ⚙️ Configuración

No requiere configuración adicional. El sistema funciona 100% en cliente:

1. Descargar/extraer archivos
2. Abrir `index.html` en navegador
3. ¡Sistema listo!

---

### 📱 Compatibilidad

✅ Chrome/Chromium
✅ Firefox
✅ Safari
✅ Edge
✅ Navegadores móviles (iOS Safari, Chrome Android)

---

### 🔐 Seguridad

**Consideraciones:**
- Sistema 100% estático para demostración
- Contraseñas almacenadas en localStorage (NO USAR EN PRODUCCIÓN)
- Control de acceso basado en roles
- Sesiones en cliente
- Validación de formularios

**Para Producción:**
- Implementar backend (PHP, Node.js, etc.)
- Hash de contraseñas (bcrypt)
- HTTPS obligatorio
- Autenticación segura (JWT, OAuth)
- Base de datos real (MySQL, PostgreSQL)

---

### 📊 Funcionalidades Principales

#### Dashboard Principal
- Estadísticas en tiempo real
- Gráfico de ventas
- Productos con bajo stock
- Información general

#### Búsqueda y Filtrado
- Búsqueda en tiempo real
- Filtros por categoría
- Filtros por estado
- Búsqueda avanzada

#### Reportes
- Reporte de ventas
- Reporte de inventario
- Reporte de compras
- Gráficos estadísticos
- Exportación a CSV

#### Transacciones Automáticas
- Venta: Reduce automáticamente stock
- Compra: Incrementa automáticamente stock
- Sincronización instantánea

---

### 🚀 Características Destacadas

1. **100% Estático**: No requiere servidor
2. **Simulación Completa**: Funciona como sistema real
3. **Datos Persistentes**: Se guardan en localStorage
4. **Interfaz Moderna**: Diseño profesional y responsivo
5. **Múltiples Roles**: Control de acceso granular
6. **Reportes Dinámicos**: Gráficos y análisis en tiempo real
7. **Formularios Validados**: Verificación de datos
8. **Comprobantes Imprimibles**: Recibos de venta

---

### 📝 Notas de Implementación

**Atributos Implementados por Tabla (Según Diagrama ER):**

| Tabla | Atributos |
|-------|-----------|
| ROL | id_rol, nombre_rol, descripcion |
| USUARIO | id_usuario, nombre, apellido, usuario, contraseña, correo, estado, id_rol |
| CLIENTE | id_cliente, nombre, apellido, telefono, direccion, correo |
| PROVEEDOR | id_proveedor, nombre_proveedor, telefono, direccion, correo |
| PRODUCTO | id_producto, nombre_producto, descripcion, categoria, precio, stock, estado, fecha_registro |
| VENTA | id_venta, fecha_venta, total_venta, metodo_pago, id_cliente, id_usuario |
| DETALLE_VENTA | id_detalle_venta, cantidad, precio_unitario, subtotal, id_venta, id_producto |
| COMPRA | id_compra, fecha_compra, total_compra, id_proveedor, id_usuario |
| DETALLE_COMPRA | id_detalle_compra, cantidad, costo_unitario, subtotal, id_compra, id_producto |

---

### 🎯 Objetivos Cumplidos

✅ Objetivo General: Sistema web centralizado de control de ventas e inventarios
✅ Automatización de registro y control de inventario
✅ Interfaz intuitiva y fácil de usar
✅ Diseño responsive (móvil/tablet/desktop)
✅ Generación automática de reportes
✅ Reducción de errores mediante validación
✅ Seguridad mediante control de roles

✅ RF-01: Registrar nuevos productos
✅ RF-02: Actualizar información de productos
✅ RF-03: Consultar disponibilidad y cantidad
✅ RF-04: Gestionar ventas físicas y virtuales
✅ RF-05: Generar comprobantes digitales
✅ RF-06: Registrar compras a proveedores
✅ RF-07: Administrar información de proveedores
✅ RF-08: Generar reportes automáticos
✅ RF-09: Acceso seguro mediante autenticación
✅ RF-10: Control de permisos por roles

---

### 📞 Soporte

Para reportar problemas o sugerencias, contacta al equipo de desarrollo.

---

**Desarrollado por:** Christian Ariel Condori Quispe
**Asignatura:** Ingeniería de Sistemas
**Institución:** Universidad Privada Franz Tamayo
**Versión:** 1.0.0
**Fecha:** 2024