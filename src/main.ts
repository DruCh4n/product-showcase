import './style.css';
import { CONFIG } from './config';
import { T, type Lang } from './content';

const ICONS: Record<string, string> = {
  logo: '<path d="M4 20 12 4l8 16"/><path d="M7.5 13h9"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  app: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  dash: '<path d="M3 3v18h18"/><path d="M8 17V9M13 17V5M18 17v-6"/>',
  pos: '<rect x="3" y="3" width="18" height="12" rx="2"/><path d="M7 21h10M12 15v6M7 8h4M7 11h7"/>',
  ui: '<circle cx="13.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="13.5" r="2.5"/><circle cx="6.5" cy="12.5" r="2.5"/><path d="M12 22a10 10 0 1 1 10-10c0 2-1.5 3-3 3h-2a2 2 0 0 0-1.5 3.3A2 2 0 0 1 12 22z"/>',
  care: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  wa: '<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .8a4 4 0 0 1-2.1-2.1l.8-1-1-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  ext: '<path d="M14 4h6v6M20 4 10 14M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
};
const ic = (k: string, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('arusta.lang');
    if (saved === 'en' || saved === 'id') return saved;
  } catch { /* storage blocked */ }
  return navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en';
}
let lang: Lang = initialLang();

const rupiah = (v: number) => `Rp ${v.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')}`;

