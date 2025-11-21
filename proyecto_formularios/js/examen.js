
const EMAILJS_PUBLIC_KEY = 'L-HSodCTeT2cTgMyh';
const EMAILJS_SERVICE_ID = 'service_fl91lj7';
const EMAILJS_TEMPLATE_ID = 'template_k8c6y18';
(function(){
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme') || 'light';
  root.setAttribute('data-theme', savedTheme);
  const nombre = localStorage.getItem('nombre') || '';
  const apellido = localStorage.getItem('apellido') || '';
  const usuarioCompleto = `${nombre} ${apellido}`.trim();
  const hidden = document.getElementById('usuarioCompleto');
  if (hidden) hidden.value = usuarioCompleto;
  const form = document.getElementById('formExamen');
  const status = document.getElementById('examenStatus');
  if (window.emailjs) { emailjs.init(EMAILJS_PUBLIC_KEY); }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Enviando…';
    const requiredRadios = ['q1','q2','q4','q5'];
    for (const name of requiredRadios) {
      const sel = form.querySelector(`input[name="${name}"]:checked`);
      if (!sel) { status.textContent = `Falta responder la pregunta ${(requiredRadios.indexOf(name)+1)}.`; return; }
    }
    if (!form.q3.value.trim()) { status.textContent = 'Falta completar la pregunta 3.'; return; }
    try {
      if (!window.emailjs) throw new Error('EmailJS no cargado');
      const resp = await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
      status.textContent = 'Examen enviado correctamente. ¡Éxitos!';
      form.reset();
    } catch (err) {
      console.error(err);
      status.textContent = 'Hubo un error al enviar. Revisa tus claves/IDs de EmailJS o tu conexión.';
    }
  });
})();
