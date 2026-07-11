const letterText = `Mi amada Emeli❤️,

Hoy se celebra el día en que naciste, pero yo lo hago diferente, yo celebro la dicha de que existas para mi, la dicha de haberte conocido y la oportunidad de poder caminar una parte de mi vida a tu lado.

 A veces pienso en lo mucho que ha cambiado mi vida desde que llegaste, y me doy cuenta de que Dios fue muy bueno conmigo al permitirme conocerte.

No eres perfecta, y yo tampoco lo soy, pero aun así encuentro en ti una mujer que admiro, amo, deseo, adoro profundamente. Admiro tu corazón, tu manera de querer agradar a Dios, tu sensibilidad, tu ternura y la paz que transmites sin siquiera darte cuenta. Gracias por inspirarme tantas veces a querer ser un mejor hombre.

Siempre quiero que recuerdes que eres una mujer increíble. Mucho más fuerte de lo que crees, mucho más hermosa de lo que ves frente al espejo y mucho más inteligente de lo que aveces piensas. Nunca permitas que nadie, te haga dudar de tu valor. Aveces te reclamo que te enojas mucho pero  quien soy yo sin ti? sin tus malos ratos, sin tus berrinches...

Gracias por cada beso, por cada abrazo, por cada conversación y por cada momento que hemos vivido. Cada recuerdo contigo ocupa un lugar muy especial en mi corazón, y espero que este sea solo uno de los muchos cumpleaños que Dios nos permita celebrar.

Mi deseo para este nuevo año de tu vida es que Dios siga guiando cada uno de tus pasos, que cuide tu corazón, que haga realidad los sueños que ha puesto en él y que nunca deje de recordarte cuánto te amo.

Y, aunque intento demostrarlo cada día, hoy quiero decírtelo una vez más; te amo. No solo por la mujer que eres hoy, sino también por la mujer en la que cada día te estás convirtiendo.

Feliz cumpleaños mi princesa.

Con todo mi amor,

Yender ❤️
`;

const favoriteItems = [
  '❤️ Amo tu amor por Dios y el deseo que tienes de agradarle, incluso cuando eso significa tomar decisiones difíciles.',
  '❤️ Amo la paz que siento cuando estoy contigo.',
  '❤️ Amo que me inspires a querer ser un mejor hombre.',
  '❤️ Amo tu sonrisa; tiene la capacidad de alegrar incluso mis días más pesados.',
  '❤️ Amo tus ojitos; podría perderme en ellos por horas.',
  '❤️ Amo la forma en que te preocupas por hacer lo correcto.',
  '❤️ Amo que tengas sueños y quieras construir una vida conmigo.',
  '❤️ Amo tu detallismo, incluso en los pequeños detalles.',
  '❤️ Amo tu risa, porque cada vez que la escucho e doy cuenta que elegi una loca.',
  '❤️ Amo que, aun cuando hemos pasado momentos difíciles, siempre hayas buscado poner a Dios primero.',
  '❤️ Amo que me recuerdes que el amor también requiere paciencia.',
  '❤️ Amo la tranquilidad que siento cuando me abrazas.',
  '❤️ Amo la manera en que haces que los momentos más simples se vuelvan divertidos.',
  '❤️ Amo que seas sensible; eso dice mucho del tamaño de tu corazón.',
  '❤️ Amo que me amas.',
  '❤️ Amo cómo, sin darte cuenta, has cambiado mi vida.',
  '❤️ Amo que, desde que llegaste, mi corazón encontró un lugar donde sentirse en casa.',
  '❤️ Amo que seas tú. Porque no hay nadie más en el mundo con tu forma de amar, de enojarse y de hacerme sentir.'
];

