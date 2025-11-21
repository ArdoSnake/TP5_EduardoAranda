
(function(){
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme') || 'light';
  root.setAttribute('data-theme', savedTheme);
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      const label = document.getElementById('themeLabel');
      if (label) label.textContent = next === 'dark' ? 'Modo oscuro' : 'Modo claro';
    });
  }
  const overlay = document.getElementById('welcomeOverlay');
  const welcomeForm = document.getElementById('welcomeForm');
  const nameTarget = document.getElementById('nombreUsuario');
  const hasName = localStorage.getItem('nombre') && localStorage.getItem('apellido');
  if (overlay && welcomeForm) {
    if (!hasName) {
      overlay.classList.add('active');
    } else {
      const nombre = localStorage.getItem('nombre');
      const apellido = localStorage.getItem('apellido');
      if (nameTarget) nameTarget.textContent = `${nombre} ${apellido}`;
    }
    welcomeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = e.target.nombre.value.trim();
      const apellido = e.target.apellido.value.trim();
      if (!nombre || !apellido) return;
      localStorage.setItem('nombre', nombre);
      localStorage.setItem('apellido', apellido);
      overlay.classList.remove('active');
      if (nameTarget) {
        nameTarget.textContent = `${nombre} ${apellido}`;
      }
      const greet = document.getElementById('mensajeBienvenida');
      if (greet) greet.textContent = `¡Bienvenido/a, ${nombre} ${apellido}!`;
    });
  }
})();
