const C = window.CLIENT;
const wa = t => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Textos del cliente
$$('[data-c]').forEach(el => el.textContent = C[el.dataset.c]);
$$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa.replace('{n}', C.name)); a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-tel]').forEach(a => a.href = 'tel:' + C.phone.replace(/\s/g, ''));
$$('[data-mail]').forEach(a => a.href = 'mailto:' + C.email);
$$('[data-hours]').forEach(el => el.innerHTML = C.hours.map(h => `<span>${h}</span>`).join(''));
$('#mapa').src = 'https://www.google.com/maps?q=' + encodeURIComponent(C.mapQuery) + '&output=embed';
const by = $('#built-by'); by.textContent = C.builtBy.name; by.href = C.builtBy.url;
$('#year').textContent = new Date().getFullYear();

// Redes sociales (solo las que tengan enlace)
const names = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube' };
$('#social').innerHTML = Object.entries(C.social).filter(([, u]) => u).map(([k, u]) =>
  `<a href="${u}" target="_blank" rel="noopener" aria-label="${names[k]}"><img src="icons/social/${k}.svg" alt="" width="18" height="18"></a>`).join('')
  + `<a href="${wa('Hola ' + C.name + ', quisiera más información.')}" target="_blank" rel="noopener" aria-label="WhatsApp"><img src="icons/social/whatsapp.svg" alt="" width="18" height="18"></a>`;

// Menú móvil
const nav = $('#nav'), burger = $('#burger');
burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
$$('#nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));

// Formulario: envía los datos por WhatsApp
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Hola ${C.name}, soy ${f.get('nombre')}. Me interesa: ${f.get('servicio')}.` + (f.get('mensaje') ? ` ${f.get('mensaje')}` : '');
  window.open(wa(msg), '_blank', 'noopener');
});

// Aparición suave al hacer scroll
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));
} else { $$('.rv').forEach(el => el.classList.add('in')); }

// Barra de reserva rápida
const qb = $('#qbook');
if (qb) {
  const d = new Date(); $('#qd').min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  qb.addEventListener('submit', e => {
    e.preventDefault(); const f = $('#qd').value ? ` para el ${$('#qd').value.split('-').reverse().join('/')}` : '';
    window.open(wa(`Hola ${C.name}, soy ${$('#qn').value}. Quisiera una cita de ${$('#qs').value}${f}.`), '_blank', 'noopener');
  });
}
// Comparador antes / después
const cmp = $('#cmp');
if (cmp) { const r = $('input', cmp); r.addEventListener('input', () => cmp.style.setProperty('--p', r.value + '%')); }
