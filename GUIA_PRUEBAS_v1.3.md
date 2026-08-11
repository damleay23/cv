# 🧪 Guía de Pruebas Rápidas - CV Pro v1.3

## Cómo Verificar que Todo Funciona ✅

---

## 🚀 Prueba 1: Abrir la Aplicación (2 minutos)

### Paso 1: Ejecutar
```
1. Abre la carpeta del proyecto
2. Busca archivo "index.html"
3. Abre con tu navegador (Chrome, Firefox, Edge, Safari)
```

### Paso 2: Verificar
- [x] Ves panel izquierdo (Formulario) y derecho (Vista previa)
- [x] No hay emojis en las etiquetas
- [x] Interface se ve limpia y profesional
- [x] Botones visibles y clickeables

### Resultado Esperado
```
✅ Interface cargada sin errores
✅ Sin emojis coloridos en formulario
✅ Panel de preview vacío (esperado)
```

---

## 🎨 Prueba 2: Probar Selector de Estilos (3 minutos)

### Paso 1: Localizar Selector
```
1. Mira el panel izquierdo
2. Busca sección "Estilo del CV"
3. Verás dropdown con 4 opciones
```

### Paso 2: Probar Cada Tema
```
1. Rellena nombre y email (mínimo para ver preview)
2. Haz click en "Estilo del CV"
3. Elige "Clásico (Azul)" → Observa cambios
4. Elige "Moderno (Gris)" → Observa cambios
5. Elige "Elegante (Negro)" → Observa cambios
6. Elige "Corporativo (Verde)" → Observa cambios
```

### Resultado Esperado
```
✅ Los colores cambian en tiempo real
✅ Cada tema tiene colores diferentes
✅ Texto siempre muy oscuro y legible
✅ Los colores son profesionales
```