const timelineItems = [
  ['Nos conocimos', 'El inicio de una historia que no sabiamos si iba a funcionar'],
  ['Primera salida', 'Dos locos que se atrevieron a conocerse sin saber que eramos el uno para el otro'],
  ['Primer abrazo', 'Un instante breve que parecía anunciar algo más eterno.'],
  ['Primer beso', 'El momento en que nuestras almas se conectaron (y fue debajo de la lluvia)'],
  ['Primer “Te amo”', 'Una frase sencilla que cambió todo.'],
  ['Primer cumpleaños', 'La primera vez en que celebramos algo tan tuyo y tan nuestro, tan para siempre.'],
  ['Hoy', 'Y aquí estamos, sin saber todas las historias que se esccribiran en nestros cuadernos']
];

const affirmations = [
  'Hay algo que quiero que nunca olvides.',
  'Eres suficiente.',
  'Eres hermosa.',
  'Eres profundamente amada por mi.'
];

const startButton = document.getElementById('startButton');
const audioButton = document.getElementById('audioButton');
const audio = document.getElementById('birthdayAudio');
const envelopeButton = document.getElementById('envelopeButton');
const typewriter = document.getElementById('typewriter');
const favoritesGrid = document.getElementById('favoritesGrid');
const timeline = document.getElementById('timeline');
const affirmationPhrase = document.getElementById('affirmationPhrase');
const surpriseButton = document.getElementById('surpriseButton');
const finalMessage = document.getElementById('finalMessage');
const giftMessage = document.getElementById('giftMessage');
const giftRiddle = document.getElementById('giftRiddle');
const giftSurprise = document.getElementById('giftSurprise');
const giftCards = document.querySelectorAll('.gift-card');
const memoryGame = document.getElementById('memoryGame');
const memoryGameMessage = document.getElementById('memoryGameMessage');
const scrollProgress = document.getElementById('scrollProgress');
const cursorGlow = document.getElementById('cursorGlow');
const particleLayer = document.getElementById('particleLayer');
const petalLayer = document.getElementById('petalLayer');
const secretBadge = document.getElementById('secretBadge');
const cinematicSections = document.querySelectorAll('.section:not(.hero)');

function revealOnScroll() {
  const elements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  elements.forEach((element) => observer.observe(element));
}

const secretMessages = [
  'Si estas en esta parte, significa que yo te amo mas.',
  'Tu existencia ha hecho que mi vida sea más especial, más bella y más llena de sentido.',
  'Gracias por ser el lugar donde mi corazón siempre quiere estar.',
  'Y aunque el camino sea dificil, siempre querré que seas tú la razón de mis mejores momentos.'
];

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  if (scrollTop > window.innerHeight * 0.75) {
    secretBadge.classList.add('show');
  } else {
    secretBadge.classList.remove('show');
  }

  const index = Math.min(secretMessages.length - 1, Math.floor(progress / 25));
  secretBadge.querySelector('p').textContent = secretMessages[index];
}

function animateCursor() {
  document.addEventListener('mousemove', (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

function animateSectionsOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.15 });

  cinematicSections.forEach((section) => observer.observe(section));
}

function createParticles() {
  const ctx = particleLayer.getContext('2d');
  const particles = [];
  const width = particleLayer.width = particleLayer.offsetWidth;
  const height = particleLayer.height = particleLayer.offsetHeight;

  for (let i = 0; i < 56; i += 1) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.6,
      speedX: (Math.random() - 0.5) * 0.25,
      speedY: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.15
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      if (particle.x < 0 || particle.x > width) particle.speedX *= -1;
      if (particle.y < 0 || particle.y > height) particle.speedY *= -1;

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${particle.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  draw();
}

function createPetals() {
  const count = 70;
  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--rotate', `${Math.random() * 360}deg`);
    petal.style.setProperty('--drift', `${(Math.random() - 0.5) * 220}px`);
    petal.style.animationDuration = `${Math.random() * 4 + 5}s`;
    petal.style.animationDelay = `${Math.random() * 2}s`;
    petalLayer.appendChild(petal);
  }
}

