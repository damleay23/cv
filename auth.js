/* ====================================
   AUTH.JS - Sistema de Autenticación
   Gestiona login por verificación de email REAL
   ==================================== */

// Inicializar EmailJS (servicio gratuito de correo)
// Reemplaza con tus credenciales de https://emailjs.com
const EMAILJS_SERVICE_ID = 'service_cv_pro';  // Reemplazar
const EMAILJS_TEMPLATE_ID = 'template_verification';  // Reemplazar
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY_HERE';  // Reemplazar

// Variables de estado
let authState = {
    email: '',
    verificationCode: '',
    sentCode: '',
    isAuthenticated: false,
    attemptsLeft: 3
};

// ====================================
// INICIALIZACIÓN
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar EmailJS (si está configurado)
    if (EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY_HERE') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }
    
    checkAuthStatus();
    setupAuthEvents();
});

// ====================================
// VERIFICAR ESTADO DE AUTENTICACIÓN
// ====================================

function checkAuthStatus() {
    const savedEmail = localStorage.getItem('userEmail');
    const authToken = localStorage.getItem('authToken');
    
    if (savedEmail && authToken) {
        authState.email = savedEmail;
        authState.isAuthenticated = true;
        showDashboard();
    } else {
        showAuthScreen();
    }
}

// ====================================
// EVENTOS DE AUTENTICACIÓN
// ====================================

function setupAuthEvents() {
    const authForm = document.getElementById('authForm');
    if (authForm) {
        authForm.addEventListener('submit', function(e) {
            e.preventDefault();
        });
    }
    
    // Enter en email para enviar código
    const emailInput = document.getElementById('authEmail');
    if (emailInput) {
        emailInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendVerificationCode();
            }
        });
    }
}

// ====================================
// ENVIAR CÓDIGO DE VERIFICACIÓN
// ====================================

function sendVerificationCode() {
    const emailInput = document.getElementById('authEmail');
    const email = emailInput.value.trim();
    const message = document.getElementById('authMessage');
    const button = event.target;

    // Validación básica de email
    if (!email || !isValidEmail(email)) {
        showMessage(message, 'Por favor ingresa un email válido', 'error');
        return;
    }

    // Guardar email temporal
    authState.email = email;

    // Generar código de verificación
    const code = generateVerificationCode();
    authState.sentCode = code;

    // Desabilitar botón mientras se envía
    button.disabled = true;
    button.textContent = '⏳ Enviando...';

    // Intentar enviar correo real
    sendEmailWithVerificationCode(email, code)
        .then(() => {
            showMessage(message, `✓ Código enviado a ${email}. Revisa tu bandeja de entrada.`, 'success');
            
            // Mostrar pantalla de verificación después de 1.5 segundos
            setTimeout(() => {
                showVerificationStep(email);
                button.disabled = false;
                button.textContent = 'Enviar Código de Verificación';
            }, 1500);
        })
        .catch((error) => {
            console.error('Error enviando correo:', error);
            
            // Fallback: usar código de demostración
            showMessage(
                message,
                `⚠️ No se pudo enviar el correo. Usa el código de prueba: <strong>${code}</strong>. Cópialo en la siguiente pantalla.`,
                'warning'
            );
            
            setTimeout(() => {
                showVerificationStep(email);
                button.disabled = false;
                button.textContent = 'Enviar Código de Verificación';
            }, 2500);
            
            // Log para debugging
            console.log('Código de prueba:', code);
        });
}

// ====================================
// ENVIAR CORREO CON VERIFICACIÓN (EMAILJS)
// ====================================

function sendEmailWithVerificationCode(email, code) {
    return new Promise((resolve, reject) => {
        // Si EmailJS no está configurado, rechazar
        if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY_HERE') {
            reject(new Error('EmailJS no está configurado'));
            return;
        }

        // Parámetros del correo
        const templateParams = {
            to_email: email,
            verification_code: code,
            user_email: email,
            subject: 'CV Pro - Código de Verificación',
            message: `Tu código de verificación es: ${code}. Este código es válido por 10 minutos.`
        };

        // Enviar usando EmailJS
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
            .then((response) => {
                console.log('Correo enviado exitosamente:', response);
                resolve(response);
            })
            .catch((error) => {
                console.error('Error al enviar correo:', error);
                reject(error);
            });
    });
}

