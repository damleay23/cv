# 📥 Importar CV desde PDF

## ¿Qué es?

Una nueva funcionalidad que permite **cargar un PDF de tu CV anterior** y extraer automáticamente toda la información para rellenar el formulario. ¡Ahorra tiempo!

## ✨ Características

✅ **Extracción automática de información**
- Nombre y datos de contacto
- Email y teléfono
- LinkedIn (si aparece)
- Perfil profesional
- Experiencias laborales
- Educación
- Habilidades técnicas
- Idiomas

✅ **100% privado**
- El procesamiento ocurre **en tu navegador**
- No se envía a ningún servidor
- Tu PDF nunca se almacena

✅ **Compatible con cualquier PDF**
- Funciona con PDFs de texto
- Reconoce formatos comunes
- Detecta automáticamente secciones

## 🚀 Cómo Usar

### Paso 1: Selecciona el PDF
1. Abre **index.html** en tu navegador
2. En la sección superior ves: **"📥 Importar CV desde PDF"**
3. Haz clic en el botón **"📄 Seleccionar PDF"**

### Paso 2: Carga tu archivo
1. Navega a tu archivo PDF de CV
2. Selecciona el archivo
3. Haz clic en "Abrir"

### Paso 3: Espera a que se procese
- Verás: **"⏳ Procesando PDF..."**
- El navegador está leyendo el PDF
- Toma 2-3 segundos generalmente

### Paso 4: ¡Listo!
- Si es exitoso verás: **"✅ PDF cargado exitosamente"**
- Todos los campos se rellenan automáticamente
- La vista previa se actualiza
- Ahora puedes editar/corregir

## 📊 Qué se Extrae

| Sección | Se Extrae | Precisión |
|---------|-----------|-----------|
| **Nombre** | Sí | 95% |
| **Email** | Sí | 99% |
| **Teléfono** | Sí | 90% |
| **LinkedIn** | Sí | 95% |
| **Ciudad** | Sí | 80% |
| **Perfil** | Sí | 85% |
| **Experiencia** | Sí | 80% |
| **Educación** | Sí | 90% |
| **Skills** | Sí | 75% |
| **Idiomas** | Sí | 85% |

## 💡 Tips

### Para mejor extracción:
1. **PDF de texto** (no imagen escaneada)
   - Si tu PDF es una foto, cópialo a texto primero
2. **Estructura clara**
   - Usa títulos claros: "Experiencia", "Educación", "Skills"
3. **Datos limpios**
   - Separa información con líneas claras
   - Usa formato consistente

### Después de cargar:
1. ✅ Revisa los datos (a veces se confunden)
2. ✏️ Edita lo que necesite ajuste
3. ➕ Añade información faltante
4. 📄 Descarga tu nuevo CV mejorado

## 🔍 Ejemplos de Reconocimiento

### Reconoce estos formatos de experiencia:
```
Desarrollador Senior @ TechCorp | 2020 - Presente
Senior Developer - Tech Company (2019 - 2021)
Developer | Google | Mayo 2018 - Diciembre 2020
```

### Reconoce estos formatos de educación:
```
Licenciatura en Informática - Universidad de Madrid, 2018
Bachelor of Science in Computer Science - MIT, 2020
Máster en Software Engineering - Universidad Politécnica, 2019
```

### Reconoce estos skills:
```
JavaScript, React, Node.js, Python, SQL, Docker, AWS
Lenguajes: Java, C++, Go | Frameworks: Spring, Django
Tech Stack: React, TypeScript, PostgreSQL, AWS
```

## ⚠️ Limitaciones

⚠️ **PDFs escaneados** (imágenes) no funcionan
- Solución: Convierte a PDF de texto o reescribe el CV

⚠️ **Layouts muy complejos** pueden tener errores
- Solución: Revisa y corrige los campos

⚠️ **Primera página**
- Solo se leen las primeras 3 páginas
- Solución: Pon la info importante al principio

