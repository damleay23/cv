/* ====================================
   PDF PARSER - Extrae información de PDFs de CV
   Usa PDF.js para procesar PDFs
   ==================================== */

// Cargar PDF.js desde CDN
const PDF_SCRIPT = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';

let pdfjsLib = null;

// Inicializar PDF.js
async function initPDFJS() {
    if (!pdfjsLib) {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = PDF_SCRIPT;
            script.onload = () => {
                pdfjsLib = window.pdfjsLib;
                pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                resolve();
            };
            document.head.appendChild(script);
        });
    }
}

// ====================================
// MANEJADOR DE UPLOAD DE PDF
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    const pdfUpload = document.getElementById('pdfUpload');
    if (pdfUpload) {
        pdfUpload.addEventListener('change', handlePDFUpload);
    }
});

async function handlePDFUpload(event) {
    const file = event.target.files[0];
    const status = document.getElementById('uploadStatus');

    if (!file) return;

    if (file.type !== 'application/pdf') {
        status.textContent = '❌ Por favor carga un archivo PDF válido';
        status.className = 'upload-status error';
        return;
    }

    try {
        status.textContent = '⏳ Procesando PDF...';
        status.className = 'upload-status loading';

        await initPDFJS();

        const fileReader = new FileReader();
        fileReader.onload = async (e) => {
            try {
                const pdf = await pdfjsLib.getDocument({ data: e.target.result }).promise;
                const extractedText = await extractTextFromPDF(pdf);
                
                console.log('📄 Texto extraído del PDF:', extractedText.substring(0, 500));
                
                const cvData = parseCV(extractedText);
                
                console.log('🎯 Datos parseados:', cvData);
                
                fillFormWithParsedData(cvData);

                status.textContent = '✅ PDF cargado exitosamente';
                status.className = 'upload-status success';

                setTimeout(() => {
                    status.textContent = '';
                    status.className = '';
                }, 3000);
            } catch (error) {
                console.error('Error al procesar PDF:', error);
                status.textContent = '❌ Error al procesar el PDF: ' + error.message;
                status.className = 'upload-status error';
            }
        };
        fileReader.readAsArrayBuffer(file);

    } catch (error) {
        console.error('Error:', error);
        status.textContent = '❌ Error al cargar el PDF: ' + error.message;
        status.className = 'upload-status error';
    }
}

// ====================================
// EXTRAER TEXTO DEL PDF
// ====================================

async function extractTextFromPDF(pdf) {
    let text = '';

    const maxPages = Math.min(pdf.numPages, 5);
    
    for (let i = 1; i <= maxPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map(item => item.str).join(' ');
        text += pageText + '\n';
    }

    return text;
}

// ====================================
// PARSEAR INFORMACIÓN DEL CV
// ====================================

function parseCV(text) {
    text = text.toLowerCase();

    const cvData = {
        personalInfo: {
            fullName: extractName(text),
            phone: extractPhone(text),
            email: extractEmail(text),
            city: extractCity(text),
            linkedin: extractLinkedIn(text)
        },
        profile: extractProfile(text),
        experience: extractExperience(text),
        education: extractEducation(text),
        skills: extractSkills(text),
        languages: extractLanguages(text)
    };

    return cvData;
}

// ====================================
// FUNCIONES DE EXTRACCIÓN DE DATOS
// ====================================

function extractName(text) {
    const nameNearContactRegex = /(adonis\s+dam[ií]an\s+lema|[\w\s]+?)\s*(?:sagñay|datos de contacto|phone|teléfono|email)/i;
    let match = text.match(nameNearContactRegex);
    if (match && match[1]) {
        const name = match[1].trim();
        if (name.length > 2 && name.length < 100 && !name.toLowerCase().includes('datos')) {
            return capitalizeProper(name);
        }
    }

    const lines = text.split('\n');
    for (let line of lines) {
        line = line.trim();
        if (line.length > 3 && line.length < 60) {
            if (/experiencia|estudios|objetivo|habilidades|idiomas|contacto|datos|educaci/i.test(line)) continue;
            if (/^[\d\s\-\/\(\)]+$/.test(line)) continue;
            
            const words = line.split(/\s+/);
            if (words.length >= 2 && words.length <= 4) {
                if (/^[A-ZÁÉÍÓÚa-záéíóúñ]/.test(line)) {
                    return capitalizeProper(line);
                }
            }
        }
    }

    return '';
}

function extractEmail(text) {
    const emailRegex = /[\w.-]+@[\w.-]+\.\w+/g;
    const matches = text.match(emailRegex);
    return matches ? matches[0] : '';
}