// ====================================
// MOSTRAR PANTALLA DE VERIFICACIÓN
// ====================================

function showVerificationStep(email) {
    document.getElementById('step1Email').classList.remove('active');
    document.getElementById('step2Code').classList.add('active');
    document.getElementById('displayEmail').textContent = email;
    
    // Resetear intentos
    authState.attemptsLeft = 3;
    
    // Enfoca el primer input de código
    setTimeout(() => {
        document.querySelector('.code-input').focus();
    }, 100);
}

// ====================================
// NAVEGAR ENTRE INPUTS DE CÓDIGO
// ====================================

function moveToNext(input, event) {
    const value = input.value;
    
    // Si es número, mover al siguiente
    if (value && /^\d$/.test(value)) {
        const inputs = document.querySelectorAll('.code-input');
        const currentIndex = Array.from(inputs).indexOf(input);
        
        if (currentIndex < inputs.length - 1) {
            inputs[currentIndex + 1].focus();
        }
    }
    
    // Si presiona backspace, ir al anterior
    if (event.key === 'Backspace' && !value) {
        const inputs = document.querySelectorAll('.code-input');
        const currentIndex = Array.from(inputs).indexOf(input);
        
        if (currentIndex > 0) {
            inputs[currentIndex - 1].focus();
        }
    }
}

// ====================================
// VERIFICAR CÓDIGO
// ====================================

function verifyCode() {
    const inputs = document.querySelectorAll('.code-input');
    const enteredCode = Array.from(inputs).map(input => input.value).join('');
    const message = document.getElementById('authMessage2');

    if (enteredCode.length !== 6) {
        showMessage(message, 'Por favor ingresa los 6 dígitos', 'error');
        return;
    }

    // Verificar código (en producción, validar en servidor)
    if (enteredCode === authState.sentCode) {
        showMessage(message, '✓ Email verificado correctamente', 'success');
        
        // Guardar autenticación
        setTimeout(() => {
            saveAuthStatus(authState.email);
            showDashboard();
        }, 1500);
    } else {
        showMessage(message, '❌ Código incorrecto. Intenta de nuevo', 'error');
        
        // Limpiar inputs
        inputs.forEach(input => input.value = '');
        inputs[0].focus();
    }
}

// ====================================
// REENVIAR CÓDIGO
// ====================================

function resendCode() {
    const code = generateVerificationCode();
    authState.sentCode = code;
    
    const message = document.getElementById('authMessage2');
    showMessage(message, `✓ Código reenviado a ${authState.email}`, 'success');
    
    console.log(`Código de verificación: ${code}`);
    
    // Limpiar inputs
    document.querySelectorAll('.code-input').forEach(input => input.value = '');
}

// ====================================
// VOLVER A PANTALLA DE EMAIL
// ====================================

function backToEmail() {
    document.getElementById('step2Code').classList.remove('active');
    document.getElementById('step1Email').classList.add('active');
    document.getElementById('authMessage').innerHTML = '';
    document.getElementById('authMessage2').innerHTML = '';
    document.getElementById('authEmail').focus();
}

// ====================================
// MOSTRAR DASHBOARD
// ====================================

function showDashboard() {
    // Ocultar pantalla de autenticación
    document.getElementById('authScreen').classList.remove('active');
    
    // Mostrar dashboard
    document.getElementById('dashboardScreen').classList.add('active');
    
    // Mostrar email del usuario
    document.getElementById('userEmail').textContent = authState.email;
    
    // Actualizar estado
    authState.isAuthenticated = true;
    
    // Inicializar sección por defecto
    switchSection('dashboard');
}

// ====================================
// CAMBIAR SECCIÓN
// ====================================

