/* ====================================
   APP.JS - Generador de CVs Profesionales
   Integración completa con el prompt experto en reclutamiento
   ==================================== */

// ====================================
// VARIABLES GLOBALES Y ESTADO
// ====================================

let cvData = {
    personalInfo: {},
    profile: '',
    experience: [],
    education: [],
    skills: [],
    languages: []
};

// ====================================
// INICIALIZACIÓN
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    loadFromLocalStorage();
    setupEventListeners();
    addExperience();
    addEducation();
    addLanguage();
});

// ====================================
// SETUP DE EVENTOS
// ====================================

function setupEventListeners() {
    const form = document.getElementById('cvForm');
    
    // Actualizar CV en tiempo real
    form.addEventListener('change', updateCVPreview);
    form.addEventListener('input', updateCVPreview);
    
    // Monitorear contador de caracteres
    document.getElementById('profile').addEventListener('input', function() {
        const count = this.value.length;
        this.nextElementSibling.textContent = `${count} / 500 caracteres`;
    });

    // Guardar datos automáticamente
    form.addEventListener('change', saveToLocalStorage);
    form.addEventListener('input', saveToLocalStorage);
    
    // Guardar tema seleccionado
    const styleSelect = document.getElementById('cvStyle');
    if (styleSelect) {
        styleSelect.addEventListener('change', function() {
            localStorage.setItem('cvStyle', this.value);
            updateCVPreview();
        });
    }
}

// ====================================
// MANEJO DE FORMULARIOS DINÁMICOS
// ====================================

function addExperience() {
    const container = document.getElementById('experienceContainer');
    const template = document.getElementById('experienceTemplate');
    const clone = template.content.cloneNode(true);
    
    const item = clone.querySelector('.experience-item');
    item.addEventListener('change', updateCVPreview);
    item.addEventListener('input', updateCVPreview);
    
    container.appendChild(clone);
}

function addEducation() {
    const container = document.getElementById('educationContainer');
    const template = document.getElementById('educationTemplate');
    const clone = template.content.cloneNode(true);
    
    const item = clone.querySelector('.education-item');
    item.addEventListener('change', updateCVPreview);
    item.addEventListener('input', updateCVPreview);
    
    container.appendChild(clone);
}

function addLanguage() {
    const container = document.getElementById('languagesContainer');
    const template = document.getElementById('languageTemplate');
    const clone = template.content.cloneNode(true);
    
    const item = clone.querySelector('.language-item');
    item.addEventListener('change', updateCVPreview);
    item.addEventListener('input', updateCVPreview);
    
    container.appendChild(clone);
}

function removeElement(button) {
    button.closest('.form-subsection').remove();
    updateCVPreview();
    saveToLocalStorage();
}

// ====================================
// COLECCIÓN DE DATOS DEL FORMULARIO
// ====================================

function collectFormData() {
    // Datos Personales
    cvData.personalInfo = {
        fullName: document.getElementById('fullName').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        city: document.getElementById('city').value,
        linkedin: document.getElementById('linkedin').value
    };

    // Perfil Profesional
    cvData.profile = document.getElementById('profile').value;

    // Experiencia Laboral
    cvData.experience = [];
    document.querySelectorAll('.experience-item').forEach(item => {
        const isCurrent = item.querySelector('.is-current').checked;
        cvData.experience.push({
            jobTitle: item.querySelector('.job-title').value,
            company: item.querySelector('.company').value,
            startDate: item.querySelector('.start-date').value,
            endDate: item.querySelector('.end-date').value,
            isCurrent: isCurrent,
            description: item.querySelector('.description').value
        });
    });

    // Educación
    cvData.education = [];
    document.querySelectorAll('.education-item').forEach(item => {
        cvData.education.push({
            degree: item.querySelector('.degree').value,
            university: item.querySelector('.university').value,
            graduationYear: item.querySelector('.graduation-year').value,
            isStudying: item.querySelector('.is-studying').checked
        });
    });

    // Habilidades (parsear por comas)
    const skillsText = document.getElementById('skills').value;
    cvData.skills = skillsText
        .split(',')
        .map(skill => skill.trim())
        .filter(skill => skill.length > 0);

    // Idiomas
    cvData.languages = [];
    document.querySelectorAll('.language-item').forEach(item => {
        cvData.languages.push({
            name: item.querySelector('.language-name').value,
            level: item.querySelector('.language-level').value
        });
    });

    return cvData;
}

