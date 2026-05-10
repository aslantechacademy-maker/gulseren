// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loading-screen').classList.add('hidden');
  }, 2500);
});

// ===== STAR BACKGROUND =====
function createStars() {
  const container = document.querySelector('.stars');
  const count = window.innerWidth < 500 ? 50 : 80;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--duration', (2 + Math.random() * 4) + 's');
    star.style.setProperty('--delay', Math.random() * 3 + 's');
    const size = (1 + Math.random() * 2) + 'px';
    star.style.width = size;
    star.style.height = size;
    container.appendChild(star);
  }
}
createStars();

// ===== FLOATING BALLOONS (subtle, faded) =====
function createBalloons() {
  const container = document.getElementById('balloons-container');
  const balloonEmojis = ['🎈', '🎈', '🎈', '🫧', '🫧'];
  const balloonCount = window.innerWidth < 500 ? 6 : 10;

  for (let i = 0; i < balloonCount; i++) {
    const balloon = document.createElement('div');
    balloon.classList.add('balloon');
    balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
    balloon.style.left = (5 + Math.random() * 90) + '%';
    balloon.style.setProperty('--duration', (15 + Math.random() * 20) + 's');
    balloon.style.setProperty('--delay', (Math.random() * 15) + 's');
    balloon.style.setProperty('--drift', (-30 + Math.random() * 60) + 'px');
    balloon.style.setProperty('--rotate', (-20 + Math.random() * 40) + 'deg');
    balloon.style.fontSize = (1.5 + Math.random() * 1.5) + 'rem';
    container.appendChild(balloon);
  }
}
createBalloons();

// ===== FALLING PETALS (Canvas) =====
const petalCanvas = document.getElementById('petal-canvas');
const pCtx = petalCanvas.getContext('2d');
let petals = [];

function resizePetalCanvas() {
  petalCanvas.width = window.innerWidth;
  petalCanvas.height = window.innerHeight;
}
resizePetalCanvas();
window.addEventListener('resize', resizePetalCanvas);

const petalColors = [
  'rgba(248, 200, 220, 0.7)',
  'rgba(244, 143, 177, 0.6)',
  'rgba(240, 98, 146, 0.5)',
  'rgba(212, 165, 229, 0.5)',
  'rgba(255, 183, 197, 0.6)',
];

class Petal {
  constructor() {
    this.reset();
    this.y = Math.random() * petalCanvas.height * -1;
  }

  reset() {
    this.x = Math.random() * petalCanvas.width;
    this.y = -20;
    this.size = 5 + Math.random() * 8;
    this.speedY = 0.4 + Math.random() * 1;
    this.speedX = -0.4 + Math.random() * 0.8;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = -0.02 + Math.random() * 0.04;
    this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
    this.wobble = Math.random() * Math.PI * 2;
    this.wobbleSpeed = 0.02 + Math.random() * 0.02;
  }

  update() {
    this.y += this.speedY;
    this.wobble += this.wobbleSpeed;
    this.x += this.speedX + Math.sin(this.wobble) * 0.4;
    this.rotation += this.rotationSpeed;
    if (this.y > petalCanvas.height + 20) this.reset();
  }

  draw() {
    pCtx.save();
    pCtx.translate(this.x, this.y);
    pCtx.rotate(this.rotation);
    pCtx.fillStyle = this.color;
    pCtx.beginPath();
    pCtx.moveTo(0, 0);
    pCtx.bezierCurveTo(
      this.size / 2, -this.size / 2,
      this.size, this.size / 3,
      0, this.size
    );
    pCtx.bezierCurveTo(
      -this.size, this.size / 3,
      -this.size / 2, -this.size / 2,
      0, 0
    );
    pCtx.fill();
    pCtx.restore();
  }
}

const petalCount = window.innerWidth < 500 ? 20 : 30;
for (let i = 0; i < petalCount; i++) {
  petals.push(new Petal());
}

function animatePetals() {
  pCtx.clearRect(0, 0, petalCanvas.width, petalCanvas.height);
  petals.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animatePetals);
}
animatePetals();

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.message-card, .garden-title, .garden-subtitle, #bouquet-canvas, .bouquet-text, .final-card').forEach(el => {
  observer.observe(el);
});

