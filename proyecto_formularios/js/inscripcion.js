const EMAILJS_PUBLIC_KEY = 'L-HSodCTeT2cTgMyh';
const EMAILJS_SERVICE_ID = 'service_fl91lj7';
const EMAILJS_TEMPLATE_ID = 'template_k0ejo2z';
(function(){
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme') || 'light';
  root.setAttribute('data-theme', savedTheme);
  const nombre = localStorage.getItem('nombre') || '';
  const apellido = localStorage.getItem('apellido') || '';
  const usuarioCompleto = `${nombre} ${apellido}`.trim();
  const hidden = document.getElementById('usuarioCompleto');
  if (hidden) hidden.value = usuarioCompleto;
  const form = document.getElementById('formInscripcion');
  const status = document.getElementById('inscripcionStatus');
  if (window.emailjs) { emailjs.init(EMAILJS_PUBLIC_KEY); }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Enviando…';
    if (!form.nombre.value.trim() || !form.apellido.value.trim() || !form.email.value.trim() || !form.curso.value.trim()) {
      status.textContent = 'Por favor, completa todos los campos.';
      return;
    }
    try {
      if (!window.emailjs) throw new Error('EmailJS no cargado');
      const resp = await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
      status.textContent = 'Inscripción enviada correctamente. ¡Gracias!';
      form.reset();
    } catch (err) {
      console.error(err);
      status.textContent = 'Hubo un error al enviar. Revisa tus claves/IDs de EmailJS o tu conexión.';
    }
  });
})();
