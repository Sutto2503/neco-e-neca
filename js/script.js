/**
 * COMPORTAMENTOS INTERATIVOS PRINCIPAIS
 * Neco & Neca • 1 Ano Juntos
 */

// Confete Cósmico & Chuva de Corações
class CosmicConfetti {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.animating = false;

    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  explode(originX = this.width / 2, originY = this.height / 2, count = 70) {
    const symbols = ['❤️', '💖', '✨', '⭐', '🪐', '💫', '💕'];
    const colors = ['#ff3366', '#ff758f', '#ffd166', '#70d6ff', '#ffffff', '#e0aaff'];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 12 + 4;
      const isSymbol = Math.random() > 0.4;

      this.particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4, // impulso inicial para cima
        gravity: 0.22,
        friction: 0.96,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        size: Math.random() * 14 + 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        symbol: isSymbol ? symbols[Math.floor(Math.random() * symbols.length)] : null,
        alpha: 1,
        decay: Math.random() * 0.012 + 0.008
      });
    }

    if (!this.animating) {
      this.animating = true;
      this.render();
    }
  }

  render() {
    if (this.particles.length === 0) {
      this.ctx.clearRect(0, 0, this.width, this.height);
      this.animating = false;
      return;
    }

    requestAnimationFrame(() => this.render());
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= p.friction;
      p.vy *= p.friction;
      p.rotation += p.rotationSpeed;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > this.height + 50) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.globalAlpha = Math.max(0, p.alpha);

      if (p.symbol) {
        this.ctx.font = `${p.size}px serif`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(p.symbol, 0, 0);
      } else {
        this.ctx.fillStyle = p.color;
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = p.color;
        this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      }

      this.ctx.restore();
    }
  }
}

// Inicializar Linha do Tempo Dinâmica
function renderTimeline() {
  const container = document.getElementById('timelineContainer');
  if (!container) return;

  // 1. Se os cards já estão no HTML estático, conecta os eventos de ampliação (Lightbox)
  const existingItems = container.querySelectorAll('.timeline-item');
  if (existingItems.length > 0) {
    existingItems.forEach(cardEl => {
      const mediaBox = cardEl.querySelector('.timeline-media');
      if (mediaBox && !mediaBox.dataset.lightboxBound) {
        mediaBox.dataset.lightboxBound = 'true';
        mediaBox.addEventListener('click', () => {
          const imgEl = mediaBox.querySelector('img');
          const title = mediaBox.getAttribute('data-title') || (imgEl ? imgEl.alt : '');
          const currentSrc = imgEl ? imgEl.src : mediaBox.getAttribute('data-img');
          if (currentSrc) openLightbox(currentSrc, title);
        });
      }
    });
    return;
  }

  // 2. Fallback dinâmico a partir do config.js
  const configObj = window.CONFIG || (typeof CONFIG !== 'undefined' ? CONFIG : null);
  if (!configObj || !configObj.milestones) return;

  const milestones = configObj.milestones;
  container.innerHTML = '';

  milestones.forEach((item, index) => {
    const itemEl = document.createElement('div');
    itemEl.className = 'timeline-item';

    const nodeEl = document.createElement('div');
    nodeEl.className = 'timeline-node';

    const cardEl = document.createElement('div');
    cardEl.className = 'timeline-card';

    const num = item.id || index + 1;
    const placeholderSvg = `images/placeholder${num}.svg`;

    cardEl.innerHTML = `
      <span class="timeline-badge">${item.badge || `Capítulo ${index + 1}`}</span>
      <span class="timeline-date">${item.date || ''}</span>
      <div class="timeline-media" data-title="${item.title}" data-img="${item.image}" title="Toque para ampliar a foto ✨">
        <img 
          src="${item.image}" 
          alt="${item.title}" 
          loading="lazy"
          onerror="
            if (this.src.endsWith('.jpeg')) {
              this.src = 'images/foto${num}.jpg';
            } else if (this.src.endsWith('.jpg')) {
              this.src = 'images/foto${num}.png';
            } else {
              this.onerror = null;
              this.src = '${placeholderSvg}';
            }
          "
        >
      </div>
      <h3 class="timeline-heading">${item.title}</h3>
      <p class="timeline-desc">${item.description}</p>
    `;

    const mediaBox = cardEl.querySelector('.timeline-media');
    if (mediaBox) {
      mediaBox.addEventListener('click', () => {
        const imgEl = mediaBox.querySelector('img');
        const currentSrc = imgEl ? imgEl.src : item.image;
        openLightbox(currentSrc, `${item.badge || ''}: ${item.title}`);
      });
    }

    itemEl.appendChild(nodeEl);
    itemEl.appendChild(cardEl);
    container.appendChild(itemEl);
  });
}