function render(): void {
  const t = T[lang];
  const b = CONFIG.brand;
  document.documentElement.lang = lang;
  document.title = `${b} · ${lang === 'id' ? 'Studio digital' : 'Digital studio'}`;
  const strip = t.strip.map((s) => `<span>${esc(s)}</span><i>✦</i>`).join('');

  document.getElementById('app')!.innerHTML = `
  <nav class="nav">
    <a class="brand" href="#top"><span class="logo">${ic('logo')}</span>${esc(b)}</a>
    <div class="links">
      <a href="#services">${t.nav.services}</a><a href="#work">${t.nav.work}</a><a href="#pricing">${t.nav.pricing}</a><a href="#process">${t.nav.process}</a><a href="#faq">${t.nav.faq}</a>
    </div>
    <div class="nav-r">
      <div class="lang" role="group" aria-label="Language"><button data-lang="en" class="${lang === 'en' ? 'on' : ''}">EN</button><button data-lang="id" class="${lang === 'id' ? 'on' : ''}">ID</button></div>
      <a class="btn primary" href="#contact">${t.nav.cta}${ic('arrow')}</a>
    </div>
  </nav>

  <header class="hero" id="top">
    <div class="glow" aria-hidden="true"></div>
    <div class="hero-copy">
      <span class="eyebrow"><i></i>${t.eyebrow}</span>
      <h1>${t.h1a}<br><span class="grad">${t.h1b}</span></h1>
      <p>${t.lead}</p>
      <div class="cta-row">
        <a class="btn primary lg" href="#contact">${t.ctaPrimary}${ic('arrow')}</a>
        <a class="btn lg ghost" href="#work">${t.ctaSecondary}</a>
      </div>
      <ul class="stats">${t.stats.map(([a, c]) => `<li><b>${a}</b>${c}</li>`).join('')}</ul>
    </div>
    <div class="hero-visual">
      <div class="browser">
        <div class="bar"><i></i><i></i><i></i><span>${b.toLowerCase()} · work</span></div>
        <img src="./work-portofolio.png" alt="Portofolio dashboard built by ${esc(b)}" width="1440" height="900">
      </div>
      <div class="phone"><img src="./work-phone.png" alt="" width="390" height="844"></div>
      <div class="float f1"><span class="muted">${t.floats[0]}</span><b>${t.floats[1]}</b></div>
      <div class="float f2"><span class="muted">${t.floats[2]}</span><b>${t.floats[3]}</b></div>
      <div class="float f3">${ic('dash', 'fi')}<div><span class="muted">${t.floats[4]}</span><b>${t.floats[5]}</b></div></div>
    </div>
  </header>

  <div class="strip" aria-hidden="true"><div class="strip-track">${strip}${strip}</div></div>

  <section class="sec" id="services">
    <p class="kicker">${t.servicesKicker}</p>
    <h2>${t.servicesTitle}</h2>
    <div class="grid3">${t.services.map((s, i) => `
      <article class="card svc" style="--d:${i * 60}ms">
        <span class="svc-ic c${i}">${ic(s.key)}</span>
        <h3>${s.title}</h3><p>${s.text}</p>
        <div class="tags">${s.tags.map((x) => `<span>${x}</span>`).join('')}</div>
      </article>`).join('')}
    </div>
  </section>

  <section class="sec alt" id="work">
    <p class="kicker">${t.workKicker}</p>
    <h2>${t.workTitle}</h2>
    <div class="works">${t.works.map((w, i) => `
      <article class="work ${i % 2 ? 'flip' : ''}">
        <div class="work-visual">${w.image
          ? `<img src="${w.image}" alt="${esc(w.title)} screenshot" loading="lazy" width="1440" height="900">`
          : `<div class="map-art" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>`}</div>
        <div class="work-copy">
          <span class="work-kind">${w.kind}</span>
          <h3>${w.title}</h3><p>${w.text}</p>
          <div class="tags">${w.stack.map((x) => `<span>${x}</span>`).join('')}</div>
          ${w.link ? `<a class="btn" href="${w.link}" target="_blank" rel="noopener">${t.visit}${ic('ext')}</a>` : ''}
        </div>
      </article>`).join('')}
      <a class="work-next" href="#contact">${ic('plus', 'big')}<div><h3>${t.workNext}</h3><p>${t.workNextText}</p></div>${ic('arrow')}</a>
    </div>
  </section>

  <section class="sec" id="pricing">
    <p class="kicker">${t.pricingKicker}</p>
    <h2>${t.pricingTitle}</h2>
    <div class="grid3 plans">${t.plans.map((p) => `
      <article class="card plan ${p.key === 'business' ? 'hot' : ''}">
        ${p.key === 'business' ? `<span class="badge">${t.popular}</span>` : ''}
        <h3>${p.name}</h3><p class="for">${p.for}</p>
        <div class="price"><small>${t.from}</small>${rupiah(CONFIG.prices[p.key])}</div>
        <span class="time">${p.time}</span>
        <ul>${p.items.map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul>
        <a class="btn ${p.key === 'business' ? 'primary' : ''} full" href="#contact" data-plan="${p.name}">${t.choose} ${p.name}</a>
      </article>`).join('')}
    </div>
    <p class="note">${t.pricingNote}</p>
  </section>

  <section class="sec alt" id="process">
    <p class="kicker">${t.processKicker}</p>
    <h2>${t.processTitle}</h2>
    <ol class="steps">${t.steps.map(([h, p], i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
  </section>

  <section class="sec" id="faq">
    <p class="kicker">${t.faqKicker}</p>
    <h2>${t.faqTitle}</h2>
    <div class="faq">${t.faqs.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${q}${ic('plus')}</summary><p>${a}</p></details>`).join('')}</div>
  </section>

  <section class="contact" id="contact">
    <div class="contact-copy">
      <p class="kicker">${t.contactKicker}</p>
      <h2>${t.contactTitle}</h2>
      <p>${t.contactText}</p>
      <div class="channels">
        ${CONFIG.whatsapp ? `<a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">${ic('wa')}WhatsApp</a>` : ''}
        ${CONFIG.email ? `<a href="mailto:${CONFIG.email}">${ic('mail')}${esc(CONFIG.email)}</a>` : ''}
        ${CONFIG.instagram ? `<a href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">${ic('ig')}@${esc(CONFIG.instagram)}</a>` : ''}
      </div>
    </div>
    <form class="form" novalidate>
      <label><span>${t.form.name} *</span><input name="name" required autocomplete="name"></label>
      <label><span>${t.form.business}</span><input name="business" autocomplete="organization"></label>
      <label><span>${t.form.service}</span><select name="service">${t.services.map((s) => `<option>${s.title}</option>`).join('')}${t.plans.map((p) => `<option>${p.name} package</option>`).join('')}</select></label>
      <label><span>${t.form.budget}</span><select name="budget">${t.form.budgets.map((x) => `<option>${x}</option>`).join('')}</select></label>
      <label class="full"><span>${t.form.message}</span><textarea name="message" rows="4"></textarea></label>
      <p class="form-msg full" role="status"></p>
      <button class="btn primary lg full" type="submit">${ic(CONFIG.whatsapp || !CONFIG.email ? 'wa' : 'mail')}${CONFIG.whatsapp || !CONFIG.email ? t.form.send : t.form.email}</button>
    </form>
  </section>

  <footer class="foot">
    <div><a class="brand dark" href="#top"><span class="logo">${ic('logo')}</span>${esc(b)}</a><p>${t.footer}</p></div>
    <span class="muted">© ${new Date().getFullYear()} ${esc(b)}. ${t.rights}</span>
  </footer>`;
  bind();
}

function bind(): void {
  const t = T[lang];
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => btn.addEventListener('click', () => {
    lang = btn.dataset.lang as Lang;
    try { localStorage.setItem('arusta.lang', lang); } catch { /* storage blocked */ }
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }));
  // Choosing a package preselects it in the form.
  document.querySelectorAll<HTMLElement>('[data-plan]').forEach((a) => a.addEventListener('click', () => {
    const sel = document.querySelector<HTMLSelectElement>('select[name="service"]');
    if (sel) sel.value = `${a.dataset.plan} package`;
  }));
  const form = document.querySelector<HTMLFormElement>('.form')!;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const out = form.querySelector('.form-msg') as HTMLElement;
    const name = String(d.get('name') ?? '').trim();
    if (!name) {
      out.textContent = lang === 'id' ? 'Mohon isi nama Anda.' : 'Please enter your name.';
      (form.elements.namedItem('name') as HTMLInputElement).focus();
      return;
    }
    const lines = [
      t.msgIntro.replace('{brand}', CONFIG.brand),
      '',
      `${t.form.name}: ${name}`,
      d.get('business') ? `${t.form.business.replace(/ \(.*\)/, '')}: ${d.get('business')}` : '',
      `${t.form.service}: ${d.get('service')}`,
      `${t.form.budget}: ${d.get('budget')}`,
      d.get('message') ? `\n${d.get('message')}` : '',
    ].filter((x) => x !== '');
    const text = lines.join('\n');
    if (CONFIG.whatsapp) window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    else if (CONFIG.email) location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(`${CONFIG.brand} – ${d.get('service')}`)}&body=${encodeURIComponent(text)}`;
    else out.textContent = t.form.notSet;
  });
  // Fade sections in as they scroll into view.
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io?.unobserve(e.target); }
  }), { threshold: 0.12 }) : null;
  document.querySelectorAll('.sec h2, .card, .work, .steps li, .faq details').forEach((el) => {
    if (io) { el.classList.add('reveal'); io.observe(el); }
  });
}

render();
