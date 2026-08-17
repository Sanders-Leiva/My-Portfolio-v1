// Esperar a que el DOM cargue completamente
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Manejo del menú móvil
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('open');
            // Animar el icono de hamburguesa
            mobileMenuBtn.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }

    // 2. Resaltar enlace activo en navegación de escritorio
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.desktop-nav .nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 3. Animaciones MUY simples con GSAP (Fade-in limpios)
    // Registrar el plugin ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Animación de entrada para el Hero (Inicio)
    gsap.fromTo('.animate-fade-in', 
        { autoAlpha: 0, y: 20 }, 
        { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out' }
    );

    gsap.fromTo('.animate-fade-in-delayed', 
        { autoAlpha: 0, y: 20 }, 
        { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out', delay: 0.3 }
    );

    // Animaciones al hacer scroll (ScrollTrigger)
    // Seleccionar todos los elementos con la clase animate-on-scroll
    const scrollElements = document.querySelectorAll('.animate-on-scroll');

    scrollElements.forEach((el) => {
        gsap.fromTo(el, 
            { autoAlpha: 0, y: 30 },
            { 
                autoAlpha: 1, 
                y: 0, 
                duration: 0.8, 
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%", // Inicia cuando la parte superior del elemento alcanza el 85% del viewport
                    toggleActions: "play none none none" // Solo se reproduce una vez
                }
            }
        );
    });
});
