document.addEventListener('DOMContentLoaded', () => {

    // ─── 1. Navbar: Add .scrolled class on scroll ───────────────────────────
    const navbar = document.getElementById('navbar');
    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load

    // ─── 2. Mobile Menu Toggle ───────────────────────────────────────────────
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks  = document.getElementById('nav-links');

    mobileBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        mobileBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileBtn.setAttribute('aria-expanded', false);
        });
    });

    // ─── 3. EKG Animation ───────────────────────────────────────────────────
    const ekgPath = document.querySelector('.ekg-path');

    const generateHeartbeatPath = () => {
        const width = 1000;
        const cy    = 100;
        let d = `M 0,${cy} `;
        let x = 0;

        while (x < width) {
            d += `L ${x + 50},${cy} `;
            x += 50;
            if (x < width - 120) {
                // P wave
                d += `L ${x + 10},${cy - 12} L ${x + 20},${cy} `;
                x += 20;
                // PR segment
                d += `L ${x + 10},${cy} `;
                x += 10;
                // QRS complex
                d += `L ${x + 5},${cy + 18} `;
                d += `L ${x + 15},${cy - 75} `;
                d += `L ${x + 25},${cy + 25} `;
                d += `L ${x + 35},${cy} `;
                x += 35;
                // ST segment
                d += `L ${x + 15},${cy} `;
                x += 15;
                // T wave
                d += `L ${x + 15},${cy - 18} L ${x + 30},${cy} `;
                x += 30;
            }
        }
        return d;
    };

    setTimeout(() => {
        ekgPath.setAttribute('d', generateHeartbeatPath());
        ekgPath.classList.add('alive');
    }, 600);

    // ─── 4. Stats Counter Animation ─────────────────────────────────────────
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');

    const animateCounter = (el) => {
        const target   = parseInt(el.dataset.target, 10);
        const duration = 1800;
        const start    = performance.now();

        const step = (time) => {
            const elapsed  = Math.min(time - start, duration);
            const progress = elapsed / duration;
            // Ease-out cubic
            const eased    = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target).toLocaleString();
            if (elapsed < duration) requestAnimationFrame(step);
            else el.textContent = target.toLocaleString();
        };

        requestAnimationFrame(step);
    };

    // Trigger counters when stats bar enters viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(animateCounter);
                observer.disconnect();
            }
        });
    }, { threshold: 0.4 });

    const statsBar = document.querySelector('.stats-bar');
    if (statsBar) observer.observe(statsBar);

    // ─── 5. Before / After Slider ────────────────────────────────────────────
    const slider    = document.getElementById('ba-slider');
    const beforeImg = document.querySelector('.image-before');
    const handle    = document.querySelector('.slider-handle');
    const beforeImgEl = document.getElementById('slider-before-img');

    if (slider) {
        // Overlay invisible range input for accessible drag
        const rangeInput = document.createElement('input');
        Object.assign(rangeInput, { type: 'range', min: '0', max: '100', value: '50' });
        Object.assign(rangeInput.style, {
            position: 'absolute', top: '0', left: '0',
            width: '100%', height: '100%',
            opacity: '0', cursor: 'col-resize', zIndex: '10'
        });
        slider.appendChild(rangeInput);

        const updateSlider = (pct) => {
            beforeImg.style.width  = `${pct}%`;
            handle.style.left      = `${pct}%`;
        };

        rangeInput.addEventListener('input', e => updateSlider(e.target.value));

        // Keep the inner image at the slider's full width to prevent squishing
        new ResizeObserver(([entry]) => {
            if (beforeImgEl) {
                beforeImgEl.style.width = `${entry.contentRect.width}px`;
            }
        }).observe(slider);
    }

    // ─── 6. Contact Form ─────────────────────────────────────────────────────
    const form        = document.getElementById('contact-form');
    const formMsg     = document.getElementById('form-message');
    const submitBtn   = document.getElementById('contact-submit-btn');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            submitBtn.textContent = 'Sending…';
            submitBtn.disabled    = true;

            // Simulate network delay
            setTimeout(() => {
                formMsg.classList.remove('hidden');
                form.reset();
                submitBtn.textContent = 'Send Request';
                submitBtn.disabled    = false;

                setTimeout(() => formMsg.classList.add('hidden'), 6000);
            }, 800);
        });
    }

    // ─── 7. Subtle card entrance animation on scroll ─────────────────────────
    const fadeEls = document.querySelectorAll('.service-card, .testimonial-card, .reel-card, .stat');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity   = '1';
                entry.target.style.transform = 'translateY(0)';
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    fadeEls.forEach(el => {
        el.style.opacity   = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
        fadeObserver.observe(el);
    });

});
