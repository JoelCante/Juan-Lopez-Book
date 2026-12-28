// Header translúcido al hacer scroll.
// Dos umbrales distintos para que no vibre en el punto de activación.
const header = document.querySelector('.site-header');

function updateHeader() {
  if (!header) return;

  if (window.scrollY > 60) {
    header.classList.add('active-site-header');
  } else if (window.scrollY < 10) {
    header.classList.remove('active-site-header');
  }
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// Menú móvil deslizable.
const mobileMenu = document.querySelector('.mobile-menu');
const menuButton = document.querySelector('.menu-button button');
const menuClose = document.querySelector('.menu-close button');

function toggleMenu(open) {
  if (!mobileMenu) return;

  mobileMenu.classList.toggle('open', open);

  if (menuButton) {
    menuButton.setAttribute('aria-expanded', String(open));
  }
}

if (menuButton) {
  menuButton.addEventListener('click', () => toggleMenu(true));
}

if (menuClose) {
  menuClose.addEventListener('click', () => toggleMenu(false));
}

if (mobileMenu) {
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    toggleMenu(false);
  }
});


// aqui para bloquear el clic derecho y el arrastre sobre las fotos.
document.querySelectorAll('img').forEach((img) => {
  img.addEventListener('contextmenu', (event) => event.preventDefault());
  img.setAttribute('draggable', 'false');
});


///abrir y cerrar la ventana modal
const modalSection = document.querySelector('.modal-section');

if (modalSection) {
  const modalTrack = modalSection.querySelector('.slider-track');
  const pagination = modalSection.querySelector('.pagination');
  let modalCurrent = 0;

  function goToSlide(index) {
    const total = modalTrack.children.length;
    modalCurrent = (index + total) % total;
    modalTrack.style.transform = `translateX(-${modalCurrent * 100}%)`;
    pagination.textContent = `${modalCurrent + 1}/${total}`;
  }

  function openModal(projectIndex) {
    const project = projects[projectIndex];

    modalSection.querySelector('.project-title h2').textContent = project.title;

    const meta = modalSection.querySelectorAll('.hero-categories li');
    meta[0].textContent = project.category;
    meta[2].textContent = project.location;
    meta[4].textContent = project.date;

    const paragraphs = modalSection.querySelectorAll('.project-description p');
    paragraphs[0].textContent = project.description[0];
    paragraphs[1].textContent = project.description[1];

    modalTrack.innerHTML = project.images.map((src, i) => `
      <figure class="gallery-item-slide">
        <img src="${src}" alt="Fotografía ${i + 1} de ${project.title}">
      </figure>
    `).join('');

    goToSlide(0);
    modalSection.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    modalSection.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      openModal(Number(item.dataset.project));
    });
  });

  modalSection.querySelector('.modal-close')
    .addEventListener('click', closeModal);

  modalSection.querySelector('.left-nav')
    .addEventListener('click', () => goToSlide(modalCurrent - 1));
  modalSection.querySelector('.right-nav')
    .addEventListener('click', () => goToSlide(modalCurrent + 1));

  let touchStartX = 0;

  modalTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  modalTrack.addEventListener('touchend', (e) => {
    const distance = e.changedTouches[0].clientX - touchStartX;
    if (distance > 50) goToSlide(modalCurrent - 1);
    if (distance < -50) goToSlide(modalCurrent + 1);
  }, { passive: true });

  document.addEventListener('keydown', (event) => {
    if (!modalSection.classList.contains('open')) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') goToSlide(modalCurrent - 1);
    if (event.key === 'ArrowRight') goToSlide(modalCurrent + 1);
  });
}



const projects = [
  {
    title: 'Fotografías',
    category: 'Moda',
    location: 'Madrid',
    date: '2026',
    description: ['Una sesión de retrato pensada para capturar la esencia de cada persona con naturalidad, buena luz y un ambiente de confianza. Cada imagen busca ir más allá de la pose: mostrar carácter, emoción y esa parte auténtica que nos hace únicos. El resultado es una serie de fotografías honestas y cuidadas en cada detalle, ideales para contar quién eres sin necesidad de palabras.', 'Una sesión de retrato pensada para capturar la esencia de cada persona con naturalidad, buena luz y un ambiente de confianza. Cada imagen busca ir más allá de la pose: mostrar carácter, emoción y esa parte auténtica que nos hace únicos. El resultado es una serie de fotografías honestas y cuidadas en cada detalle, ideales para contar quién eres sin necesidad de palabras.'],
    images: ['images/gallery/proyecto-1/img1.jpg', 'images/gallery/proyecto-1/img2.jpg', 'images/gallery/proyecto-1/img3.jpg','images/gallery/proyecto-1/img4.jpg']
  },
  {
    title: 'Sesión 02',
    category: 'Retrato',
    location: 'Ubicación',
    date: 'Fecha',
    description: ['Primer párrafo...', 'Segundo párrafo...'],
    images: ['images/gallery/img2.jpg', 'images/gallery/img3.jpg', 'images/gallery/img4.jpg']
  },
  {
    title: 'Sesión 03',
    category: 'Eventos',
    location: 'Ubicación',
    date: 'Fecha',
    description: ['Primer párrafo...', 'Segundo párrafo...'],
    images: ['images/gallery/img3.jpg', 'images/gallery/image.png', 'images/gallery/image.png']
  },
  {
    title: 'Sesión 04',
    category: 'Corporativa',
    location: 'Ubicación',
    date: 'Fecha',
    description: ['Primer párrafo...', 'Segundo párrafo...'],
    images: ['images/gallery/img4.jpg', 'images/gallery/image.png', 'images/gallery/image.png']
  },
  {
    title: 'Sesión 05',
    category: 'Moda',
    location: 'Ubicación',
    date: 'Fecha',
    description: ['Primer párrafo...', 'Segundo párrafo...'],
    images: ['images/gallery/img5.jpeg', 'images/gallery/image.png', 'images/gallery/image.png']
  }
];

document.querySelectorAll('.gallery-item').forEach((item) => {
  const project = projects[Number(item.dataset.project)];

  item.querySelector('.gallery-session').textContent = project.title;
  item.querySelector('.gallery-category').textContent = project.category;
});

const description = document.querySelector('.project-description');

function checkDescriptionFade() {
  if (window.innerWidth <= 900) {
    description.style.maskImage = 'none';
    description.style.webkitMaskImage = 'none';
    return;
  }
  const hasOverflow = description.scrollHeight > description.clientHeight;
  const atBottom = description.scrollTop + description.clientHeight >= description.scrollHeight - 5;

  description.style.maskImage = hasOverflow && !atBottom
    ? 'linear-gradient(to bottom, black 75%, transparent 100%)'
    : 'none';
  description.style.webkitMaskImage = description.style.maskImage;
}

if (description) {
  description.addEventListener('scroll', checkDescriptionFade);
}

////// animaciones 
// Aparición al hacer scroll
const elementosReveal = document.querySelectorAll('.reveal, .gallery-item');

if (elementosReveal.length > 0) {
  document.body.classList.add('js-reveal');

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });

  elementosReveal.forEach((elemento) => observador.observe(elemento));
}
