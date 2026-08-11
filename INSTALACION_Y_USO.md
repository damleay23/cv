# 📦 Instalación y Uso - CV Pro

## ✅ Requisitos

- ✅ Navegador web moderno (Chrome, Firefox, Edge, Safari)
- ✅ JavaScript habilitado (está por defecto)
- ✅ 10MB de espacio en disco duro
- ❌ **NO requiere**: Servidor, Node.js, Python, o dependencias

---

## 🚀 Instalación (3 pasos)

### Opción 1: Carpeta Local (Recomendado)

**Paso 1:** Crea una carpeta
```
Haz clic derecho en desktop → Nueva carpeta → "Mi CV"
```

**Paso 2:** Descarga/Copia todos los archivos
```
Descarga o copia todos los archivos .html, .js, .css y .md
Pega en la carpeta "Mi CV"
```

**Paso 3:** Abre la aplicación
```
Doble clic en index.html
Se abrirá en tu navegador automáticamente
```

### Opción 2: Desde VS Code

```bash
1. Abre VS Code
2. File → Open Folder → Selecciona la carpeta del proyecto
3. Abre index.html
4. Click derecho → "Open with Live Server" (si tienes la extensión)
5. O simplemente: doble clic en index.html
```

### Opción 3: Desde Línea de Comandos

```bash
# Windows (PowerShell)
cd "C:\Users\tu-usuario\Desktop\CV"
start index.html

# Windows (CMD)
cd C:\Users\tu-usuario\Desktop\CV
index.html

# Mac (Terminal)
cd ~/Desktop/CV
open index.html

# Linux (Terminal)
cd ~/Desktop/CV
xdg-open index.html
```

---

## 📖 Primer Uso

### Paso 1: Abre la aplicación
```
index.html → Tu navegador
```

### Paso 2: Completa datos personales
```
Nombre, email, teléfono, ciudad
(Obligatorio para ver vista previa)
```

### Paso 3: Rellena perfil profesional
```
3-4 líneas describiendo quién eres
La vista previa se actualiza automáticamente
```

### Paso 4: Añade experiencia
```
Click en "+ Añadir Experiencia"
Puesto, empresa, fechas, logros
Usa la fórmula XYZ para logros
```

### Paso 5: Completa resto de secciones
```
Educación → Universidad y año
Habilidades → Lista separada por comas
Idiomas → Idioma y nivel
```

### Paso 6: Descarga tu CV
```
Click en "Descargar PDF"
Se descargará como CV-TuNombre.pdf
```

---

## 💾 Almacenamiento y Respaldo

### Datos se guardan en:
```
localStorage del navegador
↓
Se actualiza automáticamente
↓
Persiste entre sesiones
```

### Para hacer backup:
```
1. Abre "Descargar PDF" → PDF de tu CV ✅
2. O exporta datos JSON (ver sección avanzada)
3. O simplemente mantine los archivos guardados
```

### Para cambiar de navegador/PC:
```
1. En PC nuevo: abre index.html
2. Rellena de nuevo (localStorage no se traslada)
O:
2. Recopia los archivos a la nueva ubicación
```

---

## 🔧 Configuración

### Cambiar colores del CV

Abre **styles.css** y busca:
```css
:root {
    --primary-color: #1a3a52;      ← Azul marino
    --accent-color: #2563eb;       ← Azul brillante
    ...
}
```

Cambia los códigos hexadecimales por tus colores.

### Cambiar fuentes

Busca en **styles.css**:
```css
--font-family: 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
```

Reemplaza con tus fuentes preferidas.

### Añadir más secciones

Edita **index.html** y duplica un `<section class="form-section">`.

---

## 🎮 Uso Avanzado

### Ver datos en localStorage

Abre navegador → F12 → Console → Pega:
```javascript
JSON.parse(localStorage.getItem('cvData'))
```

### Exportar datos como JSON

En la consola:
```javascript
download(JSON.stringify(JSON.parse(localStorage.getItem('cvData'))), 
'cv-backup.json', 'application/json')
```

### Limpiar localStorage

En la consola:
```javascript
localStorage.removeItem('cvData')
```

O usa el botón "Limpiar" en la app.

### Ver código HTML del CV

Abre navegador → F12 → Inspector → Click en el CV preview.

---

## 🖨️ Impresión y PDF

### Opción 1: Botón integrado (Recomendado)
```
Click en "Descargar PDF"
→ Descarga automática
```

### Opción 2: Desde navegador
```
CV → Click derecho → Imprimir
→ Guardar como PDF
→ Elige ubicación
```

### Opción 3: Online (si conviertes a web)
```
Sube archivos a netlify.com o vercel.com
Comparte URL
```

---

## 📱 En Diferentes Dispositivos

### Desktop (1200px+)
✅ Dos columnas (formulario + vista previa)
✅ Óptimo para editar

### Tablet (768-1200px)
✅ Una columna apilada
✅ Scroll vertical

