(function () {
  const currentYearEl = document.getElementById('currentYear');
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  const activePage = document.body.dataset.page;
  if (activePage) {
    document.querySelectorAll('.site-header .nav-link').forEach((link) => {
      const href = link.getAttribute('href');
      if (href && href.includes(activePage)) {
        link.classList.add('active');
      }
    });
  }

  const carousel = document.querySelector('.product-carousel');
  if (carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = track ? Array.from(track.children) : [];
    const dots = Array.from(document.querySelectorAll('.carousel-dot'));
    const prevBtn = carousel.querySelector('[data-action="prev"]');
    const nextBtn = carousel.querySelector('[data-action="next"]');
    let currentIndex = 0;

    const updateSlide = () => {
      if (!track) return;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
        if (index === currentIndex) {
          dot.setAttribute('aria-current', 'true');
        } else {
          dot.removeAttribute('aria-current');
        }
      });
    };

    const goToSlide = (index) => {
      if (!slides.length) return;
      const total = slides.length;
      currentIndex = (index + total) % total;
      updateSlide();
    };

    const stopAuto = () => {
      if (carousel.dataset.autoId) {
        clearInterval(Number(carousel.dataset.autoId));
        carousel.dataset.autoId = '';
      }
    };

    const startAuto = () => {
      stopAuto();
      const id = window.setInterval(() => {
        goToSlide(currentIndex + 1);
      }, 5000);
      carousel.dataset.autoId = String(id);
    };

    prevBtn?.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      startAuto();
    });

    nextBtn?.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      startAuto();
    });

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const slideNumber = Number(dot.dataset.slide);
        if (!Number.isNaN(slideNumber)) {
          goToSlide(slideNumber);
          startAuto();
        }
      });
    });

    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);

    updateSlide();
    startAuto();
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const successBox = document.getElementById('formSuccess');
    const fieldConfigs = [
      {
        id: 'nombre',
        message: 'Ingresa tu nombre completo.',
        validate: (value) => value.trim().length > 2,
      },
      {
        id: 'telefono',
        message: 'Ingresa un número de teléfono válido.',
        validate: (value) => /^[0-9]{6,}$/.test(value.trim()),
      },
    ];

    const setError = (input, message) => {
      input.classList.add('is-invalid');
      const errorEl = contactForm.querySelector(`[data-error="${input.id}"]`);
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.remove('d-none');
      }
    };

    const clearError = (input) => {
      input.classList.remove('is-invalid');
      const errorEl = contactForm.querySelector(`[data-error="${input.id}"]`);
      if (errorEl) {
        errorEl.classList.add('d-none');
        errorEl.textContent = '';
      }
    };

    fieldConfigs.forEach(({ id }) => {
      const input = document.getElementById(id);
      if (input) {
        input.addEventListener('input', () => {
          clearError(input);
        });
      }
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      successBox?.classList.add('d-none');
      let hasErrors = false;

      fieldConfigs.forEach(({ id, message, validate }) => {
        const input = document.getElementById(id);
        if (!input) return;
        if (!validate(input.value)) {
          setError(input, message);
          hasErrors = true;
        } else {
          clearError(input);
        }
      });

      if (!hasErrors) {
        contactForm.reset();
        successBox?.classList.remove('d-none');
      }
    });
  }
})();
