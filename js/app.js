/**
 * TaskFlow Landing Page
 * Core JavaScript — Navigation, Dark Mode, Form Validation,
 * and Pill Drop Interaction Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    initializeMobileMenu();
    initializeDarkMode();
    initializeFormValidation();
    initializePillDrop();
});

/* ============================================================
   1. MOBILE NAVIGATION
   ============================================================ */

/**
 * Mobile Navigation Menu Handler
 * Toggles the dropdown, manages aria-expanded, and closes on Escape.
 */
const initializeMobileMenu = () => {
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const primaryNav = document.getElementById('primary-nav');
    const navLinks  = document.querySelectorAll('.main-nav__link');

    if (!navToggle || !primaryNav) return;

    const toggleMenu = (shouldOpen) => {
        const isVisible = primaryNav.getAttribute('data-visible') === 'true';
        const open = shouldOpen !== undefined ? shouldOpen : !isVisible;
        primaryNav.setAttribute('data-visible', open);
        navToggle.setAttribute('aria-expanded', open);
    };

    navToggle.addEventListener('click', () => toggleMenu());

    navLinks.forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && primaryNav.getAttribute('data-visible') === 'true') {
            toggleMenu(false);
            navToggle.focus();
        }
    });
};

/* ============================================================
   2. DARK MODE
   ============================================================ */

/**
 * Dark Mode Theme Controller
 * Defaults strictly to light theme on first load.
 * Persists preference in localStorage.
 */
const initializeDarkMode = () => {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    // Default strictly to light theme on first load
    const savedTheme  = localStorage.getItem('theme');
    const currentTheme = savedTheme || 'light';

    const applyTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        const newLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
        themeToggle.setAttribute('aria-label', newLabel);
    };

    applyTheme(currentTheme);

    themeToggle.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(theme);
    });
};

/* ============================================================
   3. FORM VALIDATION
   ============================================================ */

/**
 * Contact Form Validation
 * Lightweight client-side validation with accessible error messages.
 */
const initializeFormValidation = () => {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', (event) => {
        let hasErrors = false;
        const requiredInputs = form.querySelectorAll('[required]');

        requiredInputs.forEach(input => {
            const errorElement = document.getElementById(`${input.name}-error`);
            if (errorElement) {
                if (!input.value.trim()) {
                    errorElement.textContent = `${input.previousElementSibling.textContent.replace('*', '').trim()} is required.`;
                    input.setAttribute('aria-invalid', 'true');
                    hasErrors = true;
                } else {
                    errorElement.textContent = '';
                    input.removeAttribute('aria-invalid');
                }
            }
        });

        if (hasErrors) event.preventDefault();
    });
};

/* ============================================================
   4. PILL DROP ANIMATION ENGINE
   ============================================================ */

/**
 * Pill Drop Interaction
 *
 * Spawns 8–20 animated medicinal pills from the click/touch point.
 * Pills fall with gravity, spin, and horizontal drift, then fade out
 * and are removed from the DOM. A burst ring fires at the click origin.
 *
 * Respects prefers-reduced-motion — if set, the feature is disabled.
 */
const initializePillDrop = () => {
    // ---- Accessibility guard ----
    const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!motionOK) return;

    // ---- Overlay container ----
    const overlay = document.getElementById('pill-overlay');
    if (!overlay) return;

    // ---- Pill type library ----
    // Each entry describes how to build a pill element.
    const PILL_TYPES = [
        // Capsule variants
        { build: () => makeCapsule('red')   },
        { build: () => makeCapsule('blue')  },
        { build: () => makeCapsule('green') },
        // Round tablets
        { build: () => makeRound('white')  },
        { build: () => makeRound('yellow') },
        { build: () => makeRound('pink')   },
        // Oval tablets
        { build: () => makeOval('orange') },
        { build: () => makeOval('teal')   },
        { build: () => makeOval('purple') },
    ];

    // ---- Element builders ----

    function makeCapsule(color) {
        const el = document.createElement('div');
        el.className = `pill pill--capsule pill--${color}`;
        const h1 = document.createElement('div');
        const h2 = document.createElement('div');
        h1.className = 'pill-half';
        h2.className = 'pill-half';
        el.appendChild(h1);
        el.appendChild(h2);
        return el;
    }

    function makeRound(color) {
        const el = document.createElement('div');
        el.className = `pill pill--round pill--${color}`;
        return el;
    }

    function makeOval(color) {
        const el = document.createElement('div');
        el.className = `pill pill--oval pill--${color}`;
        return el;
    }

    // ---- Utility: random in range ----
    const rand = (min, max) => Math.random() * (max - min) + min;
    const randInt = (min, max) => Math.floor(rand(min, max + 1));
    const pick = (arr) => arr[randInt(0, arr.length - 1)];

    // ---- Burst ring effect ----
    function spawnBurst(x, y) {
        const burst = document.createElement('div');
        burst.className = 'pill-burst';
        burst.style.left = `${x}px`;
        burst.style.top  = `${y}px`;
        document.body.appendChild(burst);
        burst.addEventListener('animationend', () => burst.remove(), { once: true });
    }

    // ---- Spawn a single pill ----
    function spawnPill(originX, originY) {
        const type  = pick(PILL_TYPES);
        const pill  = type.build();

        // Randomise physical properties
        const size      = rand(0.7, 1.5);                       // scale factor
        const duration  = rand(800, 1800);                      // ms to fall
        const delay     = rand(0, 200);                         // stagger start
        const fallDist  = rand(window.innerHeight * 0.55, window.innerHeight * 1.05);
        const drift     = rand(-120, 120);                      // horizontal px
        const spin      = rand(-540, 540);                      // total rotation deg
        const offsetX   = rand(-60, 60);                        // spawn scatter X
        const offsetY   = rand(-30, 30);                        // spawn scatter Y

        // Position at click origin + scatter
        pill.style.left   = `${originX + offsetX}px`;
        pill.style.top    = `${originY + offsetY}px`;
        pill.style.transform = `scale(${size})`;

        // Pass CSS custom properties for the @keyframes
        pill.style.setProperty('--fall-dist', `${fallDist}px`);
        pill.style.setProperty('--drift',     `${drift}px`);
        pill.style.setProperty('--spin',      `${spin}deg`);

        // Apply animation
        pill.style.animation = `pillFall ${duration}ms ease-in ${delay}ms forwards`;

        overlay.appendChild(pill);

        // Clean up after animation completes
        setTimeout(() => {
            if (pill.parentNode) pill.parentNode.removeChild(pill);
        }, duration + delay + 100);
    }

    // ---- Main drop function ----
    function dropPills(x, y) {
        spawnBurst(x, y);

        const count = randInt(8, 20);
        for (let i = 0; i < count; i++) {
            spawnPill(x, y);
        }
    }

    // ---- Event delegation on pill-trigger elements ----
    document.addEventListener('click', (event) => {
        const trigger = event.target.closest('.pill-trigger');
        if (!trigger) return;

        // Use click coordinates if available, otherwise element centre
        const rect  = trigger.getBoundingClientRect();
        const clickX = event.clientX || (rect.left + rect.width  / 2);
        const clickY = event.clientY || (rect.top  + rect.height / 2);

        dropPills(clickX, clickY);
        // Note: we do NOT call event.preventDefault() so normal link/button behaviour is preserved
    });
};
