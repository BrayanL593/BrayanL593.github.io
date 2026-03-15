document.addEventListener('DOMContentLoaded', () => {
  fetch('data.json')
    .then(r => r.json())
    .then(d => {
      // Header: nueva cabecera con título, subtítulo (número) y notificación
      const headerEl = document.getElementById('app-header');
      const notifCount = d.header?.notifications ?? d.header?.notification ?? 0;
      headerEl.innerHTML = `
        <div class="cont-header">
          <div class="title">
            <h1>${d.header?.title || 'Tuenti'}</h1>
            ${d.header?.subtitle ? `<div class="subtitle">${d.header.subtitle}</div>` : ''}
          </div>
          <div class="notification">
            <span class="badge">${notifCount}</span>
            <i class="fa-regular fa-bell"></i>
          </div>
        </div>`;

      // Anuncios: carrusel con 3 imágenes (centro grande, izquierda/derecha visibles)
      const anunciosEl = document.getElementById('app-anuncios');
      if (Array.isArray(d.anuncios) && d.anuncios.length) {
        // build carousel items
        const itemsHtml = d.anuncios.map(a => `
          <a class="carousel-item" href="${a.link || '#paquetes'}" aria-label="${a.alt || 'Anuncio'}">
            <img src="${a.img || 'img/anuncio.png'}" alt="${a.alt || 'Anuncio'}">
          </a>
        `).join('');

        anunciosEl.innerHTML = `
          <div class="carousel">
            <button class="carousel-btn prev"><i class="fa-solid fa-chevron-left"></i></button>
            <div class="carousel-track">${itemsHtml}</div>
            <button class="carousel-btn next"><i class="fa-solid fa-chevron-right"></i></button>
          </div>`;

        // init carousel behavior
        const carouselItems = Array.from(anunciosEl.querySelectorAll('.carousel-item'));
        const btnPrev = anunciosEl.querySelector('.carousel-btn.prev');
        const btnNext = anunciosEl.querySelector('.carousel-btn.next');
        const carouselEl = anunciosEl.querySelector('.carousel');
        const track = anunciosEl.querySelector('.carousel-track');

        // add balance container just below anuncios
        anunciosEl.insertAdjacentHTML('afterend', `
          <div class="balance-container">
            <div class="balance-info">
              <div class="balance-label">Tu saldo</div>
              <div class="balance-amount">$0.00</div>
            </div>
            <button class="btn-buy">Comprar más</button>
          </div>
        `);
        const balanceContainer = anunciosEl.nextElementSibling;
        // insert combo section after balance
        balanceContainer.insertAdjacentHTML('afterend', `
          <div class="combo-section">
            <div class="combo-header"><span class="vence">vence: 02/03/2026</span></div>
            <div class="combo-content">
              <span class="label">Incluye en combo:</span>
              <div class="combo-icons">
                <img src="img/ico_spotify.png" alt="Spotify">
                <img src="img/ico_tuenti.png" alt="Tuenti">
                <img src="img/ico_whatsapp.png" alt="WhatsApp">
              </div>
            </div>
            <div class="dashboard-carousel">
              <button class="dash-btn prev"><i class="fa-solid fa-chevron-left"></i></button>
              <div class="dash-track">
                <div class="dashboard-item">
                  <div class="ring"></div>
                  <div class="ring-text">
                    <div class="title">DATOS</div>
                    <div class="value">3.34</div>
                    <div class="unit">de 10gb</div>
                  </div>
                </div>
                <div class="dashboard-item">
                  <div class="ring"></div>
                  <div class="ring-text">
                    <div class="title">DATOS</div>
                    <div class="value">3.34</div>
                    <div class="unit">de 10gb</div>
                  </div>
                </div>
                <div class="dashboard-item">
                  <div class="ring"></div>
                  <div class="ring-text">
                    <div class="title">DATOS</div>
                    <div class="value">3.34</div>
                    <div class="unit">de 10gb</div>
                  </div>
                </div>
              </div>
              <button class="dash-btn next"><i class="fa-solid fa-chevron-right"></i></button>
            </div>
            <div class="dashboard-dots">
              <span class="dashboard-dot active" data-index="0"></span>
              <span class="dashboard-dot" data-index="1"></span>
              <span class="dashboard-dot" data-index="2"></span>
            </div>
          </div>
        `);
        let active = 0; // start with first image centered

        function applyClasses() {
          carouselItems.forEach((el, idx) => {
            el.classList.remove('prev','active','next');
            if (idx === active) el.classList.add('active');
            else if (idx === (active - 1 + carouselItems.length) % carouselItems.length) el.classList.add('prev');
            else if (idx === (active + 1) % carouselItems.length) el.classList.add('next');
          });
          // center active item using transform
          if (carouselItems[active]) {
            const itemRect = carouselItems[active].getBoundingClientRect();
            const trackRect = track.getBoundingClientRect();
            const carouselRect = carouselEl.getBoundingClientRect();
            const offset = (carouselRect.width / 2) - (itemRect.width / 2) - (itemRect.left - trackRect.left);
            track.style.transform = `translateX(${offset}px)`;
          }
        }

        applyClasses();

        // auto slide every 8s (8000ms)
        let carouselInterval = setInterval(() => {
          active = (active + 1) % carouselItems.length;
          applyClasses();
        }, 8000);

        // pause on hover and resume
        anunciosEl.addEventListener('mouseenter', () => clearInterval(carouselInterval));
        anunciosEl.addEventListener('mouseleave', () => {
          carouselInterval = setInterval(() => {
            active = (active + 1) % carouselItems.length;
            applyClasses();
          }, 8000);
        });

        // manual controls via buttons
        btnPrev?.addEventListener('click', () => {
          active = (active - 1 + carouselItems.length) % carouselItems.length;
          applyClasses();
        });
        btnNext?.addEventListener('click', () => {
          active = (active + 1) % carouselItems.length;
          applyClasses();
        });

        // --- dashboard carousel setup ---
        const comboSection = balanceContainer.nextElementSibling;
        const dashCarousel = comboSection.querySelector('.dashboard-carousel');
        const dashItems = Array.from(comboSection.querySelectorAll('.dashboard-item'));
        const dashPrev = dashCarousel.querySelector('.dash-btn.prev');
        const dashNext = dashCarousel.querySelector('.dash-btn.next');
        const dashTrack = dashCarousel.querySelector('.dash-track');
        const dashDots = comboSection.querySelectorAll('.dashboard-dot');
        let dashActive = 0;

        function applyDash() {
          dashItems.forEach((el, idx) => {
            el.classList.remove('prev','active','next');
            if (idx === dashActive) el.classList.add('active');
            else if (idx === (dashActive - 1 + dashItems.length) % dashItems.length) el.classList.add('prev');
            else if (idx === (dashActive + 1) % dashItems.length) el.classList.add('next');
          });
          // center item
          if (dashItems[dashActive]) {
            const itemRect = dashItems[dashActive].getBoundingClientRect();
            const trackRect = dashTrack.getBoundingClientRect();
            const carouselRect = dashCarousel.getBoundingClientRect();
            const offset = (carouselRect.width / 2) - (itemRect.width / 2) - (itemRect.left - trackRect.left);
            dashTrack.style.transform = `translateX(${offset}px)`;
          }
          // update dots
          dashDots.forEach(dot => dot.classList.toggle('active', parseInt(dot.dataset.index) === dashActive));
        }

        applyDash();
        dashPrev?.addEventListener('click', () => {
          dashActive = (dashActive - 1 + dashItems.length) % dashItems.length;
          applyDash();
        });
        dashNext?.addEventListener('click', () => {
          dashActive = (dashActive + 1) % dashItems.length;
          applyDash();
        });
        dashDots.forEach(dot => {
          dot.addEventListener('click', () => {
            const idx = parseInt(dot.dataset.index);
            if (!isNaN(idx)) {
              dashActive = idx;
              applyDash();
            }
          });
        });

      } else {
        anunciosEl.innerHTML = '<div class="anuncio">Sin anuncios</div>';
      }

      // Carta principal (omitida según petición, mantengo el contenedor vacío para conservar la estructura)
      const cartaEl = document.getElementById('app-carta');
      cartaEl.innerHTML = '';

      // Servicios
      const serviciosEl = document.getElementById('app-servicios');
      if (Array.isArray(d.servicios) && d.servicios.length) {
        serviciosEl.innerHTML = `<div class="services-grid">${d.servicios.map(s => `
            <button class="service-item">
              <i class="fas ${s.icon}"></i>
              <span>${s.label}</span>
            </button>`).join('')}</div>`;
      } else {
        serviciosEl.innerHTML = '<div class="services-grid"><div>Sin servicios</div></div>';
      }

      // Menu inferior
      const menuEl = document.getElementById('app-menu');
      if (Array.isArray(d.menu) && d.menu.length) {
        menuEl.innerHTML = d.menu.map((m, idx) => {
          const href = m.href || '#';
          const screen = (href || '#').replace('#','') || 'home';
          const active = idx === 0 ? 'active' : '';
          const iconHtml = m.img ? `<img src="${m.img}" alt="${m.label}" class="menu-icon">` : `<i class="fas ${m.icon}"></i>`;
          return `
            <a href="${href}" data-screen="${screen}" class="menu-item ${active}">
              ${iconHtml}
              <span>${m.label}</span>
            </a>`;
        }).join('');
      }

      // Navigation: show/hide screens when clicking menu items or in-app links
      function showScreen(name) {
        const home = document.getElementById('screen-home');
        const paquetes = document.getElementById('screen-paquetes');
        if (name === 'paquetes') {
          home.classList.add('hidden');
          paquetes.classList.remove('hidden');
        } else {
          home.classList.remove('hidden');
          paquetes.classList.add('hidden');
        }

        // update active menu
        menuEl.querySelectorAll('.menu-item').forEach(a => a.classList.toggle('active', a.getAttribute('data-screen') === name));
      }

      // Delegate clicks inside app for anchors that link to in-app screens (#paquetes etc.)
      const appRoot = document.querySelector('.app');
      appRoot.addEventListener('click', (e) => {
        const a = e.target.closest('a');
        if (!a) return;
        const href = a.getAttribute('href') || '';
        if (href.startsWith('#')) {
          e.preventDefault();
          const screen = href.replace('#','') || 'home';
          showScreen(screen);
        }
      });

      // Attach click on menu items to switch screens
      menuEl.querySelectorAll('.menu-item').forEach(a => {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          const screen = a.getAttribute('data-screen') || 'home';
          showScreen(screen);
        });
      });
    })
    .catch(e => { console.error('No se pudo cargar data.json del proyecto', e); });
});