// Funções de Lightbox Modal para Celular e Desktop
function openLightbox(src, caption) {
  const modal = document.getElementById('photoLightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!modal || !img) return;

  img.src = src;
  if (cap) cap.textContent = caption || '';
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const modal = document.getElementById('photoLightbox');
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Configurar Interações da Página
document.addEventListener('DOMContentLoaded', () => {
  const confetti = new CosmicConfetti('confettiCanvas');
  window.confettiInstance = confetti;

  // Renderizar a linha do tempo
  renderTimeline();

  // 1. Botão de Início da Viagem
  const startBtn = document.getElementById('startJourneyBtn');
  const welcomeScreen = document.getElementById('welcomeScreen');
  const mainExp = document.getElementById('mainExperience');

  if (startBtn && welcomeScreen && mainExp) {
    startBtn.addEventListener('click', () => {
      welcomeScreen.classList.add('fade-out');
      
      setTimeout(() => {
        welcomeScreen.style.display = 'none';
        mainExp.classList.remove('hidden-experience');
        
        // Rolagem suave até o contador
        const counterSec = document.getElementById('counterSection');
        if (counterSec) {
          counterSec.scrollIntoView({ behavior: 'smooth' });
        }

        // Celebração inicial de luzes estelares
        confetti.explode(window.innerWidth / 2, window.innerHeight * 0.3, 50);
      }, 700);
    });
  }

  // 2. Abas do Player de Música (Spotify / YouTube)
  const tabSpotify = document.getElementById('tabSpotifyBtn');
  const tabYoutube = document.getElementById('tabYoutubeBtn');
  const panelSpotify = document.getElementById('spotifyPanel');
  const panelYoutube = document.getElementById('youtubePanel');

  if (tabSpotify && tabYoutube && panelSpotify && panelYoutube) {
    tabSpotify.addEventListener('click', () => {
      tabSpotify.classList.add('active');
      tabYoutube.classList.remove('active');
      panelSpotify.classList.add('active');
      panelYoutube.classList.remove('active');
    });

    tabYoutube.addEventListener('click', () => {
      tabYoutube.classList.add('active');
      tabSpotify.classList.remove('active');
      panelYoutube.classList.add('active');
      panelSpotify.classList.remove('active');
    });
  }

  // 3. Interação do Lacre de Cera e Revelação da Carta
  const waxSeal = document.getElementById('waxSeal');
  const sealedEnvelope = document.getElementById('sealedEnvelope');
  const revealedLetter = document.getElementById('revealedLetter');
  const celebrationBox = document.getElementById('celebrationBox');
  const recloseBtn = document.getElementById('recloseEnvelopeBtn');

  function openEnvelope(e) {
    if (sealedEnvelope && revealedLetter) {
      const rect = waxSeal ? waxSeal.getBoundingClientRect() : sealedEnvelope.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      // Chuva comemorativa de confete e corações
      confetti.explode(x, y, 90);

      // Transição suave: oculta envelope selado e revela a carta
      sealedEnvelope.classList.add('fade-out-envelope');
      setTimeout(() => {
        sealedEnvelope.style.display = 'none';
        revealedLetter.classList.remove('hidden-letter');
        if (celebrationBox) celebrationBox.classList.remove('hidden');

        // Scroll suave até a carta para garantir leitura perfeita
        revealedLetter.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 500);
    }
  }

  function closeEnvelope() {
    if (sealedEnvelope && revealedLetter) {
      revealedLetter.classList.add('hidden-letter');
      if (celebrationBox) celebrationBox.classList.add('hidden');
      
      setTimeout(() => {
        sealedEnvelope.style.display = 'flex';
        sealedEnvelope.classList.remove('fade-out-envelope');
        sealedEnvelope.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);
    }
  }

  if (waxSeal) {
    waxSeal.addEventListener('click', openEnvelope);
  }

  if (recloseBtn) {
    recloseBtn.addEventListener('click', closeEnvelope);
  }

  // 4. Botão de Celebração "Eu Te Amo Infinito"
  const loveForeverBtn = document.getElementById('loveForeverBtn');
  const loveNote = document.getElementById('loveCounterNote');
  let loveClicks = 0;

  if (loveForeverBtn) {
    loveForeverBtn.addEventListener('click', (e) => {
      loveClicks++;
      const rect = loveForeverBtn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      
      confetti.explode(x, y, 65);

      if (loveNote) {
        if (loveClicks === 1) {
          loveNote.textContent = '✨ Você iluminou uma nova estrela no nosso céu! ❤️';
        } else {
          loveNote.textContent = `✨ Você já enviou ${loveClicks} explosões de amor infinito para o universo! 💖`;
        }
      }
    });
  }

  // 5. Atalhos da Navbar Flutuante
  const quickMusic = document.getElementById('quickMusicToggle');
  const quickLetter = document.getElementById('quickLetterToggle');

  if (quickMusic) {
    quickMusic.addEventListener('click', () => {
      const el = document.getElementById('musicSection');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 6. Fechamento do Lightbox Modal
  const lightboxModal = document.getElementById('photoLightbox');
  const lightboxClose = document.getElementById('lightboxCloseBtn');

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.classList.contains('lightbox-img-wrapper')) {
        closeLightbox();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });
});