// ====================================
// GENERACIÓN DE VISTA PREVIA DEL CV
// ====================================

function generateSidebarCV(data) {
    let html = '';
    
    // HEADER
    html += `
        <div class="cv-header">
            <div class="cv-name">${data.personalInfo.fullName}</div>
            <div class="cv-contact">
                ${data.personalInfo.phone ? `<div class="cv-contact-item">☎ ${data.personalInfo.phone}</div>` : ''}
                ${data.personalInfo.email ? `<div class="cv-contact-item">✉ ${data.personalInfo.email}</div>` : ''}
                ${data.personalInfo.city ? `<div class="cv-contact-item">⌂ ${data.personalInfo.city}</div>` : ''}
                ${data.personalInfo.linkedin ? `<div class="cv-contact-item">✦ <a href="${data.personalInfo.linkedin}" target="_blank" style="text-decoration: none; color: inherit;">LinkedIn</a></div>` : ''}
            </div>
        </div>
    `;
    
    html += `<div class="cv-content">`;
    
    // COLUMNA IZQUIERDA (Sidebar)
    html += `<div class="cv-sidebar">`;
    
    // Perfil en sidebar
    if (data.profile) {
        html += `
            <div class="cv-section">
                <div class="cv-section-title">Perfil Profesional</div>
                <div class="cv-profile">${data.profile}</div>
            </div>
        `;
    }
    
    // Idiomas en sidebar
    if (data.languages.some(lang => lang.name && lang.level)) {
        html += `
            <div class="cv-section">
                <div class="cv-section-title">Idiomas</div>
                <div class="cv-languages">
                    ${data.languages
                        .filter(lang => lang.name && lang.level)
                        .map(lang => `<div class="cv-language-item"><strong>${lang.name}</strong> - ${lang.level}</div>`)
                        .join('')}
                </div>
            </div>
        `;
    }
    
    html += `</div>`; // Cierre sidebar
    
    // COLUMNA DERECHA (Main)
    html += `<div class="cv-main">`;
    
    // Experiencia laboral
    if (data.experience.some(exp => exp.jobTitle || exp.company)) {
        html += `<div class="cv-section"><div class="cv-section-title">Experiencia Laboral</div>`;
        
        data.experience.forEach(exp => {
            if (exp.jobTitle && exp.company) {
                const dateRange = formatDateRange(exp.startDate, exp.endDate, exp.isCurrent);
                const descriptionLines = exp.description
                    .split('\n')
                    .map(line => line.trim())
                    .filter(line => line.length > 0)
                    .map(line => `<div class="cv-item-description">• ${line}</div>`)
                    .join('');
                
                html += `
                    <div class="cv-item">
                        <div class="cv-item-header">
                            <div>
                                <div class="cv-item-title">${exp.jobTitle}</div>
                                <div class="cv-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="cv-item-date">${dateRange}</div>
                        </div>
                        ${descriptionLines}
                    </div>
                `;
            }
        });
        
        html += `</div>`;
    }
    
    // Educación
    if (data.education.some(edu => edu.degree || edu.university)) {
        html += `<div class="cv-section"><div class="cv-section-title">Educación</div>`;
        
        data.education.forEach(edu => {
            if (edu.degree && edu.university) {
                const graduationYear = edu.isStudying ? 'Al presente' : edu.graduationYear;
                html += `
                    <div class="cv-item">
                        <div class="cv-item-header">
                            <div>
                                <div class="cv-item-title">${edu.degree}</div>
                                <div class="cv-item-subtitle">${edu.university}</div>
                            </div>
                            <div class="cv-item-date">${graduationYear}</div>
                        </div>
                    </div>
                `;
            }
        });
        
        html += `</div>`;
    }

    // Habilidades en main (lado derecho)
    if (data.skills.length > 0) {
        html += `
            <div class="cv-section">
                <div class="cv-section-title">Habilidades Técnicas</div>
                <div class="cv-skills">
                    ${data.skills.map(skill => `<span class="cv-skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
        `;
    }
    
    html += `</div>`; // Cierre main
    html += `</div>`; // Cierre content
    
    return html;
}

function updateCVPreview() {
    const data = collectFormData();
    const preview = document.getElementById('cvPreview');
    const styleSelect = document.getElementById('cvStyle');
    const selectedStyle = styleSelect ? styleSelect.value : 'classic';

    // Aplicar clase de estilo
    preview.className = `cv-preview style-${selectedStyle}`;

    // Validar si hay datos mínimos
    if (!data.personalInfo.fullName || !data.personalInfo.email) {
        preview.innerHTML = `
            <div class="empty-state">
                <p>Completa tu información personal para ver la vista previa del CV</p>
            </div>
        `;
        return;
    }

    // Usar función especial para sidebar
    if (selectedStyle === 'sidebar') {
        preview.innerHTML = generateSidebarCV(data);
        return;
    }

    // Generar HTML del CV para otros estilos
    let cvHTML = '';

    // HEADER con glifos Unicode monocromáticos
    cvHTML += `
        <div class="cv-header">
            <div class="cv-name">${data.personalInfo.fullName}</div>
            <div class="cv-contact">
                ${data.personalInfo.phone ? `<div class="cv-contact-item">☎ ${data.personalInfo.phone}</div>` : ''}
                ${data.personalInfo.email ? `<div class="cv-contact-item">✉ ${data.personalInfo.email}</div>` : ''}
                ${data.personalInfo.city ? `<div class="cv-contact-item">⌂ ${data.personalInfo.city}</div>` : ''}
                ${data.personalInfo.linkedin ? `<div class="cv-contact-item">✦ <a href="${data.personalInfo.linkedin}" target="_blank" style="color: inherit; text-decoration: none;">LinkedIn</a></div>` : ''}
            </div>
        </div>
    `;

    // PERFIL PROFESIONAL
    if (data.profile) {
        cvHTML += `
            <div class="cv-section">
                <div class="cv-section-title">Perfil Profesional</div>
                <div class="cv-profile">${data.profile}</div>
            </div>
        `;
    }

    // EXPERIENCIA LABORAL
    if (data.experience.some(exp => exp.jobTitle || exp.company)) {
        cvHTML += `<div class="cv-section"><div class="cv-section-title">Experiencia Laboral</div>`;
        
        data.experience.forEach(exp => {
            if (exp.jobTitle && exp.company) {
                const dateRange = formatDateRange(exp.startDate, exp.endDate, exp.isCurrent);
                
                // Convertir saltos de línea en puntos de lista
                const descriptionLines = exp.description
                    .split('\n')
                    .map(line => line.trim())
                    .filter(line => line.length > 0)
                    .map(line => `<div class="cv-item-description">• ${line}</div>`)
                    .join('');
                
                cvHTML += `
                    <div class="cv-item">
                        <div class="cv-item-header">
                            <div>
                                <div class="cv-item-title">${exp.jobTitle}</div>
                                <div class="cv-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="cv-item-date">${dateRange}</div>
                        </div>
                        ${descriptionLines}
                    </div>
                `;
            }
        });
        
        cvHTML += `</div>`;
    }

    // EDUCACIÓN
    if (data.education.some(edu => edu.degree || edu.university)) {
        cvHTML += `<div class="cv-section"><div class="cv-section-title">Educación</div>`;
        
        data.education.forEach(edu => {
            if (edu.degree && edu.university) {
                const graduationYear = edu.isStudying ? 'Al presente' : edu.graduationYear;
                cvHTML += `
                    <div class="cv-item">
                        <div class="cv-item-header">
                            <div>
                                <div class="cv-item-title">${edu.degree}</div>
                                <div class="cv-item-subtitle">${edu.university}</div>
                            </div>
                            <div class="cv-item-date">${graduationYear}</div>
                        </div>
                    </div>
                `;
            }
        });
        
        cvHTML += `</div>`;
    }

    // HABILIDADES TÉCNICAS
    if (data.skills.length > 0) {
        cvHTML += `
            <div class="cv-section">
                <div class="cv-section-title">Habilidades Técnicas</div>
                <div class="cv-skills">
                    ${data.skills.map(skill => `<span class="cv-skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
        `;
    }

    // IDIOMAS
    if (data.languages.some(lang => lang.name && lang.level)) {
        cvHTML += `
            <div class="cv-section">
                <div class="cv-section-title">Idiomas</div>
                <div class="cv-languages">
                    ${data.languages
                        .filter(lang => lang.name && lang.level)
                        .map(lang => `<div class="cv-language-item"><strong style="font-weight: 700;">${lang.name}</strong> - ${lang.level}</div>`)
                        .join('')}
                </div>
            </div>
        `;
    }

    preview.innerHTML = cvHTML;
}

// ====================================
// FUNCIONES AUXILIARES
// ====================================

function formatDateRange(startDate, endDate, isCurrent) {
    if (!startDate) return '';
    
    // Parsear el formato YYYY-MM correctamente sin problemas de zona horaria
    const [startYear, startMonth] = startDate.split('-');
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    
    const startMonthName = monthNames[parseInt(startMonth) - 1];
    const startStr = `${startMonthName} de ${startYear}`;
    
    if (isCurrent) {
        return `${startStr} - Presente`;
    }
    
    if (endDate) {
        const [endYear, endMonth] = endDate.split('-');
        const endMonthName = monthNames[parseInt(endMonth) - 1];
        const endStr = `${endMonthName} de ${endYear}`;
        return `${startStr} - ${endStr}`;
    }
    
    return startStr;
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function initializeForm() {
    const preview = document.getElementById('cvPreview');
    preview.innerHTML = `
        <div class="empty-state">
            <p>📝 Completa tu información para ver la vista previa del CV</p>
        </div>
    `;
}

// ====================================
// DESCARGA A PDF
// ====================================

function generatePDFContent() {
    const data = collectFormData();
    const styleSelect = document.getElementById('cvStyle');
    const selectedStyle = styleSelect ? styleSelect.value : 'classic';

    // Crear contenedor con clase de estilo para usar CSS original
    const tempContainer = document.createElement('div');
    tempContainer.className = `cv-preview style-${selectedStyle}`;
    tempContainer.style.padding = '50px';
    tempContainer.style.boxShadow = 'none';
    tempContainer.style.borderRadius = '0';
    tempContainer.style.maxWidth = '100%';

    // Generar el mismo HTML que updateCVPreview pero asegurando que sea copia pura
    let cvHTML = '';

    // HEADER
    cvHTML += `
        <div class="cv-header">
            <div class="cv-name">${data.personalInfo.fullName}</div>
            <div class="cv-contact">
                ${data.personalInfo.phone ? `<div class="cv-contact-item">☎ ${data.personalInfo.phone}</div>` : ''}
                ${data.personalInfo.email ? `<div class="cv-contact-item">✉ ${data.personalInfo.email}</div>` : ''}
                ${data.personalInfo.city ? `<div class="cv-contact-item">⌂ ${data.personalInfo.city}</div>` : ''}
                ${data.personalInfo.linkedin ? `<div class="cv-contact-item">✦ <a href="${data.personalInfo.linkedin}" target="_blank" style="color: inherit; text-decoration: none;">LinkedIn</a></div>` : ''}
            </div>
        </div>
    `;

    // PERFIL PROFESIONAL
    if (data.profile) {
        cvHTML += `
            <div class="cv-section">
                <div class="cv-section-title">Perfil Profesional</div>
                <div class="cv-profile">${data.profile}</div>
            </div>
        `;
    }

    // EXPERIENCIA LABORAL
    if (data.experience.some(exp => exp.jobTitle || exp.company)) {
        cvHTML += `<div class="cv-section"><div class="cv-section-title">Experiencia Laboral</div>`;
        
        data.experience.forEach(exp => {
            if (exp.jobTitle && exp.company) {
                const dateRange = formatDateRange(exp.startDate, exp.endDate, exp.isCurrent);
                
                const descriptionLines = exp.description
                    .split('\n')
                    .map(line => line.trim())
                    .filter(line => line.length > 0)
                    .map(line => `<div class="cv-item-description">• ${line}</div>`)
                    .join('');
                
                cvHTML += `
                    <div class="cv-item">
                        <div class="cv-item-header">
                            <div>
                                <div class="cv-item-title">${exp.jobTitle}</div>
                                <div class="cv-item-subtitle">${exp.company}</div>
                            </div>
                            <div class="cv-item-date">${dateRange}</div>
                        </div>
                        ${descriptionLines}
                    </div>
                `;
            }
        });
        
        cvHTML += `</div>`;
    }

    // EDUCACIÓN
    if (data.education.some(edu => edu.degree || edu.university)) {
        cvHTML += `<div class="cv-section"><div class="cv-section-title">Educación</div>`;
        
        data.education.forEach(edu => {
            if (edu.degree && edu.university) {
                const graduationYear = edu.isStudying ? 'Al presente' : edu.graduationYear;
                cvHTML += `
                    <div class="cv-item">
                        <div class="cv-item-header">
                            <div>
                                <div class="cv-item-title">${edu.degree}</div>
                                <div class="cv-item-subtitle">${edu.university}</div>
                            </div>
                            <div class="cv-item-date">${graduationYear}</div>
                        </div>
                    </div>
                `;
            }
        });
        
        cvHTML += `</div>`;
    }

    // HABILIDADES TÉCNICAS
    if (data.skills.length > 0) {
        cvHTML += `
            <div class="cv-section">
                <div class="cv-section-title">Habilidades Técnicas</div>
                <div class="cv-skills">
                    ${data.skills.map(skill => `<span class="cv-skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
        `;
    }

    // IDIOMAS
    if (data.languages.some(lang => lang.name && lang.level)) {
        cvHTML += `
            <div class="cv-section">
                <div class="cv-section-title">Idiomas</div>
                <div class="cv-languages">
                    ${data.languages
                        .filter(lang => lang.name && lang.level)
                        .map(lang => `<div class="cv-language-item"><strong>${lang.name}</strong> - ${lang.level}</div>`)
                        .join('')}
                </div>
            </div>
        `;
    }

    tempContainer.innerHTML = cvHTML;
    return tempContainer;
}

function downloadPDF() {
    const data = collectFormData();
    
    if (!data.personalInfo.fullName || !data.personalInfo.email) {
        alert('Por favor completa los datos personales mínimos.');
        return;
    }

    const pdfContent = generatePDFContent();
    const fileName = `CV-${data.personalInfo.fullName.replace(/\s+/g, '_')}.pdf`;

    // CRÍTICO: Forzar colores negros en TODOS los elementos antes de convertir a PDF
    const forceBlackColors = () => {
        const allElements = pdfContent.querySelectorAll('*');
        allElements.forEach(el => {
            // Aplicar negro a TODO excepto skill tags
            if (!el.classList.contains('cv-skill-tag')) {
                el.style.color = '#000000';
                el.style.setProperty('color', '#000000', 'important');
                el.style.opacity = '1';
                el.style.setProperty('opacity', '1', 'important');
            } else {
                // Los skill tags deben ser blancos
                el.style.color = '#ffffff';
                el.style.setProperty('color', '#ffffff', 'important');
            }
        });
    };

    // Ejecutar antes de convertir a PDF
    forceBlackColors();

    const options = {
        margin: 10,
        filename: fileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
            scale: 2, 
            useCORS: true, 
            logging: false, 
            backgroundColor: '#ffffff',
            allowTaint: true
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(options).from(pdfContent).save();
}

// ====================================
// RESETEAR FORMULARIO
// ====================================

function resetForm() {
    if (confirm('¿Deseas limpiar toda la información? Esta acción no se puede deshacer.')) {
        document.getElementById('cvForm').reset();
        localStorage.removeItem('cvData');
        
        // Limpiar arrays
        document.getElementById('experienceContainer').innerHTML = '';
        document.getElementById('educationContainer').innerHTML = '';
        document.getElementById('languagesContainer').innerHTML = '';
        
        // Reinicializar
        addExperience();
        addEducation();
        addLanguage();
        
        cvData = {
            personalInfo: {},
            profile: '',
            experience: [],
            education: [],
            skills: [],
            languages: []
        };
        
        updateCVPreview();
    }
}

// ====================================
// LOCAL STORAGE (PERSISTENCIA DE DATOS)
// ====================================

function saveToLocalStorage() {
    const data = collectFormData();
    localStorage.setItem('cvData', JSON.stringify(data));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('cvData');
    
    // Restaurar tema
    const savedStyle = localStorage.getItem('cvStyle');
    if (savedStyle) {
        const styleSelect = document.getElementById('cvStyle');
        if (styleSelect) {
            styleSelect.value = savedStyle;
        }
    }
    
    if (saved) {
        try {
            const data = JSON.parse(saved);
            
            // Restaurar información personal
            if (data.personalInfo) {
                document.getElementById('fullName').value = data.personalInfo.fullName || '';
                document.getElementById('phone').value = data.personalInfo.phone || '';
                document.getElementById('email').value = data.personalInfo.email || '';
                document.getElementById('city').value = data.personalInfo.city || '';
                document.getElementById('linkedin').value = data.personalInfo.linkedin || '';
            }
            
            // Restaurar perfil
            if (data.profile) {
                document.getElementById('profile').value = data.profile;
                const count = data.profile.length;
                document.querySelector('.char-count').textContent = `${count} / 500 caracteres`;
            }
            
            // Restaurar experiencia
            if (data.experience && data.experience.length > 0) {
                document.getElementById('experienceContainer').innerHTML = '';
                data.experience.forEach((exp, index) => {
                    addExperience();
                    const items = document.querySelectorAll('.experience-item');
                    const item = items[items.length - 1];
                    item.querySelector('.job-title').value = exp.jobTitle || '';
                    item.querySelector('.company').value = exp.company || '';
                    item.querySelector('.start-date').value = exp.startDate || '';
                    item.querySelector('.end-date').value = exp.endDate || '';
                    item.querySelector('.is-current').checked = exp.isCurrent || false;
                    item.querySelector('.description').value = exp.description || '';
                });
            }
            
            // Restaurar educación
            if (data.education && data.education.length > 0) {
                document.getElementById('educationContainer').innerHTML = '';
                data.education.forEach(edu => {
                    addEducation();
                    const items = document.querySelectorAll('.education-item');
                    const item = items[items.length - 1];
                    item.querySelector('.degree').value = edu.degree || '';
                    item.querySelector('.university').value = edu.university || '';
                    item.querySelector('.graduation-year').value = edu.graduationYear || '';
                    item.querySelector('.is-studying').checked = edu.isStudying || false;
                });
            }
            
            // Restaurar habilidades
            if (data.skills && data.skills.length > 0) {
                document.getElementById('skills').value = data.skills.join(', ');
            }
            
            // Restaurar idiomas
            if (data.languages && data.languages.length > 0) {
                document.getElementById('languagesContainer').innerHTML = '';
                data.languages.forEach(lang => {
                    addLanguage();
                    const items = document.querySelectorAll('.language-item');
                    const item = items[items.length - 1];
                    item.querySelector('.language-name').value = lang.name || '';
                    item.querySelector('.language-level').value = lang.level || '';
                });
            }
            
            // Actualizar vista previa
            updateCVPreview();
            
        } catch (error) {
            console.error('Error al cargar datos del localStorage:', error);
        }
    }
}

// ====================================
// SUBMIT DEL FORMULARIO
// ====================================

document.getElementById('cvForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const data = collectFormData();
    
    if (!data.personalInfo.fullName || !data.personalInfo.email) {
        alert('Por favor completa los datos personales.');
        return;
    }
    
    saveToLocalStorage();
    alert('✅ CV guardado exitosamente. Puedes descargar en PDF cuando lo desees.');
});
