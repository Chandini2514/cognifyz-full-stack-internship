document.addEventListener('DOMContentLoaded', () => {
  const validRoutes = ['/', '/courses', '/register', '/sessions'];
  const routeViews = Array.from(document.querySelectorAll('[data-route-view]'));
  const navLinks = Array.from(document.querySelectorAll('.portal-navbar .nav-link[data-route]'));
  const navbarCollapse = document.getElementById('mainNavbar');
  const courseQuickSelectBtns = Array.from(document.querySelectorAll('.course-quick-select'));
  const courseSelect = document.getElementById('course');

  function normalizeRoute(pathname) {
    if (!pathname || pathname === '/') return '/';
    const cleaned = pathname.replace(/\/+$/, '');
    return validRoutes.includes(cleaned) ? cleaned : '/404';
  }

  function renderRoute(pathname) {
    const route = normalizeRoute(pathname);

    routeViews.forEach((view) => {
      const viewRoute = view.getAttribute('data-route-view');
      const isMatch = viewRoute === route;
      view.classList.toggle('is-active', isMatch);
      view.classList.toggle('is-hidden', !isMatch);

      if (isMatch) {
        const title = view.getAttribute('data-page-title');
        if (title) document.title = title;
      }
    });

    navLinks.forEach((link) => {
      const linkRoute = link.getAttribute('data-route');
      const isActive = linkRoute === route;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    // Collapse mobile menu when switching views
    if (navbarCollapse && navbarCollapse.classList.contains('show') && typeof bootstrap !== 'undefined') {
      bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
    }
  }

  function navigateTo(pathname) {
    const targetRoute = normalizeRoute(pathname);
    if (window.location.pathname !== pathname) {
      window.history.pushState({ route: targetRoute }, '', pathname);
    }
    renderRoute(pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Intercept clicks on SPA navigation links
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-route]');
    if (!link) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const targetPath = link.getAttribute('data-route') || '/';
    navigateTo(targetPath);
  });

  // Handle browser Back / Forward buttons cleanly
  window.addEventListener('popstate', () => {
    renderRoute(window.location.pathname);
  });

  // Course quick-select switches to the registration wizard without a full page reload
  courseQuickSelectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedCourse = btn.getAttribute('data-course-select');
      if (courseSelect && selectedCourse) {
        courseSelect.value = selectedCourse;
        courseSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
      if (window.StudentHubValidation) {
        window.StudentHubValidation.validateField('course');
      }
      if (window.StudentHubWizard) {
        window.StudentHubWizard.refreshSummaries();
      }
      navigateTo('/register');
    });
  });

  // Initial route sync (respecting 404 initialRoute passed by Express)
  const initialRoute = document.body.getAttribute('data-initial-route') || window.location.pathname;
  renderRoute(initialRoute);

  window.StudentHubRouter = { navigateTo };
});