// Stagger flower items
const flowerItems = document.querySelectorAll('.flower-item');
const flowerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const items = entry.target.parentElement.querySelectorAll('.flower-item');
      items.forEach((item, i) => {
        setTimeout(() => item.classList.add('visible'), i * 120);
      });
      flowerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

if (flowerItems.length > 0) {
  flowerObserver.observe(flowerItems[0]);
}

// ===== SPARKLE CURSOR (desktop only) =====
if (window.innerWidth > 768) {
  let lastSparkle = 0;
  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSparkle < 100) return;
    lastSparkle = now;

    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.background = petalColors[Math.floor(Math.random() * petalColors.length)];
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 600);
  });
}

// ===== FLOWER BURST ON CLICK/TAP =====
const burstContainer = document.getElementById('flower-burst-container');
const burstFlowers = ['🌸', '🌺', '🌹', '🌷', '🌼', '💮', '🏵️', '✿', '❀', '🌻'];

document.querySelectorAll('.flower-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const rect = item.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const flowerEmoji = item.getAttribute('data-flower') || '🌸';

    // Create burst of flowers
    const burstCount = 15;
    for (let i = 0; i < burstCount; i++) {
      const flower = document.createElement('div');
      flower.classList.add('burst-flower');

      // Mix the clicked flower with random ones
      flower.textContent = Math.random() > 0.4 ? flowerEmoji : burstFlowers[Math.floor(Math.random() * burstFlowers.length)];

      const angle = (i / burstCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      const distance = 80 + Math.random() * 160;
      const bx = Math.cos(angle) * distance;
      const by = Math.sin(angle) * distance - 40; // bias upward
      const rotation = -180 + Math.random() * 360;
      const duration = 0.8 + Math.random() * 0.8;

      flower.style.left = cx + 'px';
      flower.style.top = cy + 'px';
      flower.style.fontSize = (1.2 + Math.random() * 1.2) + 'rem';
      flower.style.setProperty('--bx', bx + 'px');
      flower.style.setProperty('--by', by + 'px');
      flower.style.setProperty('--br', rotation + 'deg');
      flower.style.setProperty('--burst-duration', duration + 's');

      burstContainer.appendChild(flower);

      setTimeout(() => flower.remove(), duration * 1000 + 100);
    }

    // Scale bounce on the item itself
    item.style.transform = 'scale(0.85)';
    setTimeout(() => {
      item.style.transform = '';
    }, 150);
  });
});

// ===== BOUQUET CANVAS DRAWING =====
const bouquetCanvas = document.getElementById('bouquet-canvas');
const bCtx = bouquetCanvas.getContext('2d');