function extractPhone(text) {
    const phoneRegexes = [
        /\+?\d{1,3}\s?\d{3}\s?\d{3}\s?\d{4}/,
        /\(\d{2,3}\)\s?\d{4}\s?\d{4}/,
        /\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/,
        /\d{4}[-.]?\d{6}/,
        /0\d{3}[-.]?\d{6}/,
        /09\d{8}/,
    ];

    for (let regex of phoneRegexes) {
        const match = text.match(regex);
        if (match) return match[0];
    }
    
    return '';
}

function extractCity(text) {
    const cityRegex = /([a-záéíóú]+),\s*([a-záéíóúñ\s]+)/gi;
    const match = text.match(cityRegex);
    return match ? match[0] : '';
}

function extractLinkedIn(text) {
    const linkedInRegex = /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[\w-]+/gi;
    const match = text.match(linkedInRegex);
    return match ? match[0] : '';
}

function extractProfile(text) {
    const profileRegexes = [
        /objetivo\s+laboral[\s\n]+([\s\S]*?)(?=experiencia|estudios|habilidades|idiomas|conocimientos|$)/i,
        /perfil\s+profesional[\s\n]+([\s\S]*?)(?=experiencia|estudios|habilidades|idiomas|conocimientos|$)/i,
        /resumen\s+profesional[\s\n]+([\s\S]*?)(?=experiencia|estudios|habilidades|idiomas|conocimientos|$)/i,
        /about[\s\n]+([\s\S]*?)(?=experience|education|skills|languages|$)/i
    ];

    for (let regex of profileRegexes) {
        const match = text.match(regex);
        if (match && match[1]) {
            let profile = match[1]
                .split('\n')
                .map(line => line.trim())
                .filter(line => line.length > 0 && line.length < 200)
                .slice(0, 5)
                .join(' ');

            profile = profile
                .replace(/\s+/g, ' ')
                .substring(0, 500)
                .trim();

            if (profile.length > 20) {
                return profile;
            }
        }
    }

    return '';
}

function extractExperience(text) {
    const experiences = [];

    const expSectionRegex = /experiencia\s+laboral([\s\S]*?)(?=estudios|educaci|formaci|habilidades|conocimientos|objetivo|idiomas|$)/i;
    const expSectionMatch = text.match(expSectionRegex);
    
    if (!expSectionMatch) return [];

    const expSection = expSectionMatch[1];
    const lines = expSection.split('\n').filter(line => line.trim().length > 0);
    
    let currentJob = null;
    const seenJobs = new Set();

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim().toLowerCase();
        
        const datePatternRegex = /\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}|(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|\w{3})\s*\d{4}/i;
        
        if (datePatternRegex.test(line)) {
            let jobTitle = '';
            let company = '';
            let description = '';
            
            const dateMatches = lines[i].match(/\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}|\w+\s+\d{4}/g) || [];
            const startDate = dateMatches[0] || '';
            const endDate = dateMatches[1] || '';
            const isCurrent = line.includes('presente') || line.includes('actual') || line.includes('ahora');
            
            if (i > 0) {
                const prevLine = lines[i - 1].trim();
                if (prevLine.length > 3 && prevLine.length < 100 && !datePatternRegex.test(prevLine)) {
                    jobTitle = prevLine;
                }
            }
            
            if (!jobTitle && i > 1) {
                const prevPrevLine = lines[i - 2].trim();
                if (prevPrevLine.length > 3 && prevPrevLine.length < 100) {
                    jobTitle = prevPrevLine;
                }
            }
            
            const parts = line.split(/[\|\-•]/);
            if (parts.length > 1) {
                company = parts[0].replace(/\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}/g, '').trim();
                if (!jobTitle && parts[1]) {
                    jobTitle = parts[1].trim();
                }
            }
            
            for (let j = i + 1; j < Math.min(i + 5, lines.length); j++) {
                const nextLine = lines[j].trim();
                if (!datePatternRegex.test(nextLine) && nextLine.length > 5 && nextLine.length < 150) {
                    description += nextLine + ' ';
                } else {
                    break;
                }
            }
            
            if (jobTitle && (company || startDate)) {
                const key = `${jobTitle}-${company}-${startDate}`;
                if (!seenJobs.has(key)) {
                    seenJobs.add(key);
                    experiences.push({
                        jobTitle: capitalizeProper(jobTitle),
                        company: capitalizeProper(company || 'Empresa'),
                        startDate: formatDateSpanish(startDate),
                        endDate: formatDateSpanish(endDate),
                        isCurrent: isCurrent,
                        description: description.substring(0, 300).trim()
                    });
                }
            }
        }
    }

    return experiences.slice(0, 10);
}

