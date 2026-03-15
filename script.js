document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing after reveal if you want it to happen only once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-up, .blur-up');
    animatedElements.forEach(el => observer.observe(el));

    // 2. Sticky Navbar behavior
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Cinematic Frame-by-Frame simulation Using Pre-rendered Images
    const canvas = document.getElementById('hero-lightpass');

    // Safety check just in case the element isn't found
    if (canvas) {
        const context = canvas.getContext('2d');
        const frameCount = 240;
        const currentFrame = index => (
            `hero/ezgif-frame-${index.toString().padStart(3, '0')}.png`
        );

        const images = [];
        const preloadImages = () => {
            for (let i = 1; i <= frameCount; i++) {
                images[i] = new Image();
                images[i].src = currentFrame(i);
            }
        };

        // Cache the images in memory
        preloadImages();

        // Wait for first image to load and draw it
        images[1].onload = function () {
            canvas.width = images[1].width;
            canvas.height = images[1].height;
            context.drawImage(images[1], 0, 0);
        }

        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollContainer = document.querySelector('.hero-scroll-container');

                    if (scrollContainer) {
                        const containerRect = scrollContainer.getBoundingClientRect();
                        const containerTop = containerRect.top;

                        // We start animating from containerTop = 0 down to -maxScroll
                        const maxScroll = scrollContainer.offsetHeight - window.innerHeight;
                        const scrolled = -containerTop;
                        const scrollFraction = Math.max(0, Math.min(1, scrolled / maxScroll));

                        const frameIndex = Math.min(
                            frameCount,
                            Math.max(1, Math.ceil(scrollFraction * frameCount))
                        );

                        if (images[frameIndex] && images[frameIndex].complete) {
                            context.clearRect(0, 0, canvas.width, canvas.height);
                            context.drawImage(images[frameIndex], 0, 0);
                        }
                    }

                    ticking = false;
                });
                ticking = true;
            }
        });

        // Initial trigger
        window.dispatchEvent(new Event('scroll'));
    }

    // 4. Dark/Light Mode Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        // Check local storage for theme preference
        const currentTheme = localStorage.getItem('theme') || 'dark';

        if (currentTheme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
        }

        themeToggleBtn.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            if (theme === 'light') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
            }
        });
    }
});