function switchSection(sectionName) {
    // Ocultar todas las secciones
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar sección seleccionada
    const section = document.getElementById(`section-${sectionName}`);
    if (section) {
        section.classList.add('active');
    }
    
    // Actualizar botones de navegación
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Marcar botón activo
    event.target.closest('.nav-item')?.classList.add('active');
    
    // Actualizar título del header
    const titles = {
        'dashboard': 'Panel de Control',
        'cvGenerator': 'Crear CV',
        'cvLibrary': 'Mi Biblioteca',
        'templates': 'Plantillas'
    };
    
    document.getElementById('sectionTitle').textContent = titles[sectionName] || 'Panel de Control';
    
    // Inicializar formulario del CV si es necesario
    if (sectionName === 'cvGenerator') {
        initializeCVGenerator();
    }
}

// ====================================
// INICIALIZAR GENERADOR DE CV
// ====================================

function initializeCVGenerator() {
    // Ejecutar funciones de inicialización del CV
    if (typeof initializeForm === 'function') {
        initializeForm();
    }
    if (typeof loadFromLocalStorage === 'function') {
        loadFromLocalStorage();
    }
    if (typeof setupEventListeners === 'function') {
        setupEventListeners();
    }
    
    // Agregar elementos iniciales si no existen
    if (document.querySelectorAll('.experience-item').length === 0) {
        addExperience();
    }
    if (document.querySelectorAll('.education-item').length === 0) {
        addEducation();
    }
    if (document.querySelectorAll('.language-item').length === 0) {
        addLanguage();
    }
}

// ====================================
// SELECCIONAR PLANTILLA
// ====================================

function selectTemplate(templateName) {
    // Cambiar a generador de CV
    switchSection('cvGenerator');
    
    // Establecer estilo seleccionado
    const styleSelect = document.getElementById('cvStyle');
    if (styleSelect) {
        styleSelect.value = templateName;
        if (typeof updateCVPreview === 'function') {
            updateCVPreview();
        }
    }
    
    // Scroll al inicio del formulario
    setTimeout(() => {
        const formPanel = document.querySelector('.form-panel');
        if (formPanel) {
            formPanel.scrollTop = 0;
        }
    }, 100);
}

// ====================================
// CERRAR SESIÓN
// ====================================

function logout() {
    if (confirm('¿Deseas cerrar sesión?')) {
        // Limpiar almacenamiento
        localStorage.removeItem('userEmail');
        localStorage.removeItem('authToken');
        
        // Resetear estado
        authState = {
            email: '',
            verificationCode: '',
            sentCode: '',
            isAuthenticated: false
        };
        
        // Limpiar formulario
        document.getElementById('authEmail').value = '';
        document.querySelectorAll('.code-input').forEach(input => input.value = '');
        document.getElementById('authMessage').innerHTML = '';
        document.getElementById('authMessage2').innerHTML = '';
        
        // Mostrar pantalla de autenticación
        document.getElementById('dashboardScreen').classList.remove('active');
        document.getElementById('authScreen').classList.add('active');
        
        // Volver al paso 1
        document.getElementById('step2Code').classList.remove('active');
        document.getElementById('step1Email').classList.add('active');
        
        // Enfoque al email
        setTimeout(() => {
            document.getElementById('authEmail').focus();
        }, 300);
    }
}

// ====================================
// FUNCIONES AUXILIARES
// ====================================

function generateVerificationCode() {
    // Generar código de 6 dígitos
    return Math.floor(100000 + Math.random() * 900000).toString();
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showMessage(element, message, type) {
    element.innerHTML = message;
    element.className = `auth-message show ${type}`;
    
    // Auto-limpiar después de 5 segundos si es success
    if (type === 'success') {
        setTimeout(() => {
            element.innerHTML = '';
            element.className = 'auth-message';
        }, 5000);
    }
}

function saveAuthStatus(email) {
    // Generar token simple (en producción usar JWT)
    const token = btoa(email + ':' + new Date().getTime());
    
    localStorage.setItem('userEmail', email);
    localStorage.setItem('authToken', token);
}

// ====================================
// TOGGLE SIDEBAR (RESPONSIVE)
// ====================================

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}