### Móvil (<768px)
✅ Optimizado para pantalla pequeña
✅ Botones grandes
✅ Scroll normal

---

## 🔒 Privacidad y Seguridad

### Tus datos:
- ✅ Se guardan **localmente** (localStorage)
- ✅ **No se envían** a ningún servidor
- ✅ **No se usan** para tracking
- ✅ **Son privados** 100%

### Si compartis la computadora:
```
Los datos están en el navegador
→ Si otro usa el mismo navegador, puede verlos
→ Solución: Limpia con el botón "Limpiar"
O usa modo "Privado/Incógnito"
```

---

## ⚡ Solución de Problemas

### Problema: No veo la vista previa
**Solución:**
1. Completa nombre + email mínimo
2. Recarga la página (F5)
3. Verifica que JavaScript esté habilitado

### Problema: El PDF no descarga
**Solución:**
1. Completa nombre + email
2. Intenta otro navegador
3. Verifica permisos de descarga

### Problema: Los datos desaparecieron
**Solución:**
1. Abre consola (F12) y comprueba:
   ```javascript
   localStorage.getItem('cvData')
   ```
2. Si devuelve `null`, usa GUIA_RAPIDA.md para crear de nuevo
3. Si tiene datos, recarga la página

### Problema: Campos duplicados
**Solución:**
1. Click en botón "✕" para eliminar
2. Click en "Generar CV" para actualizar

### Problema: Navegador lento
**Solución:**
1. Cierra otras pestañas
2. Limpia cache (Ctrl+Shift+Delete)
3. Intenta navegador diferente

---

## 🔄 Actualización del Proyecto

### Para actualizar (si hay nuevas versiones):
```
1. Descarga archivos nuevos
2. Reemplaza en tu carpeta
3. Tus datos en localStorage se mantienen
```

### Para mantener respaldo de cambios:
```
1. Descarga PDF regularmente
2. O exporta datos JSON
3. O anota en documento de texto
```

---

## 📤 Compartir tu CV

### Opción 1: Envía PDF
```
Click "Descargar PDF"
→ Adjunta en email
→ Envía a recruiter
```

### Opción 2: Compartir aplicación
```
Copia toda la carpeta "Mi CV"
→ Comparte por USB/Drive
→ Otros pueden usar igual
```

### Opción 3: Publicar en web (Avanzado)
```
1. Sube carpeta a Netlify/Vercel
2. Obtén URL pública
3. Comparte link
→ Otros pueden acceder desde navegador
→ Sus datos serán locales en su navegador
```

---

## 🎯 Checklist Final

Antes de usar en serio:

- [ ] ¿Se abre index.html en navegador?
- [ ] ¿Se actualiza la vista previa al escribir?
- [ ] ¿Se guardan datos automáticamente?
- [ ] ¿Puedo descargar PDF?
- [ ] ¿Se mantienen datos al cerrar/reabrir?
- [ ] ¿Funciona en móvil?
- [ ] ¿Se ve bien el PDF descargado?
- [ ] ¿Puedo ver ejemplo.html?

---

## 📞 Contacto/Soporte

Si algo no funciona:

1. Comprueba compatibilidad de navegador
2. Lee README.md → Troubleshooting
3. Consulta GUIA_RAPIDA.md
4. Verifica archivos estén todos presentes
5. Intenta en navegador diferente

---

## 🚀 Tips de Uso

1. **Practica primero con ejemplo.html**
   - Ver cómo se vería

2. **Copia de tu LinkedIn**
   - Información ya está ahí

3. **Múltiples versiones**
   - Crea carpetas por puesto objetivo
   - Customiza experiencia según puesto

4. **Actualiza regularmente**
   - Cada nuevo trabajo/skill
   - Mensualmente mínimo

5. **Respaldo en PDF**
   - Descarga regularmente
   - Guarda en carpeta "Documentos"

---

## 📊 Especificaciones

| Aspecto | Detalles |
|--------|---------|
| **Tamaño total** | ~110KB |
| **Navegadores** | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |
| **Almacenamiento** | localStorage (5-10MB disponibles) |
| **Velocidad** | Instantáneo |
| **Dependencias** | html2pdf.js (incluida) |
| **Privacidad** | 100% local |
| **Costo** | Gratis |

---

## ✨ Siguientes Pasos

1. **Descarga los archivos**
   ```
   Todos los archivos .html, .js, .css, .md en una carpeta
   ```

2. **Abre index.html**
   ```
   Doble clic o arrastra a navegador
   ```

3. **Completa tu información**
   ```
   Sigue la GUIA_RAPIDA.md
   ```

4. **Descarga tu PDF**
   ```
   Click en "Descargar PDF"
   ```

5. **¡Usa tu CV profesional!**
   ```
   Envía a recruiters, sube a plataformas de empleo
   ```

---

*Creado para simplificar la creación de CVs profesionales.* ✨

**Última actualización:** Agosto 2026
**Versión:** 1.0
