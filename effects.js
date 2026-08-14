// ===== BIRTHDAY EFFECTS =====

// ---- FLOATING BALLOONS & SPARKLES ----
function createDecorations() {
  const container = document.getElementById('decorations');
  if (!container) return;

  const balloonEmojis = ['🎈', '🎉', '🎊', '🎁', '🎂', '🧁', '🥳', '💜', '🩷', '⭐', '✨', '🪩'];

  // Create initial balloons
  function spawnBalloon() {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
    balloon.style.left = `${Math.random() * 100}%`;
    balloon.style.fontSize = `${1.2 + Math.random() * 1.8}rem`;
    balloon.style.animationDuration = `${8 + Math.random() * 12}s`;
    balloon.style.animationDelay = `${Math.random() * 2}s`;
    balloon.style.opacity = `${0.3 + Math.random() * 0.4}`;
    container.appendChild(balloon);

    // Remove after animation ends
    balloon.addEventListener('animationend', () => {
      balloon.remove();
    });
  }

  // Spawn initial batch
  for (let i = 0; i < 8; i++) {
    setTimeout(() => spawnBalloon(), i * 600);
  }

  // Keep spawning
  setInterval(() => {
    if (container.children.length < 12) {
      spawnBalloon();
    }
  }, 2500);

  // Create sparkles
  function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDuration = `${1.5 + Math.random() * 2}s`;
    sparkle.style.animationDelay = `${Math.random() * 3}s`;

    const colors = ['#a855f7', '#ec4899', '#f59e0b', '#22d3ee', '#22c55e'];
    sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
    sparkle.style.boxShadow = `0 0 6px ${sparkle.style.background}`;

    container.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 5000);
  }

  for (let i = 0; i < 15; i++) {
    setTimeout(() => createSparkle(), i * 400);
  }

  setInterval(() => {
    if (document.querySelectorAll('.sparkle').length < 20) {
      createSparkle();
    }
  }, 1500);
}

// ---- CONFETTI ----
const confettiCanvas = document.getElementById('confettiCanvas');
const confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
let confettiPieces = [];
let confettiAnimFrame = null;

function resizeConfettiCanvas() {
  if (!confettiCanvas) return;
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeConfettiCanvas);
resizeConfettiCanvas();

class ConfettiPiece {
  constructor() {
    this.x = Math.random() * confettiCanvas.width;
    this.y = -20 - Math.random() * confettiCanvas.height * 0.5;
    this.w = 6 + Math.random() * 8;
    this.h = 4 + Math.random() * 4;
    this.vx = (Math.random() - 0.5) * 4;
    this.vy = 2 + Math.random() * 4;
    this.angle = Math.random() * 360;
    this.angVel = (Math.random() - 0.5) * 8;
    this.opacity = 1;
    this.decay = 0.003 + Math.random() * 0.004;

    const palette = [
      '#a855f7', '#ec4899', '#f59e0b', '#22d3ee',
      '#22c55e', '#3b82f6', '#f97316', '#ef4444',
      '#8b5cf6', '#d946ef', '#facc15', '#fb923c',
    ];
    this.color = palette[Math.floor(Math.random() * palette.length)];

    // Shape: 0 = rect, 1 = circle, 2 = triangle
    this.shape = Math.floor(Math.random() * 3);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.08; // gravity
    this.vx *= 0.99;
    this.angle += this.angVel;
    this.opacity -= this.decay;
    return this.opacity > 0 && this.y < confettiCanvas.height + 20;
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    ctx.rotate((this.angle * Math.PI) / 180);
    ctx.fillStyle = this.color;

    if (this.shape === 0) {
      ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
    } else if (this.shape === 1) {
      ctx.beginPath();
      ctx.arc(0, 0, this.w / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -this.h / 2);
      ctx.lineTo(this.w / 2, this.h / 2);
      ctx.lineTo(-this.w / 2, this.h / 2);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }
}

function launchConfetti() {
  // Create burst of confetti
  for (let i = 0; i < 150; i++) {
    confettiPieces.push(new ConfettiPiece());
  }

  // Add another burst after a moment
  setTimeout(() => {
    for (let i = 0; i < 80; i++) {
      confettiPieces.push(new ConfettiPiece());
    }
  }, 600);

  setTimeout(() => {
    for (let i = 0; i < 50; i++) {
      confettiPieces.push(new ConfettiPiece());
    }
  }, 1200);

  if (!confettiAnimFrame) {
    animateConfetti();
  }
}

function animateConfetti() {
  if (!confettiCtx) return;

  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces = confettiPieces.filter(p => {
    const alive = p.update();
    if (alive) p.draw(confettiCtx);
    return alive;
  });

  if (confettiPieces.length > 0) {
    confettiAnimFrame = requestAnimationFrame(animateConfetti);
  } else {
    confettiAnimFrame = null;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

// ---- CURSOR SPARKLE TRAIL ----
function createCursorTrail() {
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.85) {
      const trail = document.createElement('div');
      trail.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        pointer-events: none;
        z-index: 999;
        background: ${['#a855f7', '#ec4899', '#f59e0b', '#22d3ee'][Math.floor(Math.random() * 4)]};
        box-shadow: 0 0 6px currentColor;
        animation: cursorTrail 0.8s ease-out forwards;
      `;
      document.body.appendChild(trail);
      setTimeout(() => trail.remove(), 800);
    }
  });

  // Add the keyframe once
  if (!document.getElementById('cursorTrailStyle')) {
    const style = document.createElement('style');
    style.id = 'cursorTrailStyle';
    style.textContent = `
      @keyframes cursorTrail {
        0% { opacity: 1; transform: scale(1) translateY(0); }
        100% { opacity: 0; transform: scale(0) translateY(-20px); }
      }
    `;
    document.head.appendChild(style);
  }
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  createDecorations();
  createCursorTrail();

  // Welcome confetti burst
  setTimeout(() => launchConfetti(), 800);
});
