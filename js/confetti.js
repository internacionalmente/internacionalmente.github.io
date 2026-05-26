const Confetti = (() => {
  let canvas, ctx;
  let particles = [];
  let hearts = [];
  let animationId;
  let isActive = false;

  function init() {
    canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
  }

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function burst(count = 80) {
    if (!ctx) init();
    if (!ctx) return;
    isActive = true;

    for (let i = 0; i < count; i++) {
      const isHeart = Math.random() < 0.35;
      if (isHeart) {
        hearts.push(createHeart());
      } else {
        particles.push(createParticle());
      }
    }

    if (!animationId) animate();
  }

  function createParticle() {
    return {
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 14 - 4,
      size: Math.random() * 8 + 4,
      color: `hsl(${Math.random() * 40 + 15}, 70%, ${Math.random() * 30 + 50}%)`,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      life: 1,
      gravity: 0.25 + Math.random() * 0.1,
      wobble: Math.random() * 0.05,
    };
  }

  function createHeart() {
    return {
      x: canvas.width / 2 + (Math.random() - 0.5) * 150,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 8,
      vy: -Math.random() * 10 - 3,
      size: Math.random() * 12 + 8,
      color: `hsl(${Math.random() * 20 + 340}, 70%, ${Math.random() * 20 + 55}%)`,
      life: 1,
      gravity: 0.2,
      wobble: Math.random() * 0.03 + 0.02,
    };
  }

  function animate() {
    if (!ctx || !canvas) return;
    animationId = requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;

    particles = particles.filter(p => {
      p.vy += p.gravity;
      p.x += p.vx + Math.sin(p.y * p.wobble) * 1.5;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.life -= 0.008;

      if (p.life <= 0 || p.y > canvas.height + 50) return false;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
      return true;
    });

    hearts = hearts.filter(h => {
      h.vy += h.gravity;
      h.x += h.vx + Math.sin(h.y * h.wobble) * 0.8;
      h.y += h.vy;
      h.life -= 0.01;

      if (h.life <= 0 || h.y > canvas.height + 50) return false;

      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.globalAlpha = Math.max(0, h.life);
      drawHeart(ctx, 0, 0, h.size, h.color);
      ctx.restore();
      return true;
    });

    if (particles.length === 0 && hearts.length === 0) {
      isActive = false;
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  function drawHeart(ctx, x, y, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.3);
    ctx.bezierCurveTo(
      x - size * 0.6, y - size * 0.3,
      x - size * 0.4, y - size * 0.8,
      x, y - size * 0.4
    );
    ctx.bezierCurveTo(
      x + size * 0.4, y - size * 0.8,
      x + size * 0.6, y - size * 0.3,
      x, y + size * 0.3
    );
    ctx.fill();
  }

  function destroy() {
    if (animationId) cancelAnimationFrame(animationId);
    particles = [];
    hearts = [];
    isActive = false;
    window.removeEventListener('resize', resize);
  }

  return { init, burst, destroy };
})();
