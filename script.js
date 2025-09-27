// --- Gestion multilingue ---
const translations = {
                fr: {
                    footer_text: "&copy; 2025 Mohamed | Portfolio Développeur",
                project1_title: "Portfolio Moderne",
                project2_title: "Application de Gestion",
                project3_title: "API RESTful",
            nav_home: "Accueil",
            nav_about: "À propos",
            nav_projects: "Projets",
            nav_contact: "Contact",
            hero_desc: "Je conçois des applications web/mobile modernes, performantes et élégantes.<br>Passionné par l'innovation et la résolution de problèmes.",
            hero_learn: "En savoir plus",
            about_title: "À propos de moi",
            skills_title: "Compétences",
            projects_title: "Projets",
            contact_title: "Contact",
            about_text: "Développeur web passionné, j'ai une solide expérience dans la création d'applications modernes, performantes et élégantes. J'aime résoudre des problèmes complexes, apprendre en continu et proposer des solutions innovantes adaptées aux besoins des clients et du marché.",
            project1_desc: "Un site portfolio responsive et animé, mettant en avant mes compétences et réalisations avec une expérience utilisateur soignée.",
            project1_btn: "Voir le projet",
            project2_desc: "Application web pour la gestion de tâches et de projets, avec interface intuitive, notifications et statistiques en temps réel.",
            project2_btn: "Voir le projet",
            project3_desc: "Développement d'une API sécurisée et performante pour l'intégration de services tiers et la gestion de données.",
            project3_btn: "Voir le projet",
            contact_text: "Vous souhaitez collaborer, discuter d’un projet ou simplement échanger ?<br>N’hésitez pas à me contacter !",
            contact_btn: "Me contacter"
        },
                en: {
                    footer_text: "&copy; 2025 Mohamed | Developer Portfolio",
                project1_title: "Modern Portfolio",
                project2_title: "Management App",
                project3_title: "RESTful API",
            nav_home: "Home",
            nav_about: "About",
            nav_projects: "Projects",
            nav_contact: "Contact",
            hero_desc: "I design modern, high-performance and elegant web/mobile applications.<br>Passionate about innovation and problem solving.",
            hero_learn: "Learn more",
            about_title: "About me",
            skills_title: "Skills",
            projects_title: "Projects",
            contact_title: "Contact",
            about_text: "Passionate web developer with strong experience in building modern, high-performance and elegant applications. I love solving complex problems, continuous learning, and providing innovative solutions tailored to client and market needs.",
            project1_desc: "A responsive and animated portfolio site, showcasing my skills and achievements with a refined user experience.",
            project1_btn: "View project",
            project2_desc: "Web app for task and project management, with intuitive interface, notifications and real-time stats.",
            project2_btn: "View project",
            project3_desc: "Development of a secure and high-performance API for third-party service integration and data management.",
            project3_btn: "View project",
            contact_text: "Want to collaborate, discuss a project or just chat?<br>Feel free to contact me!",
            contact_btn: "Contact me"
        },
                ru: {
                    footer_text: "&copy; 2025 Mohamed | Портфолио разработчика",
                project1_title: "Современное портфолио",
                project2_title: "Приложение для управления",
                project3_title: "RESTful API",
            nav_home: "Главная",
            nav_about: "Обо мне",
            nav_projects: "Проекты",
            nav_contact: "Контакты",
            hero_desc: "Я создаю современные, производительные и элегантные веб/мобильные приложения.<br>Увлечён инновациями и решением проблем.",
            hero_learn: "Узнать больше",
            about_title: "Обо мне",
            skills_title: "Навыки",
            projects_title: "Проекты",
            contact_title: "Контакты",
            about_text: "Увлечённый веб-разработчик с большим опытом создания современных, производительных и элегантных приложений. Люблю решать сложные задачи, постоянно учиться и предлагать инновационные решения, соответствующие потребностям клиентов и рынка.",
            project1_desc: "Анимированный адаптивный сайт-портфолио, демонстрирующий мои навыки и достижения с продуманным пользовательским опытом.",
            project1_btn: "Смотреть проект",
            project2_desc: "Веб-приложение для управления задачами и проектами с интуитивным интерфейсом, уведомлениями и статистикой в реальном времени.",
            project2_btn: "Смотреть проект",
            project3_desc: "Разработка безопасного и производительного API для интеграции сторонних сервисов и управления данными.",
            project3_btn: "Смотреть проект",
            contact_text: "Хотите сотрудничать, обсудить проект или просто пообщаться?<br>Свяжитесь со мной!",
            contact_btn: "Связаться"
        }
};

function setLanguage(lang) {
    const dict = translations[lang] || translations.fr;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            if (el.tagName === 'A' || el.tagName === 'BUTTON' || el.tagName === 'SPAN' || el.tagName === 'LI' || el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3') {
                el.innerHTML = dict[key];
            } else {
                el.innerHTML = dict[key];
            }
        }
    });
}

// Initialisation de la langue
const langSelect = document.getElementById('lang-select');
if (langSelect) {
    // Persistance de la langue
    const savedLang = localStorage.getItem('lang') || 'fr';
    langSelect.value = savedLang;
    setLanguage(savedLang);
    langSelect.addEventListener('change', e => {
        const lang = e.target.value;
        setLanguage(lang);
        localStorage.setItem('lang', lang);
    });
}
// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// Animation reveal au scroll pour titres et barres
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal-title, .reveal-bar');
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if(top < windowHeight - 80) {
            el.classList.add('revealed');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);

// Mobile menu toggle
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click',
        () => {
        navLinks.classList.toggle('active');
    }
        );
    }