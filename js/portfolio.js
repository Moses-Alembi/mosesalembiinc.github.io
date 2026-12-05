(() => {
  const sidebar = document.getElementById('site-sidebar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navigationLinks = [...document.querySelectorAll('.side-nav a')];
  const typed = document.querySelector('.typed-role');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  menuToggle.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });

  navigationLinks.forEach((link) => link.addEventListener('click', () => {
    sidebar.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }));

  const sections = [...document.querySelectorAll('main section[id]')];
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((link) => {
        const active = link.getAttribute('href') === '#' + entry.target.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));

  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
  } else {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
  }

  document.getElementById('year').textContent = new Date().getFullYear();

  if (typed && !reduceMotion) {
    const phrases = ['a Communications Professional', 'a Creative Producer', 'a Digital Systems Professional'];
    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let deleting = true;
    const type = () => {
      const phrase = phrases[phraseIndex];
      if (deleting) {
        characterIndex -= 1;
        typed.textContent = phrase.slice(0, Math.max(0, characterIndex));
        if (characterIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(type, 350);
          return;
        }
      } else {
        characterIndex += 1;
        typed.textContent = phrases[phraseIndex].slice(0, characterIndex);
        if (characterIndex >= phrases[phraseIndex].length) {
          deleting = true;
          window.setTimeout(type, 1700);
          return;
        }
      }
      window.setTimeout(type, deleting ? 28 : 45);
    };
    window.setTimeout(type, 1800);
  }
})();
