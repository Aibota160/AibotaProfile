// Скрипт для интерактивных элементов

document.addEventListener('DOMContentLoaded', function() {
    // Бургер-меню
    const burgerMenu = document.getElementById('burgerMenu');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    if (burgerMenu && navMenu) {
        burgerMenu.addEventListener('click', () => {
            burgerMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Закрытие меню при клике на ссылку
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerMenu.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Закрытие меню при клике вне его
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && 
                !navMenu.contains(e.target) && 
                !burgerMenu.contains(e.target)) {
                burgerMenu.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Плавная прокрутка при клике на ссылки навигации
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Обработка формы контактов
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Базовая валидация
            if (!name || !email || !message) {
                alert('Пожалуйста, заполните все поля');
                return;
            }
            
            // Здесь можно добавить отправку данных на сервер
            console.log('Данные формы:', { name, email, message });
            
            // Показываем сообщение об успехе
            alert('Спасибо! Ваше сообщение отправлено.');
            
            // Очищаем форму
            contactForm.reset();
        });
    }

    // Анимация прогресс-баров навыков
    const animateProgressBars = () => {
        const progressBars = document.querySelectorAll('.progress-fill');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target;
                    const progress = progressBar.getAttribute('data-progress');
                    progressBar.style.width = progress + '%';
                    observer.unobserve(progressBar);
                }
            });
        }, {
            threshold: 0.5
        });

        progressBars.forEach(bar => {
            observer.observe(bar);
        });
    };

    animateProgressBars();

    // Слайдер отзывов
    const testimonialsSlider = () => {
        const cards = document.querySelectorAll('.testimonial-card');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        let currentSlide = 0;

        const showSlide = (index) => {
            // Убираем активный класс со всех карточек и точек
            cards.forEach(card => card.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            // Добавляем активный класс к текущей карточке и точке
            if (cards[index]) {
                cards[index].classList.add('active');
            }
            if (dots[index]) {
                dots[index].classList.add('active');
            }
        };

        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % cards.length;
            showSlide(currentSlide);
        };

        const prevSlide = () => {
            currentSlide = (currentSlide - 1 + cards.length) % cards.length;
            showSlide(currentSlide);
        };

        const goToSlide = (index) => {
            currentSlide = index;
            showSlide(currentSlide);
        };

        // Обработчики для кнопок
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }

        // Обработчики для точек
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => goToSlide(index));
        });

        // Автоматическое переключение (опционально)
        let autoSlideInterval;
        const startAutoSlide = () => {
            autoSlideInterval = setInterval(nextSlide, 5000); // Переключение каждые 5 секунд
        };

        const stopAutoSlide = () => {
            clearInterval(autoSlideInterval);
        };

        // Запускаем автопереключение
        startAutoSlide();

        // Останавливаем автопереключение при наведении на слайдер
        const sliderContainer = document.querySelector('.testimonials-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', stopAutoSlide);
            sliderContainer.addEventListener('mouseleave', startAutoSlide);
        }

        // Останавливаем автопереключение при взаимодействии с элементами управления
        if (prevBtn) {
            prevBtn.addEventListener('mouseenter', stopAutoSlide);
            prevBtn.addEventListener('mouseleave', startAutoSlide);
        }
        if (nextBtn) {
            nextBtn.addEventListener('mouseenter', stopAutoSlide);
            nextBtn.addEventListener('mouseleave', startAutoSlide);
        }
        dots.forEach(dot => {
            dot.addEventListener('mouseenter', stopAutoSlide);
            dot.addEventListener('mouseleave', startAutoSlide);
        });
    };

    testimonialsSlider();

    // Подсветка активной секции в меню при скролле
    const highlightActiveSection = () => {
        const sections = document.querySelectorAll('.section');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        const headerHeight = document.querySelector('header').offsetHeight;
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', highlightActiveSection);
    highlightActiveSection(); // Вызываем при загрузке страницы

    // Переключатель темы
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('.theme-icon');
        
        // Проверяем сохранённую тему в localStorage
        const savedTheme = localStorage.getItem('theme') || 'light';
        if (savedTheme === 'dark') {
            body.classList.add('dark-theme');
            if (themeIcon) {
                themeIcon.textContent = '☀️';
            }
        }
        
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-theme');
            
            if (body.classList.contains('dark-theme')) {
                if (themeIcon) {
                    themeIcon.textContent = '☀️';
                }
                localStorage.setItem('theme', 'dark');
            } else {
                if (themeIcon) {
                    themeIcon.textContent = '🌙';
                }
                localStorage.setItem('theme', 'light');
            }
        });
    }
});

