# ⚙️ Configuración de EmailJS - Verificación de Email Real

## ¿Qué es EmailJS?

EmailJS es un servicio **gratuito** que permite enviar correos desde JavaScript sin necesidad de backend. Funciona directamente desde el navegador.

**Sitio oficial:** https://www.emailjs.com

---

## 📋 PASO A PASO PARA CONFIGURAR

### PASO 1: Crear cuenta en EmailJS

1. Accede a **https://www.emailjs.com**
2. Haz clic en **"Sign Up Free"**
3. Crea tu cuenta (puedes usar Google, GitHub o email)
4. Verifica tu correo

---

### PASO 2: Agregar un Email Service (Gmail)

1. Inicia sesión en tu cuenta de EmailJS
2. Ve a **"Email Services"** en el menú izquierdo
3. Haz clic en **"Add New Service"**
4. Selecciona **Gmail** (o tu proveedor de email)
5. Conecta tu cuenta de Gmail
   - Se abrirá un popup de Google
   - Autoriza el acceso
6. Dale un nombre al servicio (ej: `service_cv_pro`)
7. Haz clic en **"Create Service"**

**Importante:** Guarda el ID del servicio (ej: `service_cv_pro`)

---

### PASO 3: Crear una Template de Email

1. Ve a **"Email Templates"** en el menú izquierdo
2. Haz clic en **"Create New Template"**
3. Dale un nombre (ej: `Verificación de Email`)
4. Usa esta plantilla:

```html
Asunto: CV Pro - Código de Verificación

Cuerpo:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Hola {{user_email}},

Tu código de verificación es:

🔐 {{verification_code}}

Este código es válido por 10 minutos.

Si no solicitaste este código, ignora este correo.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Bienvenido a CV Pro
https://create-cv.com

```

5. Variables a usar (entre `{{ }}`):
   - `{{to_email}}` - Email del destinatario
   - `{{verification_code}}` - Código de 6 dígitos
   - `{{user_email}}` - Email del usuario
   - `{{subject}}` - Asunto

6. Haz clic en **"Save"**

**Guarda el ID de la template** (ej: `template_verification`)

---

### PASO 4: Obtener tu Public Key

1. Ve a **"API Keys"** o **"Account"** en el menú
2. Busca tu **Public Key** (es un ID largo)
3. Cópialo (es diferente a la Private Key)

---

### PASO 5: Actualizar el archivo auth.js

Abre `auth.js` y reemplaza estas líneas con tus credenciales:

```javascript
const EMAILJS_SERVICE_ID = 'service_cv_pro';  // Reemplazar con tu Service ID
const EMAILJS_TEMPLATE_ID = 'template_verification';  // Reemplazar con tu Template ID
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY_HERE';  // Reemplazar con tu Public Key
```

**Ejemplo completo:**
```javascript
const EMAILJS_SERVICE_ID = 'service_xyz123abc';
const EMAILJS_TEMPLATE_ID = 'template_abc456xyz';
const EMAILJS_PUBLIC_KEY = 'pk_public_1a2b3c4d5e6f7g8h9i0j';
```

---

## ✅ VERIFICAR QUE FUNCIONA

1. Abre la aplicación en el navegador
2. Ingresa tu email
3. Haz clic en "Enviar Código de Verificación"
4. Deberías recibir un correo con el código

**Si recibes el correo:** ✅ ¡Está funcionando!

**Si no recibes el correo:**
1. Revisa la carpeta de Spam
2. Verifica que los datos estén correctos
3. Abre la consola del navegador (F12) para ver errores
4. Ve a https://dashboard.emailjs.com para revisar los logs

---

## 📌 SISTEMA FALLBACK (Respaldo)

Si EmailJS no está configurado o falla, el sistema muestra el código de prueba en la pantalla:

```
⚠️ No se pudo enviar el correo. Usa el código de prueba: 123456
```

Esto permite que:
- En desarrollo: Veas el código sin necesidad de correo
- En producción: El usuario tenga una alternativa si falla el envío

---

## 🔒 LÍMITES DE EmailJS (Plan Gratuito)

- **Correos mensuales:** 200 emails/mes
- **Perfecto para:** Aplicaciones pequeñas y desarrollo
- **Si necesitas más:** Actualiza a plan pago

---

## 🚀 ALTERNATIVAS (Si no quieres usar EmailJS)

Si prefieres otra solución:

### 1. **Formspree** (https://formspree.io)
   - Envía correos directamente desde formularios
   - 50 correos/mes gratis

### 2. **SendGrid** (https://sendgrid.com)
   - Profesional y confiable
   - 100 correos/día gratis

### 3. **Mailgun** (https://www.mailgun.com)
   - Robusto y escalable
   - 5,000 correos/mes gratis

### 4. **Backend propio** (Node.js + Nodemailer)
   - Control total
   - Requiere servidor

---

## 📸 SCREENSHOT DE LA CONFIGURACIÓN

```
EmailJS Dashboard
├─ Email Services
│  ├─ Gmail (Connected)
│  └─ Service ID: service_cv_pro
│
├─ Email Templates
│  ├─ Verificación de Email
│  └─ Template ID: template_verification
│
└─ API Keys
   └─ Public Key: pk_public_xxxxx...
```

---

## 🐛 DEBUGGING

Si el correo no llega, abre la consola del navegador (F12) y busca:

```javascript
// Correo enviado exitosamente:
Console: "Correo enviado exitosamente: {response}"

// Error al enviar:
Console: "Error al enviar correo: {error}"
```

---

## ✨ CÓDIGO COMPLETAMENTE FUNCIONAL

Una vez configurado, el sistema:

✅ Envía correos reales
✅ Genera códigos de 6 dígitos
✅ Valida el código ingresado
✅ Guarda la sesión
✅ Permite logout
✅ Tiene fallback de demostración

---

## 💡 RESUMEN

1. **Crea cuenta en EmailJS** (5 min)
2. **Conecta Gmail** (2 min)
3. **Crea template** (3 min)
4. **Copia credenciales** (1 min)
5. **Actualiza auth.js** (1 min)
6. **Prueba** (1 min)

**Total: ~15 minutos** ⏱️

---

¿Problemas? Revisa:
- https://www.emailjs.com/docs/
- https://www.emailjs.com/docs/sdk/install-sdk/
- Consola del navegador (F12)

