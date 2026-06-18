/**
 * MÓDULO DE UTILIDADES
 * Funciones auxiliares para el sistema
 */

class Utils {
    /**
     * Formatear fecha
     */
    static formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('es-BO', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    }

    /**
     * Formatear moneda
     */
    static formatCurrency(amount) {
        return `Bs. ${Number(amount).toFixed(2)}`;
    }

    /**
     * Formatear número
     */
    static formatNumber(number) {
        return Number(number).toLocaleString('es-BO');
    }

    /**
     * Generar ID único
     */
    static generateId() {
        return '_' + Math.random().toString(36).substr(2, 9);
    }

    /**
     * Validar email
     */
    static isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    /**
     * Validar teléfono
     */
    static isValidPhone(phone) {
        const regex = /^[\d+\-\s()]{7,}$/;
        return regex.test(phone);
    }

    /**
     * Calcular descuento
     */
    static calculateDiscount(price, discountPercent) {
        return price - (price * discountPercent / 100);
    }

    /**
     * Calcular subtotal
     */
    static calculateSubtotal(quantity, unitPrice) {
        return quantity * unitPrice;
    }

    /**
     * Generar comprobante
     */
    static generateReceipt(sale, details) {
        const receiptNumber = `REC-${Date.now()}`;
        const client = dataManager.getClients().find(c => c.id_cliente === sale.id_cliente);
        const user = dataManager.getUserById(sale.id_usuario);

        let receipt = `
        ═════════════════════════════════════════
                    SISTEMA S & E
                COMPROBANTE DE VENTA
        ═════════════════════════════════════════
        
        Número de Comprobante: ${receiptNumber}
        Fecha: ${Utils.formatDate(sale.fecha_venta)}
        Hora: ${new Date(sale.fecha_venta).toLocaleTimeString('es-BO')}
        
        ─────────────────────────────────────────
        CLIENTE:
        ${client ? `${client.nombre} ${client.apellido}` : 'Consumidor Final'}
        ${client ? `Tel: ${client.telefono}` : ''}
        ${client ? `Correo: ${client.correo}` : ''}
        
        ATENDIDO POR: ${user.nombre} ${user.apellido}
        
        ─────────────────────────────────────────
        DETALLE DE VENTA:
        
        `;

        details.forEach((detail, index) => {
            const product = dataManager.getProductById(detail.id_producto);
            receipt += `
        ${index + 1}. ${product.nombre_producto}
           Cantidad: ${detail.cantidad} x Bs. ${detail.precio_unitario.toFixed(2)}
           Subtotal: ${Utils.formatCurrency(detail.subtotal)}
        `;
        });

        receipt += `
        
        ─────────────────────────────────────────
        TOTAL: ${Utils.formatCurrency(sale.total_venta)}
        Método de Pago: ${sale.metodo_pago}
        
        ═════════════════════════════════════════
        ¡GRACIAS POR SU COMPRA!
        ═════════════════════════════════════════
        `;

        return receipt;
    }

    /**
     * Exportar tabla a CSV
     */
    static exportToCSV(filename, tableData) {
        let csvContent = "data:text/csv;charset=utf-8,";
        
        // Headers
        const headers = Object.keys(tableData[0]);
        csvContent += headers.join(",") + "\n";
        
        // Data
        tableData.forEach(row => {
            const values = headers.map(header => {
                const value = row[header];
                return typeof value === 'string' && value.includes(',') 
                    ? `"${value}"` 
                    : value;
            });
            csvContent += values.join(",") + "\n";
        });
        
        // Download
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    /**
     * Imprimir elemento
     */
    static print(elementId) {
        const printWindow = window.open('', '', 'height=600,width=800');
        const element = document.getElementById(elementId);
        printWindow.document.write('<html><head><title>Imprimir</title>');
        printWindow.document.write('<link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" rel="stylesheet">');
        printWindow.document.write('<link href="../css/styles.css" rel="stylesheet">');
        printWindow.document.write('</head><body>');
        printWindow.document.write(element.innerHTML);
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
    }

    /**
     * Confirmar acción
     */
    static confirm(message) {
        return confirm(message);
    }

    /**
     * Comparar fechas
     */
    static getDaysDifference(date1, date2) {
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        const diffTime = Math.abs(d2 - d1);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }

    /**
     * Obtener rango de fechas
     */
    static getDateRange(startDate, endDate) {
        const dates = [];
        const currentDate = new Date(startDate);
        
        while (currentDate <= new Date(endDate)) {
            dates.push(new Date(currentDate).toISOString().split('T')[0]);
            currentDate.setDate(currentDate.getDate() + 1);
        }
        
        return dates;
    }

    /**
     * Sanitizar entrada (prevenir inyección)
     */
    static sanitize(input) {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    }

    /**
     * Obtener categorías de productos
     */
    static getProductCategories() {
        const products = dataManager.getProducts();
        const categories = [...new Set(products.map(p => p.categoria))];
        return categories;
    }

    /**
     * Obtener métodos de pago
     */
    static getPaymentMethods() {
        return ['Efectivo', 'Tarjeta de Crédito', 'Tarjeta de Débito', 'Transferencia Bancaria', 'QR'];
    }
}

// Crear formulario dinámico
class FormBuilder {
    static createForm(fields, submitCallback) {
        let form = '<form id="dynamicForm">';

        fields.forEach(field => {
            form += `
            <div class="mb-3">
                <label class="form-label">${field.label}</label>
            `;

            switch(field.type) {
                case 'text':
                case 'email':
                case 'tel':
                case 'number':
                    form += `<input type="${field.type}" class="form-control" name="${field.name}" ${field.required ? 'required' : ''} placeholder="${field.placeholder || ''}">`;
                    break;
                case 'textarea':
                    form += `<textarea class="form-control" name="${field.name}" ${field.required ? 'required' : ''} rows="${field.rows || 3}"></textarea>`;
                    break;
                case 'select':
                    form += `<select class="form-select" name="${field.name}" ${field.required ? 'required' : ''}>`;
                    form += '<option value="">Selecciona una opción</option>';
                    if (field.options) {
                        field.options.forEach(opt => {
                            form += `<option value="${opt.value}">${opt.label}</option>`;
                        });
                    }
                    form += '</select>';
                    break;
                case 'date':
                    form += `<input type="date" class="form-control" name="${field.name}" ${field.required ? 'required' : ''}>`;
                    break;
                case 'checkbox':
                    form += `<input type="checkbox" class="form-check-input" name="${field.name}" ${field.checked ? 'checked' : ''}>`;
                    break;
            }

            form += '</div>';
        });

        form += `<button type="submit" class="btn btn-primary w-100">Guardar</button>`;
        form += '</form>';

        return form;
    }
}