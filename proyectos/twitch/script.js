// script.js - Twitch Clone Script
// Carga datos desde data.json y renderiza elementos dinámicamente

document.addEventListener('DOMContentLoaded', function() {
    loadData();
    setupMuteButton();
    setupVideoCarousel();
});

/**
 * Configura el carrusel de videos en el featured
 */
function setupVideoCarousel() {
    const carousel = document.querySelector('.carousel');
    const videos = document.querySelectorAll('.featured-video');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const playPauseBtn = document.getElementById('play-pause-btn');
    let currentIndex = 0;
    let autoChangeInterval;
    let isPaused = false; // Estado de pausa

    // Función para cambiar video con deslizamiento
    function changeVideo(index) {
        currentIndex = index;
        const translateX = -currentIndex * 20; // 20% por video
        carousel.style.transform = `translateX(${translateX}%)`;

        // Pausar todos los videos y reproducir solo el actual si no está pausado
        videos.forEach((video, i) => {
            if (i === currentIndex) {
                if (!isPaused) {
                    video.play();
                }
            } else {
                video.pause();
            }
        });
    }

    // Botón anterior
    prevBtn.addEventListener('click', function() {
        const newIndex = (currentIndex - 1 + videos.length) % videos.length;
        changeVideo(newIndex);
        resetAutoChange();
    });

    // Botón siguiente
    nextBtn.addEventListener('click', function() {
        const newIndex = (currentIndex + 1) % videos.length;
        changeVideo(newIndex);
        resetAutoChange();
    });

    // Botón play/pause
    playPauseBtn.addEventListener('click', function() {
        const currentVideo = videos[currentIndex];
        if (isPaused) {
            currentVideo.play();
            playPauseBtn.textContent = '⏸️'; // Icono de pausa
            isPaused = false;
        } else {
            currentVideo.pause();
            playPauseBtn.textContent = '▶️'; // Icono de play
            isPaused = true;
        }
    });

    // Función para iniciar el cambio automático
    function startAutoChange() {
        autoChangeInterval = setInterval(() => {
            const newIndex = (currentIndex + 1) % videos.length;
            changeVideo(newIndex);
        }, 25000); // 25 segundos
    }

    // Función para resetear el cambio automático
    function resetAutoChange() {
        clearInterval(autoChangeInterval);
        startAutoChange();
    }

    // Iniciar con el primer video reproduciendo
    changeVideo(0);
    startAutoChange();
}

/**
 * Configura el botón de mute para el video destacado
 */
function setupMuteButton() {
    const muteBtn = document.getElementById('mute-btn');
    const videos = document.querySelectorAll('.featured-video');

    if (muteBtn && videos.length > 0) {
        // Inicialmente con sonido, así que mostrar icono de sonido
        muteBtn.textContent = '🔊';

        muteBtn.addEventListener('click', function() {
            videos.forEach(video => {
                if (video.muted) {
                    video.muted = false;
                    muteBtn.textContent = '🔊';
                } else {
                    video.muted = true;
                    muteBtn.textContent = '🔇';
                }
            });
        });
    }
}

/**
 * Carga los datos desde data.json
 */
async function loadData() {
    try {
        const response = await fetch('data.json');
        const data = await response.json();
        renderSidebar(data.streams);
        renderStreamsGrid(data.streams);
    } catch (error) {
        console.error('Error al cargar los datos:', error);
    }
}

/**
 * Renderiza la lista de canales en la sidebar
 * @param {Array} streams - Array de streams desde data.json
 */
function renderSidebar(streams) {
    const channelList = document.getElementById('channel-list');
    channelList.innerHTML = ''; // Limpiar contenido existente

    streams.forEach(stream => {
        const channelItem = document.createElement('li');
        channelItem.className = 'channel-item';

        channelItem.innerHTML = `
            <img src="${stream.avatar}" alt="${stream.streamer}" class="channel-avatar">
            <div class="channel-info">
                <h4>${stream.streamer}</h4>
                <p>${stream.game}</p>
            </div>
        `;

        channelList.appendChild(channelItem);
    });
}

/**
 * Renderiza el grid de streams en vivo
 * @param {Array} streams - Array de streams desde data.json
 */
function renderStreamsGrid(streams) {
    const streamsGrid = document.getElementById('streams-grid');
    streamsGrid.innerHTML = ''; // Limpiar contenido existente

    streams.forEach(stream => {
        const streamCard = document.createElement('div');
        streamCard.className = 'stream-card';

        streamCard.innerHTML = `
            <div class="stream-thumbnail">
                <img src="${stream.thumbnail}" alt="${stream.streamer} - ${stream.game}">
                ${stream.live ? '<div class="stream-live-badge">EN DIRECTO</div>' : ''}
            </div>
            <div class="stream-info">
                <div class="stream-header">
                    <img src="${stream.avatar}" alt="${stream.streamer}" class="stream-avatar">
                    <div class="stream-details">
                        <h4>${stream.streamer}</h4>
                        <p>${stream.game}</p>
                    </div>
                </div>
                <div class="stream-viewers">${formatViewers(stream.viewers)} espectadores</div>
            </div>
        `;

        streamsGrid.appendChild(streamCard);
    });
}

/**
 * Formatea el número de espectadores con separadores de miles
 * @param {string} viewers - Número de espectadores como string
 * @returns {string} - Número formateado
 */
function formatViewers(viewers) {
    return parseInt(viewers).toLocaleString();
}