const Timeline = (() => {
  let observer;

  function init() {
    const items = document.querySelectorAll('.timeline-item');
    if (!items.length) return;

    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    items.forEach((item, index) => {
      item.style.transitionDelay = `${index * 0.1}s`;
      observer.observe(item);
    });
  }

  function destroy() {
    if (observer) observer.disconnect();
  }

  return { init, destroy };
})();
