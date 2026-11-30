/**
 * MOTOR DO CÉU CÓSMICO & CONSTELAÇÕES INTERATIVAS
 * Neco & Neca • 1 Ano Juntos
 */

class StarfieldEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.stars = [];
    this.shootingStars = [];
    this.width = 0;
    this.height = 0;
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    // Suave efeito de paralaxe com movimento do cursor
    window.addEventListener('mousemove', (e) => {
      this.mouse.targetX = (e.clientX - this.width / 2) * 0.05;
      this.mouse.targetY = (e.clientY - this.height / 2) * 0.05;
    });

    this.createStars(180);
    this.animate();
    this.scheduleShootingStars();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  createStars(count) {
    this.stars = [];
    const colors = ['#ffffff', '#ffd166', '#ff758f', '#70d6ff', '#e0aaff'];
    for (let i = 0; i < count; i++) {
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: Math.random() * 1.8 + 0.5,
        baseAlpha: Math.random() * 0.7 + 0.3,
        alpha: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        color: colors[Math.floor(Math.random() * colors.length)],
        layer: Math.random() * 0.8 + 0.2
      });
    }
  }

  addShootingStar() {
    const startX = Math.random() * this.width * 0.8;
    const startY = Math.random() * (this.height * 0.4);
    const length = Math.random() * 120 + 80;
    const angle = Math.PI / 4 + (Math.random() * 0.2 - 0.1); // ~45 graus
    const speed = Math.random() * 8 + 10;

    this.shootingStars.push({
      x: startX,
      y: startY,
      dx: Math.cos(angle) * speed,
      dy: Math.sin(angle) * speed,
      length: length,
      angle: angle,
      alpha: 1,
      decay: Math.random() * 0.02 + 0.015
    });
  }

  scheduleShootingStars() {
    const launch = () => {
      this.addShootingStar();
      if (Math.random() > 0.6) {
        setTimeout(() => this.addShootingStar(), 400);
      }
      const nextTime = Math.random() * 4000 + 3000;
      setTimeout(launch, nextTime);
    };
    setTimeout(launch, 2000);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    // Interpolação suave do mouse
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    this.ctx.clearRect(0, 0, this.width, this.height);

    // Desenhar estrelas de fundo
    for (const star of this.stars) {
      star.alpha += star.twinkleSpeed;
      if (star.alpha > 1 || star.alpha < 0.2) {
        star.twinkleSpeed = -star.twinkleSpeed;
      }

      const parallaxX = star.x + this.mouse.x * star.layer;
      const parallaxY = star.y + this.mouse.y * star.layer;

      this.ctx.beginPath();
      this.ctx.arc(parallaxX, parallaxY, star.size, 0, Math.PI * 2);
      this.ctx.fillStyle = star.color;
      this.ctx.globalAlpha = Math.max(0.1, Math.min(1, star.alpha));
      this.ctx.shadowBlur = star.size > 1.4 ? 8 : 0;
      this.ctx.shadowColor = star.color;
      this.ctx.fill();
    }
    this.ctx.shadowBlur = 0;

    // Desenhar estrelas cadentes
    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];
      s.x += s.dx;
      s.y += s.dy;
      s.alpha -= s.decay;

      if (s.alpha <= 0 || s.x > this.width || s.y > this.height) {
        this.shootingStars.splice(i, 1);
        continue;
      }

      const tailX = s.x - Math.cos(s.angle) * s.length;
      const tailY = s.y - Math.sin(s.angle) * s.length;

      const grad = this.ctx.createLinearGradient(s.x, s.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 255, 255, ${s.alpha})`);
      grad.addColorStop(0.3, `rgba(255, 209, 102, ${s.alpha * 0.7})`);
      grad.addColorStop(1, 'rgba(255, 117, 143, 0)');

      this.ctx.beginPath();
      this.ctx.moveTo(s.x, s.y);
      this.ctx.lineTo(tailX, tailY);
      this.ctx.strokeStyle = grad;
      this.ctx.lineWidth = 2.2;
      this.ctx.stroke();

      // Ponto de brilho da cabeça
      this.ctx.beginPath();
      this.ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
      this.ctx.fillStyle = '#ffffff';
      this.ctx.globalAlpha = s.alpha;
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = '#ffffff';
      this.ctx.fill();
      this.ctx.shadowBlur = 0;
    }

    this.ctx.globalAlpha = 1;
  }
}

// Inicializar Constelação Interativa com Mensagens
function initInteractiveConstellation() {
  const container = document.getElementById('starsMap');
  const toast = document.getElementById('whisperToast');
  const toastText = document.getElementById('whisperText');
  if (!container || !toast || !toastText) return;

  const whispers = CONFIG.whispers || [];
  
  // Coordenadas relativas (%) formando uma constelação romântica (coração e constelação de amor)
  const starPositions = [
    { x: 20, y: 35 },
    { x: 32, y: 18 },
    { x: 50, y: 28 },
    { x: 68, y: 18 },
    { x: 80, y: 35 },
    { x: 65, y: 65 },
    { x: 50, y: 82 },
    { x: 35, y: 65 }
  ];

  // SVG para traçar as linhas suaves conectando a constelação
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('style', 'position: absolute; top:0; left:0; width:100%; height:100%; pointer-events:none;');
  
  // Gerar linhas
  for (let i = 0; i < starPositions.length; i++) {
    const next = (i + 1) % starPositions.length;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', `${starPositions[i].x}%`);
    line.setAttribute('y1', `${starPositions[i].y}%`);
    line.setAttribute('x2', `${starPositions[next].x}%`);
    line.setAttribute('y2', `${starPositions[next].y}%`);
    line.setAttribute('stroke', 'rgba(255, 117, 143, 0.25)');
    line.setAttribute('stroke-width', '1.5');
    line.setAttribute('stroke-dasharray', '4 4');
    svg.appendChild(line);
  }
  container.appendChild(svg);

  let toastTimer = null;

  // Criar os nós de estrelas clicáveis
  starPositions.forEach((pos, idx) => {
    const starEl = document.createElement('div');
    starEl.className = 'interactive-star';
    starEl.style.left = `calc(${pos.x}% - 16px)`;
    starEl.style.top = `calc(${pos.y}% - 16px)`;
    starEl.setAttribute('title', 'Clique para ver um sussurro do universo');

    const dot = document.createElement('div');
    dot.className = 'star-dot';
    dot.style.animationDelay = `${idx * 0.3}s`;
    starEl.appendChild(dot);

    const showWhisper = (e) => {
      e.stopPropagation();
      const message = whispers[idx % whispers.length];
      toastText.textContent = message;
      toast.classList.remove('hidden');

      // Efeito de pulso sonoro visual na estrela
      dot.style.transform = 'scale(2.2)';
      setTimeout(() => { dot.style.transform = ''; }, 400);

      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
      }, 4500);
    };

    starEl.addEventListener('click', showWhisper);
    starEl.addEventListener('touchstart', showWhisper, { passive: true });

    container.appendChild(starEl);
  });
}

// Inicializar ao carregar o DOM
document.addEventListener('DOMContentLoaded', () => {
  new StarfieldEngine('starfield');
  initInteractiveConstellation();
});
