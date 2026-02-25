/**
 * main.js — Portfolio Santiago González
 * Preloader antorcha · Lenis smooth scroll · GSAP · SplitType text reveal
 * Cursor magnético · Spotlight hover · Partículas hero · Scroll animations
 */

/* ════════════════════════════════════════════════════════════
   ── 1. PRELOADER ANTORCHA ────────────────────────────────
   ════════════════════════════════════════════════════════════ */
; (function initPreloader() {
    document.body.classList.add('loading');

    const preloader = document.getElementById('preloader');
    const countEl = document.getElementById('preCount');
    const barEl = document.getElementById('preBar');

    if (!preloader) return;

    let count = 0;
    const totalDuration = 2400; // ms
    const interval = totalDuration / 100;

    const ticker = setInterval(() => {
        count = Math.min(count + 1, 100);
        if (countEl) countEl.textContent = count;
        if (barEl) barEl.style.width = count + '%';

        if (count >= 100) {
            clearInterval(ticker);
            setTimeout(exitPreloader, 350);
        }
    }, interval);

    function exitPreloader() {
        // Animación de salida con GSAP
        const tl = gsap.timeline({
            onComplete: () => {
                preloader.style.display = 'none';
                document.body.classList.remove('loading');
                initPostLoad(); // Lanza las animaciones de entrada
            }
        });

        // Llama la llama hacia arriba y desaparece
        tl.to('.pre-torch', {
            y: -40,
            scale: 0.8,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.in'
        })
            .to('.pre-info', {
                y: 20,
                opacity: 0,
                duration: 0.4,
                ease: 'power2.in'
            }, '-=0.5')
            // El fondo se parte en dos (wipe vertical)
            .to('.pre-bg', {
                scaleY: 0,
                transformOrigin: 'bottom center',
                duration: 0.7,
                ease: 'power4.inOut'
            }, '-=0.2')
            .to(preloader, {
                opacity: 0,
                duration: 0.3,
                ease: 'power2.in'
            }, '-=0.2');
    }
})();


/* ════════════════════════════════════════════════════════════
   ── 2. POST-LOAD: todo lo que se inicia tras el preloader ──
   ════════════════════════════════════════════════════════════ */
function initPostLoad() {
    initLenis();
    initCursor();
    initHeroEntrance();
    initTextReveal();
    initScrollAnimations();
    initSpotlightEffect();
    initParticles();
    renderCards();
}


/* ════════════════════════════════════════════════════════════
   ── 3. LENIS SMOOTH SCROLL ───────────────────────────────
   ════════════════════════════════════════════════════════════ */
function initLenis() {
    if (typeof Lenis === 'undefined') return;

    const lenis = new Lenis({
        duration: 1.2,
        easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
    });

    // Conectar Lenis con GSAP ScrollTrigger
    if (typeof ScrollTrigger !== 'undefined') {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(time => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
    } else {
        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }
}


/* ════════════════════════════════════════════════════════════
   ── 4. CURSOR MAGNÉTICO ──────────────────────────────────
   ════════════════════════════════════════════════════════════ */
function initCursor() {
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursorFollower');

    if (!cursor || !follower) return;

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let fx = mx, fy = my;

    document.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
        cursor.style.left = `${mx}px`;
        cursor.style.top = `${my}px`;
    });

    (function animFollower() {
        fx += (mx - fx) * 0.1;
        fy += (my - fy) * 0.1;
        follower.style.left = `${fx}px`;
        follower.style.top = `${fy}px`;
        requestAnimationFrame(animFollower);
    })();

    // Hover magnético en links y botones
    document.querySelectorAll('a, button, .project-card, .master-card').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });
}


/* ════════════════════════════════════════════════════════════
   ── 5. HERO ENTRANCE — Animación épica de entrada ────────
   ════════════════════════════════════════════════════════════ */
