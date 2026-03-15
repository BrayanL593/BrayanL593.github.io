// Estructura base para el clon de Facebook

document.addEventListener('DOMContentLoaded', () => {
    // Búsqueda en el header
    const searchInput = document.querySelector('.fb-header__search input');
    const searchIcon = document.querySelector('.fb-header__search-icon');
    // Cuando el input está visible, focus en él; si está oculto (mobile), usar prompt
    if (searchIcon) {
        searchIcon.style.cursor = 'pointer';
        searchIcon.addEventListener('click', () => {
            if (searchInput && getComputedStyle(searchInput).display !== 'none') {
                searchInput.focus();
            } else {
                const q = prompt('Buscar en Facebook');
                if (q) {
                    alert('Buscando: ' + q);
                }
            }
        });
    }
    // Enter en input
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const q = searchInput.value.trim();
                if (q) alert('Buscando: ' + q);
            }
        });
    }

    // Navegación principal
    document.querySelectorAll('.fb-header__nav button').forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Navegación próximamente');
        });
    });

    // Iconos de mensajes, notificaciones, ajustes
    document.querySelectorAll('.fb-header__icons button').forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Funcionalidad próximamente');
        });
    });

    // Menú lateral izquierdo
    document.querySelectorAll('.fb-sidebar__menu button').forEach(btn => {
        // Si es el botón SEE MORE, no mostrar alert
        if (btn.classList.contains('fb-sidebar__see-more')) return;
        btn.addEventListener('click', () => {
            alert('Apartado próximamente');
        });
    });

    // Modo nocturno toggle header y flotante
    const toggleDarkHeader = document.getElementById('toggleDarkHeader');
    const moonIconHeader = document.getElementById('moonIconHeader');
    const sunIconHeader = document.getElementById('sunIconHeader');
    const toggleDark = document.getElementById('toggleDark');
    const moonIcon = document.getElementById('moonIcon');
    const sunIcon = document.getElementById('sunIcon');

    function setDarkMode(on) {
        document.body.classList.toggle('dark-mode', on);
        // Sincronizar ambos iconos
        if (moonIcon && sunIcon) {
            if (on) {
                moonIcon.style.display = 'none';
                sunIcon.style.display = '';
            } else {
                moonIcon.style.display = '';
                sunIcon.style.display = 'none';
            }
        }
        if (moonIconHeader && sunIconHeader) {
            if (on) {
                moonIconHeader.style.display = 'none';
                sunIconHeader.style.display = '';
            } else {
                moonIconHeader.style.display = '';
                sunIconHeader.style.display = 'none';
            }
        }
        localStorage.setItem('fb-dark', on ? '1' : '0');
    }

    if (toggleDarkHeader) {
        toggleDarkHeader.addEventListener('click', () => {
            setDarkMode(!document.body.classList.contains('dark-mode'));
        });
    }
    if (toggleDark) {
        toggleDark.addEventListener('click', () => {
            setDarkMode(!document.body.classList.contains('dark-mode'));
        });
    }

    // Mantener preferencia
    if (localStorage.getItem('fb-dark') === '1') {
        setDarkMode(true);
    }

    // Story modal behavior with prev/next navigation
    const storyModal = document.getElementById('fbStoryModal');
    const storyModalMedia = document.getElementById('storyModalMedia');
    const storyModalAvatar = document.getElementById('storyModalAvatar');
    const storyModalUser = document.getElementById('storyModalUser');
    const storyModalClose = document.getElementById('storyModalClose');
    const storyModalPrev = document.getElementById('storyModalPrev');
    const storyModalNext = document.getElementById('storyModalNext');

    const storyEls = Array.from(document.querySelectorAll('.fb-story')).filter(s => s.dataset && s.dataset.bg);
    let currentStoryIndex = -1;

    function openStoryByIndex(i) {
        if (i == null) return;
        if (i < 0) i = 0;
        if (i >= storyEls.length) i = storyEls.length - 1;
        const el = storyEls[i];
        if (!el) return;
        const bg = el.dataset.bg || '';
        const avatar = el.dataset.avatar || '';
        const user = el.dataset.user || '';
        if (storyModalMedia) storyModalMedia.style.backgroundImage = bg ? `url('${bg}')` : '';
        if (storyModalAvatar) storyModalAvatar.src = avatar || '';
        if (storyModalUser) storyModalUser.textContent = user || '';
        if (storyModal) {
            storyModal.classList.add('open');
            storyModal.setAttribute('aria-hidden', 'false');
        }
        currentStoryIndex = i;
        updateNavButtons();
    }

    function openStory(el) { openStoryByIndex(storyEls.indexOf(el)); }

    function closeStory() {
        if (storyModal) {
            storyModal.classList.remove('open');
            storyModal.setAttribute('aria-hidden', 'true');
        }
        currentStoryIndex = -1;
        updateNavButtons();
    }

    function updateNavButtons() {
        if (!storyModalPrev || !storyModalNext) return;
        storyModalPrev.disabled = currentStoryIndex <= 0;
        storyModalNext.disabled = currentStoryIndex === -1 || currentStoryIndex >= storyEls.length - 1;
    }

    // attach click handlers to story thumbnails and set preview backgrounds
    storyEls.forEach((st, idx) => {
        if (st) {
            st.addEventListener('click', () => openStoryByIndex(idx));
            st.addEventListener('keypress', (e) => { if (e.key === 'Enter') openStoryByIndex(idx); });
            const bg = st.dataset.bg;
            if (bg) st.style.backgroundImage = `url('${bg}')`;
        }
    });

    if (storyModalClose) storyModalClose.addEventListener('click', closeStory);
    if (storyModalPrev) storyModalPrev.addEventListener('click', () => openStoryByIndex(currentStoryIndex - 1));
    if (storyModalNext) storyModalNext.addEventListener('click', () => openStoryByIndex(currentStoryIndex + 1));
    const modalOverlay = document.querySelector('.fb-story-modal__overlay');
    if (modalOverlay) modalOverlay.addEventListener('click', closeStory);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') return closeStory();
        if (e.key === 'ArrowLeft') return openStoryByIndex(currentStoryIndex - 1);
        if (e.key === 'ArrowRight') return openStoryByIndex(currentStoryIndex + 1);
    });
});
