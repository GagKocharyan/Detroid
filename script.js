// Функции навигации
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollEffects();
});

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
    // Закрыть мобильное меню если оно открыто
    const navTop = document.querySelector('.nav-top');
    if (navTop) {
        navTop.classList.remove('active');
    }
}

function initNavigation() {
    // Мобильное меню
    const hamburger = document.getElementById('hamburger');
    const navTop = document.querySelector('.nav-top');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navTop.classList.toggle('active');
        });
    }

    // Закрытие меню при клике вне его
    document.addEventListener('click', (e) => {
        if (navTop && !navTop.contains(e.target) && !hamburger.contains(e.target)) {
            navTop.classList.remove('active');
        }
    });
}

function initScrollEffects() {
    // Эффект параллакса для баннера
    const banner = document.querySelector('.banner-image');
    
    if (banner) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            banner.style.transform = `translateY(${scrollY * 0.5}px)`;
        });
    }

    // Анимация изображений при появлении
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transform = 'translateY(20px)';
        img.style.transition = 'all 0.5s ease';
        imageObserver.observe(img);
    });
}