function initHeroEntrance() {
    const tl = gsap.timeline({ delay: 0.1 });

    // Nav slide-down
    tl.from('#nav', {
        y: -80,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
    })

        // Portrait slide desde la derecha
        .from('.hero-portrait', {
            x: 120,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out'
        }, '-=0.6')

        // Tag
        .from('.hero-tag', {
            y: 30,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out'
        }, '-=0.9')

        // Headline carácter a carácter (SplitType)
        .call(() => {
            const h1 = document.querySelector('.hero-h1');
            if (!h1 || typeof SplitType === 'undefined') {
                gsap.from('.hero-h1', { y: 60, opacity: 0, duration: 1, ease: 'power4.out' });
                return;
            }
            const split = new SplitType(h1, { types: 'lines' });
            gsap.from(split.lines, {
                y: '110%',
                opacity: 0,
                duration: 0.9,
                stagger: 0.12,
                ease: 'power4.out'
            });
        }, [], '-=0.5')

        // Descripción
        .from('.hero-desc', {
            y: 24,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.3')

        // CTAs
        .from('.hero-cta', {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out'
        }, '-=0.5')

        // Stats
        .from('.hero-stats', {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out'
        }, '-=0.4')

        // Scroll hint
        .from('.scroll-hint', {
            opacity: 0,
            duration: 0.8
        }, '-=0.2');
}


/* ════════════════════════════════════════════════════════════
   ── 6. TEXT REVEAL con SplitType en cada sección ─────────
   ════════════════════════════════════════════════════════════ */
function initTextReveal() {
    if (typeof SplitType === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Headings grandes (h2)
    document.querySelectorAll('.story-h2, .masters-h2, .about-h2, .cta-h2').forEach(el => {
        const split = new SplitType(el, { types: 'lines' });

        // Wrap each line for overflow hidden
        split.lines.forEach(line => {
            const wrapper = document.createElement('div');
            wrapper.style.overflow = 'hidden';
            line.parentNode.insertBefore(wrapper, line);
            wrapper.appendChild(line);
        });

        gsap.from(split.lines, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: '105%',
            opacity: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power4.out'
        });
    });

    // Párrafos / descripciones
    document.querySelectorAll('.story-p, .about-desc, .cta-sub').forEach((el, i) => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.05,
            ease: 'power3.out'
        });
    });
}


/* ════════════════════════════════════════════════════════════
   ── 7. SCROLL ANIMATIONS (intersection observer) ─────────
   ════════════════════════════════════════════════════════════ */
function initScrollAnimations() {
    const style = document.createElement('style');
    style.textContent = `.in-view { opacity: 1 !important; transform: none !important; }`;
    document.head.appendChild(style);

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll(
        '.v-card, .stat-pill, .visual-card, .master-card, .quote-box, .about-text-block'
    ).forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(36px)';
        el.style.transition = `opacity 0.75s cubic-bezier(0.16,1,0.3,1) ${i * 0.04}s,
                          transform 0.75s cubic-bezier(0.16,1,0.3,1) ${i * 0.04}s`;
        io.observe(el);
    });

    // Story photo y about photo con slide lateral
    const slideEls = [
        { sel: '.story-photo-wrap', dir: 'right' },
        { sel: '.about-photo-frame', dir: 'left' },
        { sel: '.hero-portrait', dir: 'right' },
    ];
    slideEls.forEach(({ sel, dir }) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.style.opacity = '0';
        el.style.transform = `translateX(${dir === 'right' ? 60 : -60}px)`;
        el.style.transition = 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)';
        io.observe(el);
    });
}


/* ════════════════════════════════════════════════════════════
   ── 8. SPOTLIGHT — efecto guiding light en el hero ───────
   ═════  (inspirado en codegrid-guiding-light) ════════════ */
function initSpotlightEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    // Crear y añadir el spotlight mask sobre el hero
    const spotMask = document.createElement('div');
    spotMask.className = 'hero-spotlight-mask';
    spotMask.setAttribute('aria-hidden', 'true');
    hero.appendChild(spotMask);

    const spStyle = document.createElement('style');
    spStyle.textContent = `
    .hero-spotlight-mask {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 3;
      background: var(--black);
      -webkit-mask: radial-gradient(
        circle 280px at var(--sp-x, 60%) var(--sp-y, 50%),
        transparent 0%,
        transparent 35%,
        var(--black) 75%
      );
      mask: radial-gradient(
        circle 280px at var(--sp-x, 60%) var(--sp-y, 50%),
        transparent 0%,
        transparent 35%,
        var(--black) 75%
      );
      opacity: 0;
      transition: opacity 0.5s ease;
    }
    .hero-spotlight-mask.active { opacity: 0.65; }
  `;
    document.head.appendChild(spStyle);

    let isActive = false;
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;

    hero.addEventListener('mouseenter', () => {
        isActive = true;
        spotMask.classList.add('active');
    });

    hero.addEventListener('mouseleave', () => {
        isActive = false;
        spotMask.classList.remove('active');
    });

    hero.addEventListener('mousemove', e => {
        const rect = hero.getBoundingClientRect();
        targetX = e.clientX - rect.left;
        targetY = e.clientY - rect.top;
    });

    (function animSpotlight() {
        if (isActive) {
            currentX += (targetX - currentX) * 0.08;
            currentY += (targetY - currentY) * 0.08;
            hero.style.setProperty('--sp-x', `${currentX}px`);
            hero.style.setProperty('--sp-y', `${currentY}px`);
        }
        requestAnimationFrame(animSpotlight);
    })();
}


/* ════════════════════════════════════════════════════════════
   ── 9. PARTÍCULAS FLOTANTES en el hero ───────────────────
   ════════════════════════════════════════════════════════════ */
function initParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'hero-particles';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = `
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
    opacity: 0.6;
  `;
    hero.insertBefore(canvas, hero.firstChild);

    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function createParticle() {
        return {
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 1.5 + 0.4,
            vx: (Math.random() - 0.5) * 0.3,
            vy: -(Math.random() * 0.4 + 0.1),
            alpha: Math.random() * 0.6 + 0.2,
            life: 1,
            decay: Math.random() * 0.003 + 0.001,
        };
    }

    function resize() {
        W = canvas.width = hero.offsetWidth;
        H = canvas.height = hero.offsetHeight;

        // Reset particles on significant resize to avoid gaps
        if (particles.length > 0) {
            particles = [];
            for (let i = 0; i < 60; i++) particles.push(createParticle());
        }
    }

    resize();
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 250);
    });

    for (let i = 0; i < 60; i++) particles.push(createParticle());

    function drawParticles() {
        ctx.clearRect(0, 0, W, H);

        particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;
            p.life -= p.decay;

            if (p.life <= 0 || p.y < 0) {
                particles[i] = createParticle();
                particles[i].y = H + 5;
                return;
            }

            ctx.save();
            ctx.globalAlpha = p.alpha * p.life;
            ctx.fillStyle = '#e8ff3d';
            ctx.shadowColor = '#e8ff3d';
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });

        requestAnimationFrame(drawParticles);
    }

    drawParticles();
}


/* ════════════════════════════════════════════════════════════
   ── 11. SCROLL PROGRESS BAR + NAV SCROLL INDICATOR ───────
   ════════════════════════════════════════════════════════════ */
; (function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;

    function updateBar() {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
        const pct = scrollTop / (scrollHeight - clientHeight) * 100;
        bar.style.width = pct + '%';
    }

    window.addEventListener('scroll', updateBar, { passive: true });
    updateBar();
})();

/* ════════════════════════════════════════════════════════════
   ── 10. RENDER PROJECT CARDS ─────────────────────────────
   ════════════════════════════════════════════════════════════ */
function renderCards() {
    const grid = document.getElementById('projectsGrid');
    if (!grid || typeof projects === 'undefined' || !Array.isArray(projects)) return;

    // Limpiamos el grid por si acaso se llama el script dos veces
    grid.innerHTML = '';


    // Stagger reveal via IntersectionObserver
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.06 });

    projects.forEach((p, idx) => {
        const hasUrl = Boolean(p.url?.trim());
        const hasPreview = Boolean(p.previewUrl?.trim());
        const num = String(p.id).padStart(2, '0');
        const card = document.createElement('article');

        if (hasUrl) {
            card.className = 'project-card';
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-label', `Abrir proyecto: ${p.title}`);

            // thum.io: gratuito, sin límite, parámetro "wait" en segundos
            // capturePreloader:true → wait/0 (captura inmediata, muestra el preloader)
            // resto                 → wait/8 (espera 8s a que termine el preloader)
            const waitSecs = p.capturePreloader ? 0 : 8;
            const thumbUrl = hasPreview
                ? `https://image.thum.io/get/width/900/crop/600/noanimate/wait/${waitSecs}/${p.previewUrl}`
                : '';


            card.innerHTML = `
                <div class="card-thumb">
                  ${thumbUrl
                    ? `<img src="${thumbUrl}" alt="Vista previa de ${p.title}" loading="lazy" onerror="this.parentElement.classList.add('thumb-error')">`
                    : `<div class="thumb-placeholder"></div>`
                }
                </div>
                <div class="card-overlay">
                  <div class="card-meta-top">
                    <span class="card-num">#${num}</span>
                    <span class="card-tag">${p.tag}</span>
                  </div>
                  <div class="card-meta-bottom">
                    <span class="card-title">${p.title}</span>
                    ${p.tagline ? `<span class="card-tagline">${p.tagline}</span>` : ''}
                    <a class="card-cta" href="${p.url}" target="_blank" rel="noopener noreferrer"
                       onclick="event.stopPropagation()">
                      Ver sitio
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
                              stroke="currentColor" stroke-width="1.4"
                              stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </a>
                  </div>
                </div>
            `;

            card.addEventListener('click', () => window.open(p.url, '_blank', 'noopener,noreferrer'));
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter') window.open(p.url, '_blank', 'noopener,noreferrer');
            });

        } else {
            card.className = 'project-card empty-slot';
            card.innerHTML = `
                <div class="empty-inner">
                  <span class="empty-n">${num}</span>
                  <span class="empty-label">Próximamente</span>
                </div>
            `;
        }

        card.style.opacity = '0';
        card.style.transform = 'translateY(28px)';
        card.style.transition = `opacity 0.65s cubic-bezier(0.16,1,0.3,1) ${idx * 0.04}s,
                                  transform 0.65s cubic-bezier(0.16,1,0.3,1) ${idx * 0.04}s`;
        io.observe(card);
        grid.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', renderCards);
