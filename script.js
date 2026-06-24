document.addEventListener('DOMContentLoaded', () => {

    /* ==================================================
       1. TEMA CLARO/OSCURO
       ================================================== */
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', newTheme);
        themeToggle.innerHTML = newTheme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    });

    /* ==================================================
       2. BARRA DE PROGRESO Y BOTÓN SUBIR
       ================================================== */
    const progressBar = document.getElementById('progressBar');
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', () => {
        let scrollTop = window.scrollY;
        let docHeight = document.body.offsetHeight - window.innerHeight;
        let progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = progress + '%';

        if (scrollTop > 300) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ==================================================
       3. ANIMACIONES AL SCROLL (Intersection Observer)
       ================================================== */
    const timelineItems = document.querySelectorAll('.timeline-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    timelineItems.forEach(item => observer.observe(item));

    /* ==================================================
       4. ACORDEÓN DE CLASES (Desplegar/Ocultar)
       ================================================== */
    const headers = document.querySelectorAll('.class-header');
    headers.forEach(header => {
        header.addEventListener('click', () => {
            const article = header.parentElement.parentElement;
            const body = header.nextElementSibling;
            
            // Toggle
            if (body.style.display === 'block') {
                body.style.display = 'none';
                article.classList.remove('active');
            } else {
                body.style.display = 'block';
                article.classList.add('active');
            }
        });
    });

    /* ==================================================
       5. BUSCADOR INTERNO
       ================================================== */
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        timelineItems.forEach(item => {
            const text = item.innerText.toLowerCase();
            if (text.includes(term)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });

    /* ==================================================
       6. SISTEMA DE QUIZ INTERACTIVO (20 Preguntas)
       ================================================== */
    const questions = [
        { q: "¿Cuál es la función principal de la memoria RAM?", options: ["Almacenar archivos permanentes", "Procesar gráficos", "Almacenar datos temporales en uso activo", "Refrigerar el CPU"], a: 2 },
        { q: "¿Por qué históricamente el SO Windows se instala en el disco C:?", options: ["Porque A: y B: eran para disqueteras", "Por C de Computadora", "Es aleatorio", "Por el fabricante del disco"], a: 0 },
        { q: "¿Cuál de estos colores corresponde a +12V en una fuente ATX?", options: ["Rojo", "Naranja", "Negro", "Amarillo"], a: 3 },
        { q: "En caso de que una PC encienda 2 seg. y se apague, una causa probable es:", options: ["Falta de drivers", "Cortocircuito o protección térmica del CPU", "Monitor desenchufado", "Disco desfragmentado"], a: 1 },
        { q: "¿Qué significa TDP?", options: ["Total Data Protocol", "Thermal Design Power", "Tech Data Provider", "Transfer Data Power"], a: 1 },
    ];

    let currentQ = 0;
    let score = 0;
    
    const qContainer = document.getElementById('quiz-question-container');
    const nextBtn = document.getElementById('nextBtn');
    const quizInfo = document.getElementById('quiz-info');
    
    function loadQuestion() {
        if (currentQ >= questions.length) {
            showResults();
            return;
        }
        
        quizInfo.innerText = `Pregunta ${currentQ + 1} de ${questions.length}`;
        const qData = questions[currentQ];
        
        let html = `<h3>${qData.q}</h3>`;
        qData.options.forEach((opt, index) => {
            html += `<button class="quiz-option" data-index="${index}">${opt}</button>`;
        });
        
        qContainer.innerHTML = html;
        nextBtn.style.display = 'none';

        const options = document.querySelectorAll('.quiz-option');
        options.forEach(opt => {
            opt.addEventListener('click', (e) => {
                options.forEach(o => o.classList.remove('selected'));
                e.target.classList.add('selected');
                nextBtn.style.display = 'inline-block';
            });
        });
    }

    nextBtn.addEventListener('click', () => {
        const selected = document.querySelector('.quiz-option.selected');
        if (selected) {
            if (parseInt(selected.dataset.index) === questions[currentQ].a) {
                score++;
            }
            currentQ++;
            loadQuestion();
        }
    });

    function showResults() {
        qContainer.innerHTML = '';
        nextBtn.style.display = 'none';
        quizInfo.style.display = 'none';
        
        const resultsDiv = document.getElementById('quiz-results');
        const certDiv = document.getElementById('certificate');
        resultsDiv.style.display = 'block';

        const percentage = (score / questions.length) * 100;
        
        certDiv.innerHTML = `
            <h3><i class="fas fa-award"></i> Certificado de Finalización</h3>
            <p>Se certifica que el usuario ha completado el módulo.</p>
            <h2 style="margin: 15px 0;">Puntaje Final: ${score} / ${questions.length} (${percentage}%)</h2>
            ${percentage >= 70 ? '<p style="color:var(--secondary); font-weight:bold; font-size:1.2rem;">¡Aprobado con éxito!</p>' : '<p style="color:#ef4444; font-weight:bold; font-size:1.2rem;">Requiere repaso.</p>'}
        `;
    }

    // Inicializar Quiz
    loadQuestion();

    /* ==================================================
       7. ACORDEÓN DEL ÍNDICE POR MESES
       ================================================== */
    const monthGroups = document.querySelectorAll('.month-group');
    
    monthGroups.forEach(group => {
        const title = group.querySelector('.month-title');
        
        title.addEventListener('click', () => {
            group.classList.toggle('active');
        });
    });

    /* ==================================================
       8. NUEVO: GENERADOR FLUIDO DE BURBUJAS DE FONDO
       ================================================== */
    const bubblesContainer = document.createElement('div');
    bubblesContainer.className = 'bubbles-container';
    document.body.prepend(bubblesContainer);

    function createBubble() {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        
        // Tamaño aleatorio entre 20px y 100px
        const size = Math.random() * 80 + 20; 
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        
        // Posición horizontal aleatoria
        bubble.style.left = `${Math.random() * 100}vw`;
        
        // Duración y retraso aleatorio para la animación
        bubble.style.animationDuration = `${Math.random() * 8 + 6}s`; // Entre 6s y 14s
        bubble.style.animationDelay = `${Math.random() * 3}s`;
        
        bubblesContainer.appendChild(bubble);

        // Limpiar las burbujas después de que salen de la pantalla para no saturar el DOM
        setTimeout(() => {
            bubble.remove();
        }, 15000);
    }
    
    // Generar una burbuja nueva cada 700ms
    setInterval(createBubble, 700);

});