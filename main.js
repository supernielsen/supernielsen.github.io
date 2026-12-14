(function() {
    const els = {
        themeBtn: document.getElementById('theme-toggle'),
        navCards: document.querySelectorAll('.nav-card'),
        sections: document.querySelectorAll('.content-section'),
        sliders: document.querySelectorAll('.comp-slider')
    };

    function init() {
        setupTheme();
        setupNavigation();
        setupSliders();
    }

    function setupTheme() {
        const isDark = localStorage.getItem('theme') === 'dark';
        if (isDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
            updateThemeButton(true);
        }

        els.themeBtn.addEventListener('click', () => {
            const currentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (currentlyDark) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                updateThemeButton(false);
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                updateThemeButton(true);
            }
        });
    }

    function updateThemeButton(isDark) {
        els.themeBtn.setAttribute('aria-pressed', isDark ? "true" : "false");
        els.themeBtn.setAttribute('aria-label', isDark ? "Skift til lyst tema" : "Skift til mørkt tema");
    }

    function setupNavigation() {
        els.navCards.forEach(card => {
            card.addEventListener('click', () => {
                const targetId = card.getAttribute('data-target');
                els.sections.forEach(s => s.classList.toggle('active', s.id === targetId));
                els.navCards.forEach(c => {
                    const isActive = c === card;
                    c.classList.toggle('active', isActive);
                    c.setAttribute('aria-selected', isActive);
                });
            });
        });
    }

    function setupSliders() {
        els.sliders.forEach(slider => {
            const container = slider.closest('.comp-container');
            slider.addEventListener('input', (e) => {
                container.style.setProperty('--pos', `${e.target.value}%`);
            });
        });
    }

    document.addEventListener('DOMContentLoaded', init);
})();
