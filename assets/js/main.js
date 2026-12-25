// Minimal interactivity for the academic site
(function() {
  // Highlight active menu item based on current page
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
})();