### Colores a Observar
| Tema | Color Principal | Color Secundario |
|------|-----------------|-----------------|
| Clásico | Azul marino (#1a3a52) | Azul brillante (#2563eb) |
| Moderno | Gris profesional (#374151) | Gris medio (#6b7280) |
| Elegante | Negro (#000000) | Gris oscuro (#1f2937) |
| Corporativo | Verde corporativo (#047857) | Verde claro (#059669) |

---

## 📝 Prueba 3: Persistencia del Tema (3 minutos)

### Paso 1: Seleccionar Tema
```
1. Elige tema "Elegante (Negro)"
2. Verifica que el CV cambió
3. Cierra completamente el navegador (Alt+F4)
```

### Paso 2: Reabrir
```
1. Abre index.html nuevamente
2. Mira el dropdown de estilos
```

### Resultado Esperado
```
✅ El tema "Elegante (Negro)" está seleccionado
✅ El CV muestra ese estilo
✅ La preferencia se guardó automáticamente
```

### Si No Funciona
```
⚠️ Verifica que localStorage esté habilitado
⚠️ En navegadores privados/incógnito no se guarda
⚠️ Prueba en modo normal (no privado)
```

---

## 📋 Prueba 4: Llenar Formulario (5 minutos)

### Paso 1: Datos Personales
```
Nombre: Juan García López
Teléfono: +34 612 345 678
Email: juan@email.com
Ciudad: Madrid, España
LinkedIn: https://linkedin.com/in/juangarcia
```

### Paso 2: Perfil Profesional
```
"Ingeniero Full Stack con 8+ años de experiencia 
en desarrollo web escalable y aplicaciones móviles. 
Especializado en JavaScript, Python y DevOps. 
Apasionado por código limpio y buenas prácticas."
```

### Paso 3: Agregar Experiencia
```
Puesto: Senior Developer
Empresa: Tech Company S.L.
Desde: 2021-01
Hasta: (dejar vacío)
Marcar: ✓ Trabajo actual
Descripción: "Lideré equipo de 5 desarrolladores,
incrementando productividad 40% mediante metodología Agile"
```

### Paso 4: Agregar Educación
```
Título: Licenciatura en Informática
Universidad: Universidad Autónoma de Madrid
Año: 2016
```

### Paso 5: Skills
```
JavaScript, React, Node.js, Python, Docker,
AWS, PostgreSQL, Git, Agile, RESTful APIs
```

### Paso 6: Idiomas
```
Español - Nativo
Inglés - Avanzado
```

### Resultado Esperado
```
✅ Preview se actualiza en tiempo real
✅ CV muestra todos los datos
✅ Formato es profesional y limpio
✅ Texto muy oscuro y legible
```

---

## 📄 Prueba 5: Descargar PDF (2 minutos)

### Paso 1: Hacer Click
```
1. Rellena el formulario (prueba 4)
2. Haz click en botón "Descargar PDF"
```

### Paso 2: Verificar
```
1. Se abrirá un diálogo de descarga
2. Elige ubicación para guardar
3. Abre el PDF descargado
```

### Resultado Esperado
```
✅ Se descarga sin errores
✅ PDF se abre correctamente
✅ Formato es profesional
✅ Texto está muy oscuro
✅ El tema elegido está aplicado
```

### Si Algo Sale Mal
```
⚠️ Verifica que completaste nombre y email
⚠️ Intenta en otro navegador
⚠️ Asegúrate que permites descargas
```

---

## 📥 Prueba 6: Importar CV desde PDF (5 minutos)

### Paso 1: Preparar
```
1. Busca el archivo "CV.pdf" en la carpeta del proyecto
2. Este es un PDF de prueba disponible
```

### Paso 2: Subir
```
1. En panel izquierdo, ve a "Importar CV desde PDF"
2. Haz click en "Seleccionar PDF"
3. Selecciona "CV.pdf"
4. Espera el mensaje de éxito
```

### Paso 3: Verificar
```
1. El formulario se rellenará automáticamente
2. Mira los datos extraídos
3. Verifica que sean correctos
4. Edita si es necesario
5. Guarda si quieres
```

### Resultado Esperado
```
✅ Se carga exitosamente
✅ Se ven datos en el formulario:
   - Nombre personal
   - Email
   - Teléfono
   - Experiencias (múltiples)
   - Educación
   - Skills
   - Idiomas
```

### Posibles Datos Extraídos del CV.pdf
```
Nombre: Adonis Damián Lema Sagñay
Email: adonis@email.com
Teléfono: 0984321945
Ciudad: Ecuador
Experiencias: Varias detectadas
Educación: Ingeniería detectada
Skills: Python, SQL, etc.
```

---

## 💾 Prueba 7: Guardar Datos (3 minutos)

### Paso 1: Llenar Datos
```
1. Completa el formulario (ver Prueba 4)
2. Los datos se guardan automáticamente
```

### Paso 2: Cerrar
```
1. Cierra el navegador completamente
```

### Paso 3: Reabrir
```
1. Abre index.html nuevamente
```

### Resultado Esperado
```
✅ Todos tus datos están ahí
✅ Vista previa se restaura
✅ Tema elegido se mantiene
✅ Nada se perdió
```

---

## 🧹 Prueba 8: Limpiar Datos (2 minutos)

### Paso 1: Hacer Click
```
1. Rellena el formulario
2. Haz click en botón "Limpiar"
3. Confirma en el diálogo
```

### Resultado Esperado
```
✅ Todos los campos se vacían
✅ Vista previa vuelve a estado inicial
✅ localStorage se limpia
```

---

## 🎯 Checklist Completo

### Interface
- [ ] No hay emojis coloridos
- [ ] Interface es profesional
- [ ] Botones funcionan
- [ ] Panel dual visible

### Estilos
- [ ] 4 temas disponibles
- [ ] Cambios en tiempo real
- [ ] Tema se guarda
- [ ] Colores son profesionales

### Texto
- [ ] Texto muy oscuro
- [ ] Buena legibilidad
- [ ] Contraste adecuado
- [ ] Todos los temas oscuros

### Funcionalidad
- [ ] Formulario responde
- [ ] Preview actualiza
- [ ] PDF se descarga
- [ ] PDF importa datos

### Datos
- [ ] Se guardan automáticamente
- [ ] Se restauran al recargar
- [ ] Limpiar funciona
- [ ] Sin errores en consola

---

## 🐛 Si Algo No Funciona

### Problema: No veo cambios
```
Solución: 
1. Recarga la página (F5)
2. Abre DevTools (F12)
3. Revisa si hay errores en consola
```

### Problema: Datos no se guardan
```
Solución:
1. Verifica que NO estés en modo incógnito
2. Habilita localStorage en configuración
3. Intenta en otro navegador
```

### Problema: PDF no se descarga
```
Solución:
1. Completa nombre y email (requeridos)
2. Comprueba permisos de descarga
3. Intenta con otro navegador
```

### Problema: PDF no importa datos
```
Solución:
1. Verifica que sea un PDF válido
2. Intenta con "CV.pdf" incluido
3. Los errores aparecerán en consola (F12)
```

---

## 📊 Prueba de Performance

### Velocidad Esperada
```
Abrir aplicación: <1 segundo
Cambiar tema: Instantáneo
Llenar preview: <100ms
Descargar PDF: 1-2 segundos
```

### Si es más lento
```
1. Cierra otras pestañas
2. Limpia caché del navegador
3. Recarga página
4. Intenta en otro navegador
```

---

## 🎉 ¡Éxito!

Si todas las pruebas pasaron:

```
✅ CV Pro v1.3 está funcionando correctamente
✅ Puedes empezar a usar la aplicación
✅ Todos los requisitos se completaron
✅ La aplicación es productiva
```

---

**Versión de Pruebas**: 1.3
**Última actualización**: 7 de Agosto de 2026
**Tiempo total de pruebas**: ~25 minutos