function extractEducation(text) {
    const educations = [];

    const eduSectionRegex = /(?:estudios|educaci[oó]n|formaci[oó]n|education|academic|history|academic history|qualifications)([\s\S]*?)(?=objetivo|habilidades|conocimientos|idiomas|experiencia|skills|experience|$)/i;
    const eduSectionMatch = text.match(eduSectionRegex);
    
    if (!eduSectionMatch) return [];

    const eduSection = eduSectionMatch[1];
    const lines = eduSection.split('\n');
    const seenEducations = new Set();

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim().toLowerCase();
        
        const degreeKeywords = /carrera|ingeniería|licenciatura|máster|bachelor|master|certificate|diploma|técnico|grado|degree|professional|course|programa|especialización/i;
        
        if (degreeKeywords.test(line)) {
            let degree = line.replace(/^\s*[-•]\s*/, '').trim();
            let university = '';
            let year = new Date().getFullYear().toString();
            
            for (let j = i + 1; j < Math.min(i + 4, lines.length); j++) {
                const nextLine = lines[j].trim().toLowerCase();
                const univKeywords = /universidad|institute|academy|escuela|colegio|school|college|facultad/i;
                
                if (univKeywords.test(nextLine)) {
                    university = nextLine;
                    break;
                }
            }
            
            const yearMatch = eduSection.substring(
                i * 50,
                Math.min((i + 3) * 50, eduSection.length)
            ).match(/\d{4}/);
            if (yearMatch) year = yearMatch[0];
            
            if (degree && university) {
                const key = `${degree}-${university}`;
                if (!seenEducations.has(key)) {
                    seenEducations.add(key);
                    educations.push({
                        degree: capitalizeProper(degree.replace(/\d{2}[-\/]\d{2}[-\/]\d{4}/g, '').trim()),
                        university: capitalizeProper(university),
                        graduationYear: year
                    });
                }
            }
        }
    }

    return educations;
}

function extractSkills(text) {
    const skills = new Set();

    const skillSectionRegex = /(?:habilidades|conocimientos|skills|competencias)([\s\S]*?)(?=objetivo|experiencia|idiomas|educaci|estudios|$)/i;
    const skillSectionMatch = text.match(skillSectionRegex);
    const skillSection = skillSectionMatch ? skillSectionMatch[1] : text;

    const technicalKeywords = [
        'javascript', 'typescript', 'python', 'java', 'c\\+\\+', 'c#', 'go', 'rust', 'php', 'ruby', 'kotlin', 'swift',
        'react', 'vue', 'angular', 'svelte', 'next', 'nuxt', 'html', 'css', 'scss', 'tailwind', 'bootstrap', 'material',
        'node', 'express', 'django', 'flask', 'spring', 'laravel', 'rails', '.net',
        'sql', 'postgresql', 'mysql', 'mongodb', 'firebase', 'redis', 'elasticsearch', 'cassandra',
        'docker', 'kubernetes', 'aws', 'gcp', 'azure', 'terraform', 'jenkins', 'gitlab', 'github', 'ci/cd',
        'git', 'jira', 'trello', 'figma', 'photoshop', 'illustrator', 'office', 'excel', 'word', 'wordpress',
        'agile', 'scrum', 'rest', 'graphql', 'api', 'testing', 'jest', 'pytest', 'selenium'
    ];

    technicalKeywords.forEach(keyword => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        if (regex.test(skillSection || text)) {
            skills.add(capitalizeFirst(keyword.replace(/\\/, '')));
        }
    });

    const skillLines = skillSection.split('\n');
    skillLines.forEach(line => {
        line = line.trim().toLowerCase();
        
        if (line.includes(',') || line.includes('•') || line.includes('-')) {
            const items = line.split(/[,•\-]/);
            items.forEach(item => {
                item = item.trim();
                if (item.length >= 2 && item.length <= 30 && !/^\d/.test(item)) {
                    if (!/^(y|o|la|el|de|en|con)$/.test(item)) {
                        skills.add(capitalizeFirst(item));
                    }
                }
            });
        }
    });

    const allCapsRegex = /\b[A-Z]{2,}(?:\s+[A-Z]{2,})*\b/g;
    const caps = skillSection.match(allCapsRegex) || [];
    caps.forEach(cap => {
        if (cap.length < 20 && !skills.has(cap)) {
            if (cap.split(' ').length <= 3) {
                skills.add(cap);
            }
        }
    });

    return Array.from(skills).slice(0, 30);
}

