/* ══════════════════════════════════════════════════════════
   NATURA PHARM — script.js
   Animaciones, navegación y comportamientos interactivos
   ══════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────
   1. BARRA DE PROGRESO DE SCROLL
   ───────────────────────────────────────── */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrollTop    = window.scrollY;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const pct          = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width    = pct + '%';
  }, { passive: true });
}

/* ─────────────────────────────────────────
   2. NAVEGACIÓN POR PUNTOS LATERALES
   ───────────────────────────────────────── */
function initNavDots() {
  const dots    = document.querySelectorAll('.nav-dot');
  const sections = document.querySelectorAll('.section');

  // Click en un punto → scroll a la sección
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const target = document.getElementById(dot.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Resaltar el punto activo según la sección visible
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        dots.forEach(d => d.classList.remove('active'));
        const activeDot = document.querySelector(`.nav-dot[data-target="${id}"]`);
        if (activeDot) activeDot.classList.add('active');
      }
    });
  }, {
    threshold: 0.45   // la sección debe estar visible al 45% para marcarse activa
  });

  sections.forEach(section => observer.observe(section));
}

/* ─────────────────────────────────────────
   3. FUNCIÓN GLOBAL: scrollToSection()
   Usada en botones del HTML
   ───────────────────────────────────────── */
function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ─────────────────────────────────────────
   4. ANIMACIONES AL HACER SCROLL (REVEAL)
   ───────────────────────────────────────── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Una vez visible no necesita seguir observándose
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,       // empieza la animación cuando el 12% del elemento es visible
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ─────────────────────────────────────────
   5. PLAYER DE VIDEO LAZY
   Carga el iframe solo cuando el usuario
   hace clic para ahorrar recursos
   ───────────────────────────────────────── */
function initVideoPlayer() {
  const placeholder = document.getElementById('videoPlaceholder');
  const iframe      = document.getElementById('projectVideo');
  const playBtn     = document.getElementById('playBtn');

  if (!placeholder || !iframe) return;

  function loadVideo() {
    const realSrc = iframe.dataset.src;
    if (!realSrc) return;

    // ⚠️ INSTRUCCIÓN: Reemplaza el data-src del iframe en el HTML
    // con la URL de tu video de YouTube (formato embed) o de tu video local.
    // Ejemplo: https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1

    iframe.src = realSrc;
    iframe.classList.remove('hidden');
    placeholder.style.display = 'none';
  }

  placeholder.addEventListener('click', loadVideo);
  if (playBtn) playBtn.addEventListener('click', loadVideo);
}

/* ─────────────────────────────────────────
   6. EFECTO HOVER MAGNÉTICO EN LAS CARDS
   Las tarjetas se inclinan ligeramente
   según la posición del cursor
   ───────────────────────────────────────── */
function initCardTilt() {
  const cards = document.querySelectorAll('.team-card, .subject-block');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const centerX = rect.left + rect.width  / 2;
      const centerY = rect.top  + rect.height / 2;
      const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -3;
      const rotateY = ((e.clientX - centerX) / (rect.width  / 2)) *  3;

      card.style.transform =
        `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ─────────────────────────────────────────
   7. ANIMACIÓN DE CONTADOR (Extras)
   Muestra números animados en cualquier
   elemento con data-count="NUM"
   ───────────────────────────────────────── */
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');

  counters.forEach(el => {
    const target   = parseInt(el.dataset.count, 10);
    const duration = 1600;
    const step     = target / (duration / 16);
    let current    = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, 16);
  });
}

/* ─────────────────────────────────────────
   8. CURSOR PERSONALIZADO (sutil)
   Un punto pequeño que sigue al mouse
   ───────────────────────────────────────── */
function initCustomCursor() {
  // Solo en desktop
  if (window.innerWidth < 900) return;

  const cursor = document.createElement('div');
  cursor.style.cssText = `
    position: fixed;
    width: 8px; height: 8px;
    background: var(--green-dark, #3F6C3F);
    border-radius: 50%;
    pointer-events: none;
    z-index: 99999;
    transform: translate(-50%, -50%);
    transition: transform .15s ease, opacity .3s ease;
    opacity: 0;
  `;
  document.body.appendChild(cursor);

  let mouseX = 0, mouseY = 0;
  let curX   = 0, curY   = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.opacity = '0.7';
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });

  // Movimiento suave con requestAnimationFrame
  function moveCursor() {
    curX += (mouseX - curX) * 0.18;
    curY += (mouseY - curY) * 0.18;
    cursor.style.left = curX + 'px';
    cursor.style.top  = curY + 'px';
    requestAnimationFrame(moveCursor);
  }
  moveCursor();

  // Escalar el cursor al pasar sobre elementos interactivos
  const interactivos = document.querySelectorAll('button, a, .team-card, .subject-block, .badge');
  interactivos.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(3)';
      cursor.style.opacity   = '0.3';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.opacity   = '0.7';
    });
  });
}

/* ─────────────────────────────────────────
   9. ANIMACIÓN PARALLAX SUAVE EN EL HERO
   Los círculos de fondo se mueven
   levemente al mover el mouse
   ───────────────────────────────────────── */
function initHeroParallax() {
  const hero    = document.getElementById('hero');
  const circles = hero ? hero.querySelectorAll('.bg-circle') : [];
  const leafs   = hero ? hero.querySelectorAll('.leaf-deco') : [];

  if (!hero || circles.length === 0) return;

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const dx   = (e.clientX - rect.width  / 2) / rect.width;
    const dy   = (e.clientY - rect.height / 2) / rect.height;

    circles.forEach((c, i) => {
      const factor = i % 2 === 0 ? 18 : -14;
      c.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
    });

    leafs.forEach((l, i) => {
      const factor = i % 2 === 0 ? 10 : -10;
      l.style.transform =
        `rotate(${i % 2 === 0 ? -30 : 150}deg) translate(${dx * factor}px, ${dy * factor}px)`;
    });
  });
}

/* ─────────────────────────────────────────
   10. GESTIÓN DE TECLADO (Accesibilidad)
    Permite navegar con teclas ↑ ↓ entre
    secciones
   ───────────────────────────────────────── */
function initKeyboardNavigation() {
  const sectionIds = ['hero', 'about', 'team', 'video', 'subjects', 'closing'];
  let current = 0;
  let isScrolling = false;

  window.addEventListener('keydown', e => {
    if (isScrolling) return;

    let next = current;

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      next = Math.min(current + 1, sectionIds.length - 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      next = Math.max(current - 1, 0);
    } else {
      return;
    }

    if (next !== current) {
      current = next;
      isScrolling = true;
      scrollToSection(sectionIds[current]);
      setTimeout(() => { isScrolling = false; }, 900);
    }
  });

  // Actualizar el índice actual según la sección visible
  const sections = document.querySelectorAll('.section');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = sectionIds.indexOf(entry.target.id);
        if (idx !== -1) current = idx;
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => obs.observe(s));
}

/* ═══════════════════════════════════════════
   INICIALIZACIÓN — DOMContentLoaded
   ═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavDots();
  initScrollReveal();
  initVideoPlayer();
  initCardTilt();
  initCustomCursor();
  initHeroParallax();
  initKeyboardNavigation();

  // Disparar reveal inicial para elementos en el viewport desde el principio
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        el.classList.add('visible');
      }
    });
  }, 200);

  console.log('%c🌿 Natura Pharm · Proyecto escolar', 'color:#3F6C3F; font-weight:600; font-size:14px;');
  console.log('%cTeo · Lila · Lucas', 'color:#979852; font-style:italic;');
});