function drawBouquet() {
  const dpr = window.devicePixelRatio || 1;
  const displayW = bouquetCanvas.clientWidth;
  const displayH = bouquetCanvas.clientHeight;
  bouquetCanvas.width = displayW * dpr;
  bouquetCanvas.height = displayH * dpr;
  bCtx.scale(dpr, dpr);

  const w = displayW;
  const h = displayH;

  bCtx.clearRect(0, 0, w, h);

  // Wrapping paper
  const grad = bCtx.createLinearGradient(w / 2 - 60, h, w / 2 + 60, h - 150);
  grad.addColorStop(0, '#d4a5e5');
  grad.addColorStop(1, '#e891b9');
  bCtx.fillStyle = grad;
  bCtx.beginPath();
  bCtx.moveTo(w / 2 - 50, h - 30);
  bCtx.lineTo(w / 2 - 25, h - 160);
  bCtx.lineTo(w / 2 + 25, h - 160);
  bCtx.lineTo(w / 2 + 50, h - 30);
  bCtx.closePath();
  bCtx.fill();

  // Ribbon
  bCtx.strokeStyle = '#f0c27f';
  bCtx.lineWidth = 2.5;
  bCtx.beginPath();
  bCtx.moveTo(w / 2 - 35, h - 140);
  bCtx.quadraticCurveTo(w / 2, h - 125, w / 2 + 35, h - 140);
  bCtx.stroke();

  // Bow
  bCtx.fillStyle = '#f0c27f';
  bCtx.beginPath();
  bCtx.ellipse(w / 2 - 12, h - 136, 10, 7, -0.3, 0, Math.PI * 2);
  bCtx.fill();
  bCtx.beginPath();
  bCtx.ellipse(w / 2 + 12, h - 136, 10, 7, 0.3, 0, Math.PI * 2);
  bCtx.fill();

  // Flower positions
  const flowers = [
    { x: w / 2, y: 80, size: 24, color: '#f48fb1' },
    { x: w / 2 - 42, y: 100, size: 20, color: '#e91e63' },
    { x: w / 2 + 42, y: 105, size: 20, color: '#f06292' },
    { x: w / 2 - 20, y: 65, size: 18, color: '#ec407a' },
    { x: w / 2 + 20, y: 68, size: 18, color: '#f48fb1' },
    { x: w / 2 - 58, y: 125, size: 16, color: '#ce93d8' },
    { x: w / 2 + 58, y: 122, size: 16, color: '#ba68c8' },
  ];

  // Stems
  bCtx.strokeStyle = '#4a7c59';
  bCtx.lineWidth = 2;
  flowers.forEach((fp, i) => {
    bCtx.beginPath();
    bCtx.moveTo(fp.x, fp.y + fp.size);
    bCtx.quadraticCurveTo(w / 2 + (Math.random() - 0.5) * 10, (fp.y + h - 160) / 2, w / 2, h - 160);
    bCtx.stroke();

    // Leaves
    if (i % 2 === 0) {
      const midY = (fp.y + fp.size + h - 160) / 2;
      bCtx.fillStyle = '#66bb6a';
      bCtx.save();
      bCtx.translate(w / 2 + (i % 3 === 0 ? -8 : 8), midY);
      bCtx.rotate(i % 3 === 0 ? 0.6 : -0.6);
      bCtx.beginPath();
      bCtx.ellipse(0, 0, 5, 12, 0, 0, Math.PI * 2);
      bCtx.fill();
      bCtx.restore();
    }
  });

  // Draw flowers
  flowers.forEach(fp => drawFlower(fp.x, fp.y, fp.size, fp.color));

  // Small accent flowers
  drawSmallFlower(w / 2 - 35, 88, 8, '#f8bbd0');
  drawSmallFlower(w / 2 + 35, 90, 8, '#ce93d8');
  drawSmallFlower(w / 2, 110, 7, '#fff');
  drawSmallFlower(w / 2 - 50, 115, 7, '#f8bbd0');
  drawSmallFlower(w / 2 + 50, 112, 7, '#ce93d8');
}

function drawFlower(cx, cy, size, color) {
  const petalCount = 6;
  for (let i = 0; i < petalCount; i++) {
    const angle = (i / petalCount) * Math.PI * 2;
    const px = cx + Math.cos(angle) * size * 0.5;
    const py = cy + Math.sin(angle) * size * 0.5;
    bCtx.fillStyle = color;
    bCtx.beginPath();
    bCtx.ellipse(px, py, size * 0.4, size * 0.25, angle, 0, Math.PI * 2);
    bCtx.fill();
  }
  const innerGrad = bCtx.createRadialGradient(cx, cy, 0, cx, cy, size * 0.2);
  innerGrad.addColorStop(0, '#fff9c4');
  innerGrad.addColorStop(1, '#ffd54f');
  bCtx.fillStyle = innerGrad;
  bCtx.beginPath();
  bCtx.arc(cx, cy, size * 0.18, 0, Math.PI * 2);
  bCtx.fill();
}

function drawSmallFlower(cx, cy, size, color) {
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(angle) * size * 0.45;
    const py = cy + Math.sin(angle) * size * 0.45;
    bCtx.fillStyle = color;
    bCtx.beginPath();
    bCtx.ellipse(px, py, size * 0.3, size * 0.18, angle, 0, Math.PI * 2);
    bCtx.fill();
  }
  bCtx.fillStyle = '#fff9c4';
  bCtx.beginPath();
  bCtx.arc(cx, cy, size * 0.15, 0, Math.PI * 2);
  bCtx.fill();
}

// Draw bouquet when visible
const bouquetObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      drawBouquet();
      bouquetObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

bouquetObserver.observe(bouquetCanvas);