function typeLetter() {
  let index = 0;
  const text = letterText;
  const speed = 24;
  typewriter.innerHTML = '';

  function tick() {
    if (index < text.length) {
      typewriter.innerHTML += text[index];
      index += 1;
      setTimeout(tick, speed);
    }
  }

  tick();
}

function renderFavorites() {
  favoritesGrid.innerHTML = favoriteItems
    .map((item, index) => `
      <article class="favorite-card reveal" style="transition-delay:${index * 35}ms">
        <span>${item}</span>
      </article>
    `)
    .join('');

  requestAnimationFrame(() => {
    const cards = favoritesGrid.querySelectorAll('.favorite-card');
    cards.forEach((card) => card.classList.add('show'));
  });
}

function renderTimeline() {
  timeline.innerHTML = timelineItems
    .map(
      ([title, detail], index) => `
        <article class="timeline-item reveal" style="transition-delay:${index * 60}ms">
          <div class="timeline-item__year">${title}</div>
          <div>${detail}</div>
        </article>
      `
    )
    .join('');

  requestAnimationFrame(() => {
    const items = timeline.querySelectorAll('.timeline-item');
    items.forEach((item) => item.classList.add('show'));
  });
}

function showAffirmations() {
  let index = 0;
  affirmationPhrase.classList.remove('show');

  function tick() {
    affirmationPhrase.textContent = affirmations[index];
    affirmationPhrase.classList.add('show');
    setTimeout(() => {
      affirmationPhrase.classList.remove('show');
      index = (index + 1) % affirmations.length;
      setTimeout(tick, 400);
    }, 1800);
  }

  tick();
}

