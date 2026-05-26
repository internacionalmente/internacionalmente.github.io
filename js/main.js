(function() {
  'use strict';

  const SECRET_CODE = '250524';
  let codeEntry = [];
  let attempts = 0;
  let isUnlocked = false;
  let isMusicPlaying = false;
  let musicStarted = false;

  /* ===================== LOCK SCREEN ===================== */
  function initLockScreen() {
    const numpadBtns = document.querySelectorAll('.numpad-btn');
    const dots = document.querySelectorAll('.code-dots span');
    const errorMsg = document.getElementById('error-msg');

    numpadBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (isUnlocked) return;
        const val = btn.dataset.value;

        if (val === 'clear') {
          codeEntry = [];
          updateDots();
          errorMsg.classList.remove('show');
          return;
        }

        if (val === 'back') {
          codeEntry.pop();
          updateDots();
          errorMsg.classList.remove('show');
          return;
        }

        if (codeEntry.length >= 6) return;

        codeEntry.push(val);
        updateDots();

        if (codeEntry.length === 6) {
          checkCode();
        }
      });
    });

    function updateDots() {
      dots.forEach((dot, i) => {
        dot.classList.toggle('filled', i < codeEntry.length);
        dot.classList.remove('wrong');
      });
    }

    function checkCode() {
      const entered = codeEntry.join('');
      if (entered === SECRET_CODE) {
        isUnlocked = true;
        errorMsg.classList.remove('show');
        unlockScreen();
      } else {
        attempts++;
        dots.forEach(dot => dot.classList.add('wrong'));
        errorMsg.textContent = attempts >= 3
          ? '¿Segura que es la fecha correcta, mi amor? 😅'
          : 'Código incorrecto. Intenta de nuevo.';
        errorMsg.classList.add('show');
        setTimeout(() => {
          codeEntry = [];
          updateDots();
        }, 600);
      }
    }
  }

  function unlockScreen() {
    const lockScreen = document.getElementById('lock-screen');
    lockScreen.classList.add('unlocked');
    setTimeout(() => {
      lockScreen.style.display = 'none';
      document.body.style.overflow = '';
      Galaxy.init();
      setTimeout(() => startMusic(), 1000);
    }, 1500);
  }

  /* ===================== MUSIC ===================== */
  function initMusic() {
    const btn = document.getElementById('music-btn');
    if (!btn) return;

    btn.addEventListener('click', toggleMusic);
  }

  function startMusic() {
    if (musicStarted) return;
    musicStarted = true;
    toggleMusic();
  }

  function toggleMusic() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-btn');
    if (!audio) return;

    if (isMusicPlaying) {
      audio.pause();
      btn.classList.remove('playing');
      isMusicPlaying = false;
    } else {
      audio.play().catch(() => {});
      btn.classList.add('playing');
      isMusicPlaying = true;
    }
  }

  /* ===================== TYPEWRITER ===================== */
  function initTypewriter() {
    const container = document.getElementById('letter-body');
    if (!container) return;

    const letterContent = [
      { type: 'text', content: 'Hoy cumplimos dos años. Dos años desde que decidimos caminar juntos, y mira todo lo que hemos construido. Cada momento a tu lado ha sido un regalo que atesoro en lo más profundo de mi corazón.' },
      { type: 'text', content: '' },
      { type: 'song', content: 'Una flor dura un verano, un verano son tres meses. Doce meses tiene un año, ¿puede un año ser tan breve? Como es breve el diccionario para definir quien eres.' },
      { type: 'text', content: '' },
      { type: 'text', content: 'Recuerdo cuando empezó todo. Sin buscarlo, sin forzarlo, la vida puso en mi camino a la persona más maravillosa que he conocido. Y desde entonces, cada día ha sido mejor que el anterior.' },
      { type: 'text', content: '' },
      { type: 'song', content: 'Un te quiero no es te amo, un te amo no es tan fuerte. Si no es fuerte lo que sientes, si es que sientes que has amado con el cuerpo y con la mente, como yo te amo.' },
      { type: 'text', content: '' },
      { type: 'song', content: 'Salir al mundo es como caminar en medio de una guerra, pero a tu lado todo es más seguro porque encuentro paz.' },
      { type: 'text', content: '' },
      { type: 'text', content: 'Gracias por tu paciencia, por tu cariño, por tu forma de estar presente incluso en los días difíciles. Gracias por enseñarme tantas cosas, por crecer conmigo, por ser mi compañera en esta aventura llamada vida.' },
      { type: 'text', content: '' },
      { type: 'text', content: 'Retomando todo lo anterior, solo quiero decirte que mi querer por ti es muy grande. Gracias por estos dos años, por cada momento bonito, por tu paciencia, tu cariño y tu compañía. El presente a tu lado es bonito y valioso para mí, y espero que sigamos creando muchos más recuerdos juntos.' },
      { type: 'text', content: '' },
      { type: 'song', content: 'Yo quiero estar contigo el resto de mi vida, que podamos estar juntos hasta el final. Poderme despertar con tu sonrisa, es mi alegría, día tras día.' },
      { type: 'text', content: '' },
      { type: 'text', content: 'Te amo, Mayerlis. Hoy, mañana y siempre.' },
    ];

    typeWrite(container, letterContent, 0, 0);
  }

  function typeWrite(container, content, lineIdx, charIdx) {
    if (lineIdx >= content.length) {
      const footer = document.getElementById('letter-footer');
      if (footer) {
        footer.style.display = 'block';
        footer.classList.add('fade-in-scale');
      }
      return;
    }

    const line = content[lineIdx];
    const el = document.createElement('div');

    if (line.type === 'song') {
      el.className = 'song-line';
    }

    container.appendChild(el);

    if (!line.content) {
      el.innerHTML = '<br>';
      setTimeout(() => typeWrite(container, content, lineIdx + 1, 0), 150);
      return;
    }

    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    el.appendChild(cursor);

    const text = line.content;
    let i = 0;

    function typeChar() {
      if (i < text.length) {
        el.insertBefore(document.createTextNode(text[i]), cursor);
        i++;
        const delay = text[i - 1] === '.' || text[i - 1] === ',' || text[i - 1] === '?' || text[i - 1] === '!' ? 60 :
                      text[i - 1] === ' ' ? 30 : 25;
        setTimeout(typeChar, delay);
      } else {
        el.removeChild(cursor);
        const nextDelay = line.type === 'song' ? 1200 : 400;
        setTimeout(() => typeWrite(container, content, lineIdx + 1, 0), nextDelay);
      }
    }

    typeChar();
  }

  /* ===================== COUNTDOWN ===================== */
  function initCountdown() {
    const nextAnniversary = new Date(2027, 4, 25); // May 25, 2027
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');

    function update() {
      const now = new Date();
      const diff = nextAnniversary - now;

      if (diff <= 0) {
        if (daysEl) daysEl.textContent = '00';
        if (hoursEl) hoursEl.textContent = '00';
        if (minsEl) minsEl.textContent = '00';
        if (secsEl) secsEl.textContent = '00';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
      if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  }

  /* ===================== SCROLL OBSERVER ===================== */
  function initScrollReveal() {
    const sections = document.querySelectorAll('#carousel, #reasons, #letter, #final');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.id === 'final') {
            Confetti.burst(100);
          }
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(s => observer.observe(s));
  }

  /* ===================== INIT ===================== */
  document.addEventListener('DOMContentLoaded', () => {
    document.body.style.overflow = 'hidden';
    initLockScreen();
    initMusic();
    Timeline.init();
    Carousel.init();
    Confetti.init();
    initTypewriter();
    initCountdown();
    initScrollReveal();
  });
})();
