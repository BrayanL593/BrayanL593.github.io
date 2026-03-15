document.addEventListener('DOMContentLoaded', () => {
    const nombreEl = document.getElementById('nombre');
    const carreraEl = document.getElementById('carrera');
    const contenidoEl = document.getElementById('contenido');
    const tabs = document.querySelectorAll('.tabs li');

    let data = {};

    fetch('data.json')
        .then(resp => resp.json())
        .then(json => {
            data = json;
            nombreEl.textContent = data.nombre || '';
            carreraEl.textContent = data.carrera || '';

            // Mostrar pestaña inicial basada en hash o default
            const initial = location.hash.replace('#', '') || 'historia';
            showTab(initial);
        })
        .catch(err => {
            contenidoEl.innerHTML = '<p>Error cargando los datos.</p>';
            console.error(err);
        });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const name = tab.getAttribute('data-tab');
            location.hash = name;
            showTab(name);
        });
    });

    window.addEventListener('hashchange', () => {
        const name = location.hash.replace('#', '') || 'historia';
        showTab(name);
    });

    function showTab(name) {
        tabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-tab') === name));

                let html = '';
                switch (name) {
                        case 'historia':
                                html = `<section><h2>Mi historia</h2><p>${data.historia || ''}</p></section>`;
                                html += '<section><h2>Herramientas</h2><div class="tools">';
                                if (Array.isArray(data.herramientas)) {
                                        data.herramientas.forEach(h => {
                                                let iconClass = h.icon || 'fa-code';
                                                html += `<i class="fab ${iconClass} tool-icon" title="${h.nombre}"></i>`;
                                        });
                                }
                                html += '</div></section>';
                                html += `<section class="galeria-section"><h2>Galería</h2><div class="cards-container"><div class="cards">
    <div class="card">
        <a href="https://picsum.photos/id/1015/800/600" target="_blank" rel="noopener noreferrer">
            <img src="https://picsum.photos/id/1015/800/600" alt="Mountain landscape with river" loading="lazy" />
            <div class="card-title">Costa Acantilada</div>
            <p class="card-desc">Costa rocosa con agua azul y un cielo amplio.</p>
        </a>
    </div>
    <div class="card">
        <a href="https://picsum.photos/id/1022/800/600" target="_blank" rel="noopener noreferrer">
            <img src="https://picsum.photos/id/1022/800/600" alt="A vivid display of the aurora borealis." loading="lazy" />
            <div class="card-title">Aurora Borealis</div>
            <p class="card-desc">Una vibrante exhibición de la aurora borealis.</p>
        </a>
    </div>
    <div class="card">
        <a href="https://picsum.photos/id/1035/800/600" target="_blank" rel="noopener noreferrer">
            <img src="https://picsum.photos/id/1035/800/600" alt="Person walking in nature" loading="lazy" />
            <div class="card-title">Sendero Natural</div>
            <p class="card-desc">Un sendero tranquilo a través de la naturaleza.</p>
        </a>
    </div>
    <div class="card">
        <a href="https://picsum.photos/id/1045/800/600" target="_blank" rel="noopener noreferrer">
            <img src="https://picsum.photos/id/1045/800/600" alt="City skyline at night" loading="lazy" />
            <div class="card-title">Vista a la montaña</div>
            <p class="card-desc">Nubes que se desplazan sobre un paisaje montañoso tranquilo.</p>
        </a>
    </div>
    <div class="card">
        <a href="https://picsum.photos/id/1055/800/600" target="_blank" rel="noopener noreferrer">
            <img src="https://picsum.photos/id/1055/800/600" alt="Beautiful sunset over horizon" loading="lazy" />
            <div class="card-title">Atardecer Hermoso</div>
            <p class="card-desc">Testigo de la hora dorada mientras el sol se pone en el horizonte.</p>
        </a>
    </div>
</div></div></section>`;

                                // NUEVA SECCIÓN DE PROYECTOS
                                html += `<section class="proyectos-section">
  <h2>Proyectos</h2>
  <div class="proyectos-grid">
    <div class="proyecto-card">
      <a class="proyecto-fecha" href="proyectos/tuenti/index.html" target="_blank" title="Ver proyecto">Ver proyecto</a>
      <img class="proyecto-img" src="img/tuenti.png" alt="Proyecto 1" />
      <div class="proyecto-icons">
        <i class="fab fa-html5 tool-icon"></i>
        <i class="fab fa-css3-alt tool-icon"></i>
        <i class="fab fa-js tool-icon"></i>
      </div>
      <div class="proyecto-desc">Proyecto que se enfoca en recrear el clon de la aplicación Tuenti.</div>
      <div class="proyecto-reto">Reto: Integrar animaciones y carrusel para anuncios.<br>Enseñanza: Mejoré mi entendimiento en el uso de tecnologías web.</div>
    </div>
    <div class="proyecto-card">
      <a class="proyecto-fecha" href="proyectos/facebook/index.html" target="_blank" title="Ver proyecto">Ver proyecto</a>
      <img class="proyecto-img" src="img/facebook.png" alt="Proyecto 2" />
      <div class="proyecto-icons">
        <i class="fab fa-html5 tool-icon"></i>
        <i class="fab fa-css3-alt tool-icon"></i>
        <i class="fab fa-js tool-icon"></i>
      </div>
      <div class="proyecto-desc">Clon de la interfaz de Facebook.</div>
      <div class="proyecto-reto">Reto: Adaptar a todos los dispositivos.<br>Enseñanza: Profundicé en integración de iframes para contenido externo.</div>
    </div>
    <div class="proyecto-card">
      <a class="proyecto-fecha" href="proyectos/youtube/index.html" target="_blank" title="Ver proyecto">Ver proyecto</a>
      <img class="proyecto-img" src="img/youtube.png" alt="Proyecto 3" />
      <div class="proyecto-icons">
        <i class="fab fa-html5 tool-icon"></i>
        <i class="fab fa-css3-alt tool-icon"></i>
        <i class="fab fa-js tool-icon"></i>
      </div>
      <div class="proyecto-desc">Clon de la interfaz de YouTube.</div>
      <div class="proyecto-reto">Reto: Construir la interfaz para videos.<br>Enseñanza: Aprendí sobre la configuracion de reproductores de video.</div>
    </div>
    <div class="proyecto-card">
      <a class="proyecto-fecha" href="proyectos/twitch/index.html" target="_blank" title="Ver proyecto">Ver proyecto</a>
      <img class="proyecto-img" src="img/twitch.png" alt="Proyecto 4" />
      <div class="proyecto-icons">
        <i class="fab fa-html5 tool-icon"></i>
        <i class="fab fa-css3-alt tool-icon"></i>
        <i class="fab fa-js tool-icon"></i>
      </div>
      <div class="proyecto-desc">Clon de la interfaz de Twitch.</div>
      <div class="proyecto-reto">Reto: Implementar un carrusel de videos.<br>Enseñanza: La responsividad en diseño web y la ubicación de elementos.</div>
    </div>
  </div>
</section>`;
                                break;
            case 'logros':
                html = '<section><h2>Logros</h2>';
                if (Array.isArray(data.logros)) {
                    html += '<ul class="achievement-list">' + data.logros.map(l => {
                        // l puede ser string o objeto
                        let titulo = typeof l === 'string' ? l : l.titulo || '';
                        let fecha = (l && l.fecha) ? `<span class="fecha">${l.fecha}</span>` : '';
                        let iconClass = (l && l.icon) ? l.icon : 'fa-star';
                        return `
                            <li>
                                <span class="icon"><i class="fas ${iconClass}"></i></span>
                                <div class="details">
                                    <span class="titulo">${titulo}</span>
                                    ${fecha}
                                </div>
                            </li>`;
                    }).join('') + '</ul>';
                }
                html += '</section>';
                break;
            case 'certificados':
                html = '<section><h2>Certificados</h2>';
                if (Array.isArray(data.certificados)) {
                    html += '<ul class="achievement-list">' + data.certificados.map(c => {
                        let titulo = typeof c === 'string' ? c : c.titulo || '';
                        let fecha = (c && c.fecha) ? `<span class="fecha">${c.fecha}</span>` : '';
                        let iconClass = (c && c.icon) ? c.icon : 'fa-certificate';
                        return `
                            <li>
                                <span class="icon"><i class="fas ${iconClass}"></i></span>
                                <div class="details">
                                    <span class="titulo">${titulo}</span>
                                    ${fecha}
                                </div>
                            </li>`;
                    }).join('') + '</ul>';
                }
                html += '</section>';
                break;
            case 'proyectos':
                html = '<section><h2>Proyectos</h2>';
                if (Array.isArray(data.proyectos)) {
                    html += '<div class="projects-grid">' + data.proyectos.map(p => {
                        let titulo = p.titulo || '';
                        let descripcion = p.descripcion || '';
                        let fecha = p.fecha ? `<span class="fecha">${p.fecha}</span>` : '';
                        let iconClass = p.icon || 'fa-project-diagram';
                        let link = p.link || '#';
                        return `
                            <a class="project-card" href="${link}">
                                <div class="project-thumb"><i class="fas ${iconClass}"></i></div>
                                <div class="project-info">
                                    <h3 class="project-title">${titulo}</h3>
                                    <p class="project-desc">${descripcion}</p>
                                    ${fecha ? `<div class="project-meta">${fecha}</div>` : ''}
                                </div>
                            </a>`;
                    }).join('') + '</div>';
                } else {
                    html += '<p>No hay proyectos aún.</p>';
                }
                html += '</section>';
                break;
            default:
                html = '<p>Pestaña no encontrada.</p>';
        }
        contenidoEl.innerHTML = html;
    }
});