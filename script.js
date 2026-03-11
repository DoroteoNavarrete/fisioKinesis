/* ========================
   FisioKinesis — script.js
======================== */

// ========================
// NAVBAR: HAMBURGER
// ========================
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
});

// Close mobile menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
    });
});

// ========================
// NAVBAR: ACTIVE LINK ON SCROLL
// ========================
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function updateActiveLink() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top    = section.offsetTop;
        const height = section.offsetHeight;
        const id     = section.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
            navAnchors.forEach(a => a.classList.remove('active'));
            const active = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (active) active.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

// ========================
// SCROLL REVEAL
// ========================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

// ========================
// SERVICE MODALS
// ========================
const serviceData = {
    rehabilitacion: {
        icon:  '<i class="fa-solid fa-person-walking"></i>',
        title: 'Rehabilitación y prevención de lesiones',
        desc:  'Tratamiento especializado para recuperar la función y movilidad tras lesiones musculares, tendinosas, ligamentosas o articulares. Utilizamos técnicas basadas en evidencia científica para acelerar tu recuperación, reducir el dolor y prevenir recaídas. Cada plan es diseñado de forma personalizada según tus necesidades, objetivos y forma única de moverte.'
    },
    percepcion: {
        icon:  '<i class="fa-solid fa-brain"></i>',
        title: 'Percepción corporal',
        desc:  'La percepción corporal es la capacidad de sentir, reconocer y comprender cómo se organiza tu cuerpo en el espacio. A través de ejercicios de exploración sensorial y movimiento consciente, trabajamos para mejorar la conexión mente-cuerpo, optimizar patrones de movimiento y desarrollar una mayor conciencia de tus posturas y gestos cotidianos.'
    },
    terapia: {
        icon:  '<i class="fa-solid fa-hands"></i>',
        title: 'Terapia manual',
        desc:  'Conjunto de técnicas manuales terapéuticas aplicadas directamente sobre tejidos blandos y articulaciones. Incluye masoterapia, movilizaciones articulares y estiramientos dirigidos para aliviar el dolor, reducir tensiones musculares y recuperar el movimiento natural. Ideal para contracturas, dolores crónicos y limitación de movilidad.'
    },
    ejercicio: {
        icon:  '<i class="fa-solid fa-dumbbell"></i>',
        title: 'Ejercicio terapéutico',
        desc:  'Programa de ejercicios personalizados diseñados específicamente para tus necesidades de rehabilitación o mejora funcional. Combinamos movimientos activos, fortalecimiento progresivo y trabajo de control motor para restaurar la función, prevenir lesiones y mejorar tu calidad de vida. El movimiento como herramienta principal de recuperación.'
    },
    pilates: {
        icon:  '<i class="fa-solid fa-heart-pulse"></i>',
        title: 'Clases de Fisioterapia y Pilates',
        desc:  'Sesiones individuales o grupales que combinan los principios del Pilates terapéutico con el conocimiento fisioterapéutico. Trabajamos la estabilidad del core, la flexibilidad, el control postural y la respiración. Ideal para prevención de lesiones, rehabilitación, mejora del rendimiento físico y bienestar general.'
    },
    domicilio: {
        icon:  '<i class="fa-solid fa-house-medical"></i>',
        title: 'Fisioterapia a domicilio',
        desc:  'Llevamos la atención fisioterapéutica directamente a tu hogar. Ideal para pacientes con movilidad reducida, adultos mayores o quienes prefieren recibir tratamiento en la comodidad de su casa. Contás con la misma calidad profesional y atención personalizada, adaptada a tu entorno cotidiano y a tu ritmo.'
    }
};

const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');
const modalIcon    = document.getElementById('modalIcon');
const modalTitle   = document.getElementById('modalTitle');
const modalDesc    = document.getElementById('modalDesc');
const modalCTA     = document.getElementById('modalCTA');

// Open modal on card click
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', () => {
        const key  = card.dataset.service;
        const data = serviceData[key];
        if (!data) return;

        modalIcon.innerHTML  = data.icon;
        modalTitle.textContent = data.title;
        modalDesc.textContent  = data.desc;

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        modalClose.focus();
    });
});

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalCTA.addEventListener('click', closeModal);

// Close on overlay click (outside modal box)
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) closeModal();
});

// ========================
// REVIEWS CAROUSEL
// ========================
const track       = document.getElementById('carouselTrack');
const dotsContainer = document.getElementById('carouselDots');
const prevBtn     = document.getElementById('prevBtn');
const nextBtn     = document.getElementById('nextBtn');
const reviewCards = document.querySelectorAll('.review-card');
const totalSlides = reviewCards.length;

let current         = 0;
let autoplayTimer   = null;

// Generate dots dynamically
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.dataset.index = i;
    dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll('.dot');

// Activar primer slide
reviewCards[0].classList.add('active');

function goToSlide(index) {
    current = ((index % totalSlides) + totalSlides) % totalSlides;
    
    // Ocultar todos los slides
    reviewCards.forEach(card => card.classList.remove('active'));
    
    // Mostrar slide actual
    reviewCards[current].classList.add('active');
    
    // Actualizar dots
    dots.forEach(d => d.classList.remove('active'));
    if (dots[current]) dots[current].classList.add('active');
}

function startAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => goToSlide(current + 1), 5000);
}

prevBtn.addEventListener('click', () => { goToSlide(current - 1); startAutoplay(); });
nextBtn.addEventListener('click', () => { goToSlide(current + 1); startAutoplay(); });

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        goToSlide(parseInt(dot.dataset.index, 10));
        startAutoplay();
    });
});

// Touch / swipe support for carousel
let touchStartX = 0;

track.parentElement.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
}, { passive: true });

track.parentElement.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
        goToSlide(diff > 0 ? current + 1 : current - 1);
        startAutoplay();
    }
}, { passive: true });

startAutoplay();

// ========================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const offsetTop = target.offsetTop - 72; // nav height
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});