function handleEnvelope() {
  envelopeButton.classList.add('open');
  setTimeout(() => {
    document.getElementById('letterSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.querySelector('.letter-card').classList.add('show');
    typeLetter();
  }, 700);
}

function toggleAudio() {
  if (audio.paused) {
    audio.play().catch(() => {
      audioButton.textContent = 'Música lista para usar';
    });
    audioButton.innerHTML = '<span class="audio-btn__icon">⏸</span><span>Pausar música</span>';
  } else {
    audio.pause();
    audioButton.innerHTML = '<span class="audio-btn__icon">♫</span><span>Reanudar canción</span>';
  }
}

function scrollToSection(targetId) {
  const target = document.getElementById(targetId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function handleGiftClick(event) {
  const card = event.currentTarget;
  const giftNumber = Number(card.dataset.gift);

  giftCards.forEach((gift) => {
    gift.classList.remove('is-open', 'is-wrong');
  });

  if (giftNumber === 3) {
    card.classList.add('is-open');
    giftMessage.textContent = 'Lo encontraste. El regalo es un cocotazo. Na, mentira.';
    giftRiddle.textContent = 'Abracadabra';
    giftSurprise.classList.add('show');
  } else {
    card.classList.add('is-wrong');
    giftSurprise.classList.remove('show');
    setTimeout(() => {
      card.classList.remove('is-wrong');
    }, 650);

    if (giftNumber === 1) {
      giftMessage.textContent = 'No, cacona, ese no es el correcto. Intenta de nuevo.';
      giftRiddle.textContent = 'Ese esta vacio pero como no soy malo te dare otra oportunidad';
    } else {
      giftMessage.textContent = 'A pue e adivinando que ella ta';
      giftRiddle.textContent = 'Te salvas que es tu cumple años, intenta de nuevo';
    }
  }
}

function renderMemoryGame() {
  const cards = [
    { id: 1, icon: '💖', label: 'Amor' },
    { id: 2, icon: '🌹', label: 'Flor' },
    { id: 3, icon: '✨', label: 'Luz' },
    { id: 1, icon: '💖', label: 'Amor' },
    { id: 2, icon: '🌹', label: 'Flor' },
    { id: 3, icon: '✨', label: 'Luz' }
  ];

  const shuffled = [...cards].sort(() => Math.random() - 0.5);
  memoryGame.innerHTML = shuffled
    .map(
      (card) => `
        <button class="memory-card" data-pair="${card.id}" type="button">
          <span class="memory-card__inner">
            <span class="memory-card__face memory-card__face--front">?</span>
            <span class="memory-card__face memory-card__face--back">
              <span class="memory-card__icon">${card.icon}</span>
              <span>${card.label}</span>
            </span>
          </span>
        </button>
      `
    )
    .join('');

  const memoryCards = memoryGame.querySelectorAll('.memory-card');
  let flippedCards = [];
  let matchedPairs = 0;

  memoryCards.forEach((card) => {
    card.addEventListener('click', () => {
      if (card.classList.contains('is-flipped') || card.classList.contains('is-matched') || flippedCards.length === 2) {
        return;
      }

      card.classList.add('is-flipped');
      flippedCards.push(card);

      if (flippedCards.length === 2) {
        const [first, second] = flippedCards;
        if (first.dataset.pair === second.dataset.pair) {
          first.classList.add('is-matched');
          second.classList.add('is-matched');
          matchedPairs += 1;
          memoryGameMessage.textContent = 'Muy bien, Caco grande, sigue asi.';
          flippedCards = [];

          if (matchedPairs === 3) {
            memoryGameMessage.textContent = 'Lo lograste. Te dare un beso de 1 hora.';
          }
        } else {
          memoryGameMessage.textContent = 'Vaya vaya, quien lo diria.';
          setTimeout(() => {
            first.classList.remove('is-flipped');
            second.classList.remove('is-flipped');
            flippedCards = [];
          }, 800);
        }
      }
    });
  });
}

function prepareGalleryImages() {
  const images = document.querySelectorAll('.gallery-slide img, .portrait-section img');
  images.forEach((img) => {
    const src = img.getAttribute('src');
    if (src && !src.startsWith('data:image')) {
      img.setAttribute('src', new URL(src, window.location.href).href);
    }
    img.onerror = function () {
      this.onerror = null;
      this.setAttribute('src', 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"%3E%3Crect width="1200" height="800" fill="%2309090b"/%3E%3Crect x="40" y="40" width="1120" height="720" rx="40" fill="url(%23g)"/%3E%3Cdefs%3E%3ClinearGradient id="g" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" stop-color="%23ff5c8a"/%3E%3Cstop offset="100%25" stop-color="%23d8b25f"/%3E%3C/linearGradient%3E%3C/defs%3E%3Ctext x="600" y="420" text-anchor="middle" font-size="56" fill="white" font-family="Segoe UI, sans-serif"%3EImagen%3C/text%3E%3C/svg%3E');
    };
  });
}

startButton.addEventListener('click', () => scrollToSection('letterScene'));
surpriseButton.addEventListener('click', () => {
  finalMessage.classList.add('show');
  surpriseButton.style.opacity = '0';
});
envelopeButton.addEventListener('click', handleEnvelope);
audioButton.addEventListener('click', toggleAudio);
giftCards.forEach((card) => card.addEventListener('click', handleGiftClick));
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', () => {
  const ctx = particleLayer.getContext('2d');
  particleLayer.width = particleLayer.offsetWidth;
  particleLayer.height = particleLayer.offsetHeight;
  ctx.clearRect(0, 0, particleLayer.width, particleLayer.height);
});

window.addEventListener('load', () => {
  revealOnScroll();
  animateSectionsOnScroll();
  prepareGalleryImages();
  renderMemoryGame();
  renderFavorites();
  renderTimeline();
  createParticles();
  createPetals();
  showAffirmations();
  animateCursor();
  updateScrollProgress();

  document.querySelectorAll('.section:not(.hero)').forEach((section) => {
    section.classList.add('is-visible');
  });

  document.querySelectorAll('.reveal, .gallery-slide, .timeline-item, .favorite-card').forEach((element) => {
    element.classList.add('show');
  });
});
