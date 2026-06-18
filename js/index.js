/**
 * SCRIPT PÁGINA PRINCIPAL
 * Gestión de eventos y funcionalidad de la página de inicio
 */

document.addEventListener('DOMContentLoaded', () => {
    setupLoginForm();
    setupNavigationButtons();
});

/**
 * Configurar formulario de login
 */
function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = document.getElementById('loginUser').value;
        const password = document.getElementById('loginPassword').value;
        
        // Validar campos vacíos
        if (!username || !password) {
            showAlert('Por favor, completa todos los campos', 'warning');
            return;
        }
        
        // Intentar login
        const result = authManager.login(username, password);
        
        if (result.success) {
            showAlert('¡Sesión iniciada! Redirigiendo...', 'success');
            
            // Redirigir al dashboard después de 1 segundo
            setTimeout(() => {
                location.href = 'html/dashboard.html';
            }, 1000);
        } else {
            showAlert(result.message, 'danger');
        }
        
        // Limpiar formulario
        loginForm.reset();
    });
}

/**
 * Configurar botones de navegación
 */
function setupNavigationButtons() {
    const btnLogin = document.getElementById('btnLogin');
    const btnComenzar = document.getElementById('btnComenzar');
    
    btnLogin.addEventListener('click', () => {
        const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
        loginModal.show();
    });
    
    btnComenzar.addEventListener('click', () => {
        const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
        loginModal.show();
    });
}

/**
 * Mostrar modal con información
 */
function showModal(tipo) {
    const modal = new bootstrap.Modal(document.getElementById('infoModal'));
    const title = document.getElementById('infoTitle');
    const content = document.getElementById('infoContent');
    
    const informacion = {
        'Historia': {
            titulo: 'Nuestra Historia',
            contenido: `
                <p>S & E es una distribuidora de muebles establecida hace más de 20 años, dedicada a proporcionar muebles de calidad para hogares y negocios en Bolivia.</p>
                <p>Comenzamos con una pequeña tienda física y hemos crecido constantemente. Hace 5 años, expandimos nuestras operaciones al comercio electrónico, permitiendo que nuestros clientes compren desde la comodidad de sus hogares.</p>
                <p>Nuestro compromiso es mantener la originalidad de nuestros diseños, la calidad de nuestros productos y brindar un servicio excepcional a todos nuestros clientes.</p>
            `
        },
        'Misión': {
            titulo: 'Nuestra Misión',
            contenido: `
                <p><strong>Proporcionar un sistema web integral que simplifique la gestión de inventarios y ventas,</strong> permitiendo a nuestros clientes acceder a productos de calidad de manera rápida y confiable.</p>
                <p>Nuestro objetivo es:</p>
                <ul>
                    <li>Centralizar la información de ventas físicas y virtuales</li>
                    <li>Optimizar la gestión de inventarios</li>
                    <li>Mejorar la experiencia del cliente</li>
                    <li>Garantizar la seguridad de la información</li>
                    <li>Facilitar la toma de decisiones estratégicas</li>
                </ul>
            `
        },
        'Visión': {
            titulo: 'Nuestra Visión',
            contenido: `
                <p><strong>Ser la distribuidora de muebles referente en tecnología y servicio al cliente,</strong> ofreciendo muebles modernos y clásicos con diseños exclusivos de alta calidad y durabilidad.</p>
                <p>Queremos ser reconocidos por:</p>
                <ul>
                    <li>La excelencia en el servicio</li>
                    <li>La calidad de nuestros productos</li>
                    <li>La innovación tecnológica</li>
                    <li>La confiabilidad en nuestras operaciones</li>
                    <li>El compromiso con nuestros clientes</li>
                </ul>
            `
        }
    };
    
    if (informacion[tipo]) {
        title.textContent = informacion[tipo].titulo;
        content.innerHTML = informacion[tipo].contenido;
    }
    
    modal.show();
}

/**
 * Mostrar alerta
 */
function showAlert(message, type = 'info') {
    // Crear elemento de alerta
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.role = 'alert';
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Añadir a la página
    const container = document.querySelector('body');
    alert.style.position = 'fixed';
    alert.style.top = '20px';
    alert.style.right = '20px';
    alert.style.zIndex = '9999';
    alert.style.maxWidth = '400px';
    
    container.appendChild(alert);
    
    // Eliminar después de 5 segundos
    setTimeout(() => {
        const bsAlert = new bootstrap.Alert(alert);
        bsAlert.close();
    }, 5000);
}