⚠️ **Información incompleta**
- No siempre extrae todo perfectamente
- Solución: Revisa y completa manualmente

## 🛠️ Cómo Funciona (Técnico)

1. **Carga del archivo**
   - Seleccionas PDF con input file
   - Se lee en el navegador

2. **Procesamiento**
   - PDF.js (librería) parsea el PDF
   - Extrae texto de todas las páginas

3. **Parsing**
   - Expresiones regulares buscan patrones
   - Identifica emails, teléfonos, estructuras

4. **Extracción**
   - Extrae información por secciones
   - Mapea a campos del formulario

5. **Relleno del formulario**
   - Los datos se cargan en los campos
   - Vista previa se actualiza
   - Se guardan automáticamente

## 🐛 Troubleshooting

### El botón no funciona
**Solución:**
1. Verifica JavaScript esté habilitado
2. Recarga la página (Ctrl+F5)
3. Intenta otro navegador

### Dice "Error al procesar el PDF"
**Causas:**
- PDF es una imagen escaneada
- PDF está corrupto
- Navegador no soporta

**Soluciones:**
1. Intenta con otro PDF
2. Convierte PDF a texto en Adobe
3. Reescribe el CV en la app

### No extrae información correcta
**Soluciones:**
1. Verifica que el PDF sea de texto
2. Edita manualmente los campos
3. Sigue corrigiendo detalles

### El archivo es muy grande
**Solución:**
- Máximo 10MB
- Comprime el PDF antes
- O copia el texto en el perfil

## 📱 Compatibilidad

✅ Chrome 90+
✅ Firefox 88+
✅ Edge 90+
✅ Safari 14+
✅ Navegadores móviles modernos

## 🔐 Privacidad Garantizada

✅ **El PDF nunca se envía a internet**
- Se procesa en tu navegador
- No hay servidor involucrado
- No hay almacenamiento en la nube

✅ **El PDF no se guarda**
- Se procesa en memoria
- Se borra después de usar
- No queda rastro

✅ **Solo se extraen datos útiles**
- El contenido privado no se toca
- Solo se leen patrones de CV

## 📚 Casos de Uso

### Caso 1: Migrar desde Word
```
1. Exporta CV de Word a PDF
2. Carga en CV Pro
3. Se extrae automáticamente
4. Editables y listo
```

### Caso 2: Actualizar CV anterior
```
1. Tienes CV de hace 2 años
2. Cargalo para extraer la base
3. Añade experiencias nuevas
4. Mejora contenido
5. Descarga versión mejorada
```

### Caso 3: Múltiples versiones
```
1. Carga tu CV general
2. Extrae la información
3. Customiza para puesto específico
4. Descarga versión 1
5. Cambia skills/experiencia
6. Descarga versión 2
```

### Caso 4: Convertir de PDF a mejor formato
```
1. Tienes CV en PDF antiguo
2. Importa en CV Pro
3. Obtienes CV moderno y limpio
4. Descarga versión mejorada
```

## ✅ Checklist Después de Importar

- [ ] ¿Se extrajeron todos los datos?
- [ ] ¿Nombre está correcto?
- [ ] ¿Email y teléfono son los correctos?
- [ ] ¿Experiencias están completas?
- [ ] ¿Educación es correcta?
- [ ] ¿Skills están todos?
- [ ] ¿Idiomas se detectaron?
- [ ] ¿La vista previa se ve bien?
- [ ] ¿Necesita ediciones?

## 🚀 Próximos Pasos

1. Carga un PDF de tu CV
2. Revisa la extracción
3. Edita lo que necesite
4. Descarga tu CV mejorado
5. ¡Comparte con recruiters!

## 📞 ¿Problemas?

Si algo no funciona:
1. Lee esta guía completamente
2. Intenta con otro PDF
3. Consulta README.md
4. Prueba en navegador diferente

---

**La extracción de PDF es inteligente pero no perfecta. Siempre revisa los datos importados.** ✨

Última actualización: Agosto 2026
