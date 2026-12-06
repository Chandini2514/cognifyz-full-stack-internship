document.addEventListener('DOMContentLoaded', () => {
  const navbarCollapse = document.getElementById('mainNavbar');
  const navLinks = Array.from(document.querySelectorAll('.portal-navbar .nav-link[href^="#"]'));
  const courseSelectButtons = Array.from(document.querySelectorAll('[data-course-select]'));
  const courseSelect = document.getElementById('course');
  const registerSection = document.getElementById('register');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const serverErrorSummary = document.getElementById('serverErrorSummary');

  // Auto-collapse mobile Bootstrap navbar after tapping a section link.
  if (navbarCollapse && typeof bootstrap !== 'undefined') {
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
          const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
          collapseInstance.hide();
        }
      });
    });
  }

  // Highlight the active section link in the navbar while scrolling.
  const sectionIds = navLinks
    .map((link) => link.getAttribute('href'))
    .filter((href) => href && href.startsWith('#'));

  function updateActiveNavOnScroll() {
    const scrollPos = window.scrollY + 120;
    let currentId = '#home';

    sectionIds.forEach((id) => {
      const section = document.querySelector(id);
      if (section && section.offsetTop <= scrollPos) {
        currentId = id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === currentId);
    });
  }

  // Toggle floating Back-to-Top button visibility.
  function updateBackToTopVisibility() {
    if (!backToTopBtn) return;
    backToTopBtn.classList.toggle('is-visible', window.scrollY > 360);
  }

  window.addEventListener('scroll', () => {
    updateActiveNavOnScroll();
    updateBackToTopVisibility();
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Allow clicking "Select Course" on any course card to prefill the form and scroll cleanly.
  if (courseSelect && registerSection) {
    courseSelectButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const chosenCourse = button.getAttribute('data-course-select');
        if (!chosenCourse) return;

        courseSelect.value = chosenCourse;
        courseSelect.dispatchEvent(new Event('change', { bubbles: true }));
        registerSection.scrollIntoView({ behavior: 'smooth' });

        const fullNameInput = document.getElementById('fullName');
        if (fullNameInput && !fullNameInput.value.trim()) {
          setTimeout(() => fullNameInput.focus({ preventScroll: true }), 450);
        }
      });
    });
  }

  // Scroll straight to the registration form if the server returned validation errors.
  if (serverErrorSummary && registerSection) {
    registerSection.scrollIntoView({ behavior: 'smooth' });
  }

  updateActiveNavOnScroll();
  updateBackToTopVisibility();
});