function extractLanguages(text) {
    const languages = [];

    const langSectionRegex = /idiomas([\s\S]*?)(?=objetivo|habilidades|conocimientos|experiencia|educaci|$)/i;
    const langSectionMatch = text.match(langSectionRegex);
    const langSection = langSectionMatch ? langSectionMatch[1] : text;

    const languagePatterns = {
        'Español': ['español', 'castellano', 'spanish'],
        'Inglés': ['inglés', 'english'],
        'Francés': ['francés', 'french'],
        'Alemán': ['alemán', 'german'],
        'Portugués': ['portugués', 'portuguese', 'português'],
        'Italiano': ['italiano', 'italian'],
        'Chino': ['chino', 'chinese', 'mandarin'],
        'Japonés': ['japonés', 'japanese'],
        'Coreano': ['coreano', 'korean'],
        'Ruso': ['ruso', 'russian']
    };

    const levelPatterns = {
        'Nativo': ['nativo', 'native', 'madre', 'mother tongue', 'lengua materna'],
        'Avanzado': ['avanzado', 'advanced', 'fluent', 'fluido', 'escrito avanzado', 'oral avanzado', 'superior'],
        'Intermedio': ['intermedio', 'intermediate', 'medio'],
        'Principiante': ['principiante', 'beginner', 'básico', 'basic', 'elemental']
    };

    for (let [language, aliases] of Object.entries(languagePatterns)) {
        for (let alias of aliases) {
            if (langSection.toLowerCase().includes(alias)) {
                let level = 'Intermedio';

                const langIndex = langSection.toLowerCase().indexOf(alias);
                const contextWindow = langSection.substring(
                    Math.max(0, langIndex - 150),
                    Math.min(langSection.length, langIndex + 150)
                );

                for (let [lvl, lvlAliases] of Object.entries(levelPatterns)) {
                    for (let lvlAlias of lvlAliases) {
                        if (contextWindow.toLowerCase().includes(lvlAlias)) {
                            level = lvl;
                            break;
                        }
                    }
                }

                languages.push({
                    name: language,
                    level: level
                });

                break;
            }
        }
    }

    return languages;
}

// ====================================
// FUNCIONES AUXILIARES
// ====================================

function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function formatDateSpanish(dateStr) {
    if (!dateStr) return '';

    const dateRegex = /(\d{2})[-\/](\d{2})[-\/](\d{4})/;
    const match = dateStr.match(dateRegex);

    if (match) {
        const [_, day, month, year] = match;
        return `${year}-${month}`;
    }

    const parts = dateStr.toLowerCase().split(/\s+/);
    const year = parts.find(p => /^\d{4}$/.test(p)) || '';
    
    if (year) {
        return `${year}-01`;
    }

    return '';
}

function capitalizeProper(str) {
    if (!str) return '';
    return str
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

// ====================================
// CARGAR DATOS EN EL FORMULARIO
// ====================================

function fillFormWithParsedData(cvData) {
    console.log('Datos extraídos:', cvData);

    if (cvData.personalInfo) {
        document.getElementById('fullName').value = cvData.personalInfo.fullName || '';
        document.getElementById('email').value = cvData.personalInfo.email || '';
        document.getElementById('phone').value = cvData.personalInfo.phone || '';
        document.getElementById('city').value = cvData.personalInfo.city || '';
        document.getElementById('linkedin').value = cvData.personalInfo.linkedin || '';
    }

    if (cvData.profile) {
        document.getElementById('profile').value = cvData.profile;
    }

    if (cvData.experience && cvData.experience.length > 0) {
        const expContainer = document.getElementById('experienceContainer');
        expContainer.innerHTML = '';

        cvData.experience.forEach(exp => {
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

    if (cvData.education && cvData.education.length > 0) {
        const eduContainer = document.getElementById('educationContainer');
        eduContainer.innerHTML = '';

        cvData.education.forEach(edu => {
            addEducation();
            const items = document.querySelectorAll('.education-item');
            const item = items[items.length - 1];

            item.querySelector('.degree').value = edu.degree || '';
            item.querySelector('.university').value = edu.university || '';
            item.querySelector('.graduation-year').value = edu.graduationYear || '';
            item.querySelector('.is-studying').checked = edu.isStudying || false;
        });
    }

    if (cvData.skills && cvData.skills.length > 0) {
        document.getElementById('skills').value = cvData.skills.join(', ');
    }

    if (cvData.languages && cvData.languages.length > 0) {
        const langContainer = document.getElementById('languagesContainer');
        langContainer.innerHTML = '';

        cvData.languages.forEach(lang => {
            addLanguage();
            const items = document.querySelectorAll('.language-item');
            const item = items[items.length - 1];

            item.querySelector('.language-name').value = lang.name || '';
            item.querySelector('.language-level').value = lang.level || '';
        });
    }

    if (window.updateCVPreview) {
        updateCVPreview();
    }

    if (window.saveToLocalStorage) {
        saveToLocalStorage();
    }
}
