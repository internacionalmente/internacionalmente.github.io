const Carousel = (() => {
  let currentAngle = 0;
  let autoRotate = true;
  let autoInterval;
  const ITEMS = 8;
  const ANGLE_STEP = 360 / ITEMS;
  const RADIUS = 320;

  function init() {
    const ring = document.getElementById('carousel-ring');
    if (!ring) return;
    ring.innerHTML = '';

    for (let i = 0; i < ITEMS; i++) {
      const item = document.createElement('div');
      item.className = 'carousel-item';
      const angle = i * ANGLE_STEP;
      const rad = (angle * Math.PI) / 180;
      const x = Math.sin(rad) * RADIUS;
      const z = -Math.cos(rad) * RADIUS;

      const placeholder = document.createElement('div');
      placeholder.className = 'photo-placeholder';
      placeholder.style.backgroundImage = `url('assets/photos/${String(i + 1).padStart(2, '0')}.jpeg')`;
      placeholder.style.backgroundColor = `hsl(${i * 45}, 20%, 12%)`;

      item.appendChild(placeholder);
      item.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${-angle}deg)`;
      ring.appendChild(item);
    }

    ring.style.transform = `rotateY(${currentAngle}deg)`;

    const nextBtn = document.getElementById('carousel-next');
    const prevBtn = document.getElementById('carousel-prev');
    if (nextBtn) nextBtn.addEventListener('click', () => rotate(-ANGLE_STEP));
    if (prevBtn) prevBtn.addEventListener('click', () => rotate(ANGLE_STEP));

    const scene = document.querySelector('.carousel-scene');
    if (scene) {
      scene.addEventListener('mouseenter', () => stopAuto());
      scene.addEventListener('mouseleave', () => startAuto());
    }

    startAuto();

    const ringStyle = ring.style;
    let isDragging = false;
    let startX = 0;
    let dragAngle = 0;

    document.addEventListener('mousedown', (e) => {
      if (!e.target.closest('.carousel-scene')) return;
      isDragging = true;
      startX = e.clientX;
      dragAngle = currentAngle;
      stopAuto();
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const delta = (e.clientX - startX) * 0.3;
      currentAngle = dragAngle + delta;
      ring.style.transform = `rotateY(${currentAngle}deg)`;
      updateCounter();
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        snapToNearest();
        startAuto();
      }
    });

    updateCounter();
  }

  function rotate(angle) {
    currentAngle += angle;
    const ring = document.getElementById('carousel-ring');
    if (ring) ring.style.transform = `rotateY(${currentAngle}deg)`;
    updateCounter();
  }

  function snapToNearest() {
    const remainder = currentAngle % ANGLE_STEP;
    const snap = remainder > ANGLE_STEP / 2 ? ANGLE_STEP : 0;
    currentAngle = currentAngle - remainder + snap;
    const ring = document.getElementById('carousel-ring');
    if (ring) ring.style.transform = `rotateY(${currentAngle}deg)`;
    updateCounter();
  }

  function updateCounter() {
    const counter = document.getElementById('carousel-counter');
    if (!counter) return;
    let idx = Math.round((-currentAngle % 360) / ANGLE_STEP);
    while (idx < 0) idx += ITEMS;
    const active = (idx % ITEMS) + 1;
    counter.textContent = `${active} / ${ITEMS}`;

    document.querySelectorAll('.carousel-item').forEach((item, i) => {
      item.classList.toggle('active', i === (idx % ITEMS));
    });
  }

  function startAuto() {
    if (autoRotate) return;
    autoRotate = true;
    autoInterval = setInterval(() => {
      rotate(-ANGLE_STEP * 0.05);
    }, 50);
  }

  function stopAuto() {
    autoRotate = false;
    if (autoInterval) clearInterval(autoInterval);
  }

  return { init, destroy: stopAuto };
})();
