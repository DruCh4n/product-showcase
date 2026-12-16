(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))e(s);new MutationObserver(s=>{for(const t of s)if(t.type==="childList")for(const d of t.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&e(d)}).observe(document,{childList:!0,subtree:!0});function o(s){const t={};return s.integrity&&(t.integrity=s.integrity),s.referrerPolicy&&(t.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?t.credentials="include":s.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function e(s){if(s.ep)return;s.ep=!0;const t=o(s);fetch(s.href,t)}})();const p={brand:"Arusta",whatsapp:"6282114412187",email:"andrewhelenantoo99@gmail.com",prices:{starter:15e5,business:45e5,custom:12e6}},c={en:{nav:{services:"Services",work:"Work",pricing:"Pricing",process:"Process",faq:"FAQ",cta:"Start a project"},eyebrow:"Digital studio · Websites, apps & dashboards",h1a:"We build the digital side",h1b:"of your business.",lead:"Websites, web apps and data dashboards that look sharp, load fast and work on every phone, delivered on a clear schedule at a fixed price.",ctaPrimary:"Start a project",ctaSecondary:"See our work",stats:[["2–4 weeks","typical launch"],["Fixed","price, agreed upfront"],["100%","mobile-ready"]],floats:["Responsive","on every screen","Live in","GitHub Pages · Vercel","Your data","on a dashboard"],strip:["Landing pages","Company profiles","Online catalogues","Web apps","Data dashboards","POS & attendance","Installable PWAs","UI/UX design","SEO basics","Maintenance"],servicesKicker:"Services",servicesTitle:"Everything you need to be found, trusted and used online",services:[{key:"web",title:"Websites & landing pages",text:"Company profiles, product pages and campaign sites that turn visitors into messages on WhatsApp.",tags:["Responsive","SEO basics","Fast"]},{key:"app",title:"Web apps & PWAs",text:"Booking, ordering, membership or internal tools that install on a phone like a real app, without the app store.",tags:["Installable","Offline-ready"]},{key:"dash",title:"Dashboards & analytics",text:"Your sales, stock or finance data in one live dashboard, with the charts your team actually checks every day.",tags:["Charts","KPIs","SQL"]},{key:"pos",title:"Business systems",text:"Cashier (POS), attendance and stock tools tailored to how your shop or office really works.",tags:["POS","Attendance","Stock"]},{key:"ui",title:"UI/UX design",text:"Clean, modern interfaces and design systems, so everything you put online looks like one brand.",tags:["Figma","Design system"]},{key:"care",title:"Hosting & care",text:"Domain, hosting, updates and small changes every month, so your site never goes stale or offline.",tags:["Monthly","Updates"]}],workKicker:"Selected work",workTitle:"Built by us, running today",works:[{title:"Portofolio",kind:"Web app · PWA · Finance",text:"A live net-worth tracker for Indonesian & US stocks, bonds, gold, silver and cash. Prices refresh automatically, with charts, allocation and an installable app.",stack:["TypeScript","Vite","SVG charts","PWA"],link:"https://druch4n.github.io/Portfolio/",image:"./work-portofolio.png"},{title:"Kota Baru",kind:"Browser game · Maps",text:"A city-redevelopment game set in real neighbourhoods imported from OpenStreetMap, with negotiation, an economy and save games, all running in the browser.",stack:["TypeScript","PixiJS","OpenStreetMap"]}],workNext:"Your project could be next",workNextText:"Tell us what you need and get a free plan and quote within a day.",visit:"Visit live site",pricingKicker:"Pricing",pricingTitle:"Simple packages. No surprises.",from:"from",popular:"Most popular",choose:"Choose",plans:[{key:"starter",name:"Starter",for:"One-page landing page for a product, event or personal brand.",time:"≈ 1 week",items:["1 page, up to 6 sections","Mobile-ready design","WhatsApp & social buttons","Basic SEO & Google-ready","1 round of revisions"]},{key:"business",name:"Business",for:"Full company or shop website that grows with you.",time:"≈ 2–3 weeks",items:["Up to 6 pages","Product / service catalogue","Contact & order forms","Speed & SEO optimisation","2 rounds of revisions","1 month free care"]},{key:"custom",name:"Custom app",for:"Web app, dashboard or business system built around your workflow.",time:"≈ 4+ weeks",items:["Discovery & UI design","Login, data & admin panel","Dashboards & reports","Installable on phones (PWA)","Training & handover","3 months free care"]}],pricingNote:"Final price depends on scope. Every quote is fixed before we start.",processKicker:"How we work",processTitle:"From first chat to launch in four steps",steps:[["Free consultation","Tell us your goals over WhatsApp or a call. We suggest the simplest thing that works."],["Plan & quote","You get a clear scope, timeline and fixed price, in writing, before any work starts."],["Design & build","We share progress every week on a live preview link, so you can comment as it grows."],["Launch & care","We put it online, hand over everything, and stay around for fixes and updates."]],faqKicker:"FAQ",faqTitle:"Questions we hear a lot",faqs:[["How long does a website take?","A landing page is usually ready in about a week, a full business website in 2–3 weeks, and custom apps from 4 weeks. You get the exact timeline in the quote."],["Do I need to prepare anything?","Your logo, photos and a rough idea of the content help, but they are not required. We can write and source the content with you."],["How do payments work?","Usually 50% to start and 50% at launch. Larger projects can be split per milestone."],["Can I update the site myself later?","Yes. We can set up an easy editor, or you can send small changes to us under a monthly care plan."],["Do you handle domain and hosting?","Yes. We can register a domain for you and host the site, or deploy to an account you own."]],contactKicker:"Start a project",contactTitle:"Tell us what you need",contactText:"Fill this in and it opens WhatsApp with your message ready to send. We usually reply within a few hours.",form:{name:"Your name",business:"Business name (optional)",service:"What do you need?",budget:"Budget",message:"Tell us a bit more",send:"Send via WhatsApp",email:"Send via email",budgets:["Under Rp 2 jt","Rp 2–5 jt","Rp 5–15 jt","Above Rp 15 jt","Not sure yet"],notSet:"Contact details are being set up. Please check back soon."},msgIntro:"Hi {brand}, I would like to start a project.",footer:"Websites, web apps and dashboards for growing businesses.",rights:"All rights reserved."},id:{nav:{services:"Layanan",work:"Portofolio",pricing:"Harga",process:"Proses",faq:"FAQ",cta:"Mulai proyek"},eyebrow:"Studio digital · Website, aplikasi & dashboard",h1a:"Kami bangun sisi digital",h1b:"bisnis Anda.",lead:"Website, aplikasi web dan dashboard data yang tampil rapi, cepat, dan nyaman di semua HP, dengan jadwal jelas dan harga pasti.",ctaPrimary:"Mulai proyek",ctaSecondary:"Lihat karya kami",stats:[["2–4 minggu","rata-rata rilis"],["Harga pasti","disepakati di awal"],["100%","siap mobile"]],floats:["Responsif","di semua layar","Online di","GitHub Pages · Vercel","Data Anda","dalam dashboard"],strip:["Landing page","Company profile","Katalog online","Aplikasi web","Dashboard data","Kasir & absensi","PWA","Desain UI/UX","SEO dasar","Maintenance"],servicesKicker:"Layanan",servicesTitle:"Semua yang Anda butuhkan untuk ditemukan, dipercaya, dan dipakai online",services:[{key:"web",title:"Website & landing page",text:"Company profile, halaman produk dan situs kampanye yang mengubah pengunjung jadi chat WhatsApp.",tags:["Responsif","SEO dasar","Cepat"]},{key:"app",title:"Aplikasi web & PWA",text:"Booking, pemesanan, membership atau tools internal yang bisa dipasang di HP seperti aplikasi, tanpa app store.",tags:["Bisa diinstal","Offline"]},{key:"dash",title:"Dashboard & analitik",text:"Data penjualan, stok atau keuangan dalam satu dashboard live, dengan grafik yang benar-benar dipakai tim setiap hari.",tags:["Grafik","KPI","SQL"]},{key:"pos",title:"Sistem bisnis",text:"Kasir (POS), absensi dan stok yang disesuaikan dengan cara kerja toko atau kantor Anda.",tags:["Kasir","Absensi","Stok"]},{key:"ui",title:"Desain UI/UX",text:"Tampilan modern dan konsisten, supaya semua yang Anda tampilkan online terasa satu brand.",tags:["Figma","Design system"]},{key:"care",title:"Hosting & perawatan",text:"Domain, hosting, update dan perubahan kecil tiap bulan, agar situs Anda selalu segar dan online.",tags:["Bulanan","Update"]}],workKicker:"Karya pilihan",workTitle:"Kami yang buat, berjalan hari ini",works:[{title:"Portofolio",kind:"Aplikasi web · PWA · Keuangan",text:"Pelacak kekayaan bersih live untuk saham Indonesia & AS, obligasi, emas, perak dan kas. Harga ter-update otomatis, lengkap dengan grafik, alokasi dan bisa diinstal.",stack:["TypeScript","Vite","Grafik SVG","PWA"],link:"https://druch4n.github.io/Portfolio/",image:"./work-portofolio.png"},{title:"Kota Baru",kind:"Game browser · Peta",text:"Game redevelopment kota di lingkungan nyata dari OpenStreetMap, dengan negosiasi, ekonomi dan simpan permainan, semuanya berjalan di browser.",stack:["TypeScript","PixiJS","OpenStreetMap"]}],workNext:"Proyek Anda bisa jadi berikutnya",workNextText:"Ceritakan kebutuhan Anda dan dapatkan rencana serta penawaran gratis dalam sehari.",visit:"Lihat situs live",pricingKicker:"Harga",pricingTitle:"Paket sederhana. Tanpa kejutan.",from:"mulai",popular:"Paling populer",choose:"Pilih",plans:[{key:"starter",name:"Starter",for:"Landing page satu halaman untuk produk, acara atau personal brand.",time:"≈ 1 minggu",items:["1 halaman, hingga 6 bagian","Desain siap mobile","Tombol WhatsApp & sosial media","SEO dasar & siap Google","1 kali revisi"]},{key:"business",name:"Business",for:"Website perusahaan atau toko lengkap yang tumbuh bersama Anda.",time:"≈ 2–3 minggu",items:["Hingga 6 halaman","Katalog produk / layanan","Form kontak & pemesanan","Optimasi kecepatan & SEO","2 kali revisi","Gratis perawatan 1 bulan"]},{key:"custom",name:"Custom app",for:"Aplikasi web, dashboard atau sistem bisnis sesuai alur kerja Anda.",time:"≈ 4+ minggu",items:["Discovery & desain UI","Login, data & panel admin","Dashboard & laporan","Bisa diinstal di HP (PWA)","Pelatihan & serah terima","Gratis perawatan 3 bulan"]}],pricingNote:"Harga akhir tergantung lingkup. Setiap penawaran dipastikan sebelum mulai.",processKicker:"Cara kerja",processTitle:"Dari obrolan pertama hingga rilis dalam empat langkah",steps:[["Konsultasi gratis","Ceritakan tujuan Anda lewat WhatsApp atau telepon. Kami sarankan solusi paling sederhana yang berhasil."],["Rencana & penawaran","Anda menerima lingkup, jadwal dan harga pasti secara tertulis sebelum pekerjaan dimulai."],["Desain & pengembangan","Progres dibagikan setiap minggu lewat link preview live, jadi Anda bisa memberi masukan."],["Rilis & perawatan","Kami online-kan, serahkan semuanya, dan tetap siap untuk perbaikan dan update."]],faqKicker:"FAQ",faqTitle:"Pertanyaan yang sering muncul",faqs:[["Berapa lama membuat website?","Landing page biasanya siap sekitar seminggu, website bisnis 2–3 minggu, dan aplikasi custom mulai 4 minggu. Jadwal pastinya ada di penawaran."],["Apa yang perlu saya siapkan?","Logo, foto dan gambaran isi akan membantu, tapi tidak wajib. Kami bisa bantu menulis dan menyiapkan kontennya."],["Bagaimana sistem pembayarannya?","Biasanya 50% di awal dan 50% saat rilis. Proyek besar bisa dibagi per tahap."],["Bisakah saya mengubah situs sendiri nanti?","Bisa. Kami siapkan editor yang mudah, atau kirim perubahan kecil ke kami lewat paket perawatan bulanan."],["Apakah termasuk domain dan hosting?","Ya. Kami bisa daftarkan domain dan hosting untuk Anda, atau deploy ke akun milik Anda."]],contactKicker:"Mulai proyek",contactTitle:"Ceritakan kebutuhan Anda",contactText:"Isi form ini dan WhatsApp akan terbuka dengan pesan siap kirim. Biasanya kami balas dalam beberapa jam.",form:{name:"Nama Anda",business:"Nama bisnis (opsional)",service:"Apa yang Anda butuhkan?",budget:"Anggaran",message:"Ceritakan sedikit lagi",send:"Kirim via WhatsApp",email:"Kirim via email",budgets:["Di bawah Rp 2 jt","Rp 2–5 jt","Rp 5–15 jt","Di atas Rp 15 jt","Belum tahu"],notSet:"Kontak sedang disiapkan. Silakan cek kembali nanti."},msgIntro:"Halo {brand}, saya ingin memulai proyek.",footer:"Website, aplikasi web dan dashboard untuk bisnis yang sedang tumbuh.",rights:"Hak cipta dilindungi."}},h={logo:'<path d="M4 20 12 4l8 16"/><path d="M7.5 13h9"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',web:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',app:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',dash:'<path d="M3 3v18h18"/><path d="M8 17V9M13 17V5M18 17v-6"/>',pos:'<rect x="3" y="3" width="18" height="12" rx="2"/><path d="M7 21h10M12 15v6M7 8h4M7 11h7"/>',ui:'<circle cx="13.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="13.5" r="2.5"/><circle cx="6.5" cy="12.5" r="2.5"/><path d="M12 22a10 10 0 1 1 10-10c0 2-1.5 3-3 3h-2a2 2 0 0 0-1.5 3.3A2 2 0 0 1 12 22z"/>',care:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',check:'<path d="M20 6 9 17l-5-5"/>',wa:'<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .8a4 4 0 0 1-2.1-2.1l.8-1-1-2z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',plus:'<path d="M12 5v14M5 12h14"/>',ext:'<path d="M14 4h6v6M20 4 10 14M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>'},n=(a,i="")=>`<svg class="ic ${i}" viewBox="0 0 24 24" aria-hidden="true">${h[a]}</svg>`,l=a=>a.replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i]);function k(){try{const a=localStorage.getItem("arusta.lang");if(a==="en"||a==="id")return a}catch{}return navigator.language?.toLowerCase().startsWith("id")?"id":"en"}let r=k();const b=a=>`Rp ${a.toLocaleString(r==="id"?"id-ID":"en-US")}`;function u(){const a=c[r],i=p.brand;document.documentElement.lang=r,document.title=`${i} · ${r==="id"?"Studio digital":"Digital studio"}`;const o=a.strip.map(e=>`<span>${l(e)}</span><i>✦</i>`).join("");document.getElementById("app").innerHTML=`
  <nav class="nav">
    <a class="brand" href="#top"><span class="logo">${n("logo")}</span>${l(i)}</a>
    <div class="links">
      <a href="#services">${a.nav.services}</a><a href="#work">${a.nav.work}</a><a href="#pricing">${a.nav.pricing}</a><a href="#process">${a.nav.process}</a><a href="#faq">${a.nav.faq}</a>
    </div>
    <div class="nav-r">
      <div class="lang" role="group" aria-label="Language"><button data-lang="en" class="${r==="en"?"on":""}">EN</button><button data-lang="id" class="${r==="id"?"on":""}">ID</button></div>
      <a class="btn primary" href="#contact">${a.nav.cta}${n("arrow")}</a>
    </div>
  </nav>

  <header class="hero" id="top">
    <div class="glow" aria-hidden="true"></div>
    <div class="hero-copy">
      <span class="eyebrow"><i></i>${a.eyebrow}</span>
      <h1>${a.h1a}<br><span class="grad">${a.h1b}</span></h1>
      <p>${a.lead}</p>
      <div class="cta-row">
        <a class="btn primary lg" href="#contact">${a.ctaPrimary}${n("arrow")}</a>
        <a class="btn lg ghost" href="#work">${a.ctaSecondary}</a>
      </div>
      <ul class="stats">${a.stats.map(([e,s])=>`<li><b>${e}</b>${s}</li>`).join("")}</ul>
    </div>
    <div class="hero-visual">
      <div class="browser">
        <div class="bar"><i></i><i></i><i></i><span>${i.toLowerCase()} · work</span></div>
        <img src="./work-portofolio.png" alt="Portofolio dashboard built by ${l(i)}" width="1440" height="900">
      </div>
      <div class="phone"><img src="./work-phone.png" alt="" width="390" height="844"></div>
      <div class="float f1"><span class="muted">${a.floats[0]}</span><b>${a.floats[1]}</b></div>
      <div class="float f2"><span class="muted">${a.floats[2]}</span><b>${a.floats[3]}</b></div>
      <div class="float f3">${n("dash","fi")}<div><span class="muted">${a.floats[4]}</span><b>${a.floats[5]}</b></div></div>
    </div>
  </header>

  <div class="strip" aria-hidden="true"><div class="strip-track">${o}${o}</div></div>

  <section class="sec" id="services">
    <p class="kicker">${a.servicesKicker}</p>
    <h2>${a.servicesTitle}</h2>
    <div class="grid3">${a.services.map((e,s)=>`
      <article class="card svc" style="--d:${s*60}ms">
        <span class="svc-ic c${s}">${n(e.key)}</span>
        <h3>${e.title}</h3><p>${e.text}</p>
        <div class="tags">${e.tags.map(t=>`<span>${t}</span>`).join("")}</div>
      </article>`).join("")}
    </div>
  </section>

  <section class="sec alt" id="work">
    <p class="kicker">${a.workKicker}</p>
    <h2>${a.workTitle}</h2>
    <div class="works">${a.works.map((e,s)=>`
      <article class="work ${s%2?"flip":""}">
        <div class="work-visual">${e.image?`<img src="${e.image}" alt="${l(e.title)} screenshot" loading="lazy" width="1440" height="900">`:'<div class="map-art" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>'}</div>
        <div class="work-copy">
          <span class="work-kind">${e.kind}</span>
          <h3>${e.title}</h3><p>${e.text}</p>
          <div class="tags">${e.stack.map(t=>`<span>${t}</span>`).join("")}</div>
          ${e.link?`<a class="btn" href="${e.link}" target="_blank" rel="noopener">${a.visit}${n("ext")}</a>`:""}
        </div>
      </article>`).join("")}
      <a class="work-next" href="#contact">${n("plus","big")}<div><h3>${a.workNext}</h3><p>${a.workNextText}</p></div>${n("arrow")}</a>
    </div>
  </section>

  <section class="sec" id="pricing">
    <p class="kicker">${a.pricingKicker}</p>
    <h2>${a.pricingTitle}</h2>
    <div class="grid3 plans">${a.plans.map(e=>`
      <article class="card plan ${e.key==="business"?"hot":""}">
        ${e.key==="business"?`<span class="badge">${a.popular}</span>`:""}
        <h3>${e.name}</h3><p class="for">${e.for}</p>
        <div class="price"><small>${a.from}</small>${b(p.prices[e.key])}</div>
        <span class="time">${e.time}</span>
        <ul>${e.items.map(s=>`<li>${n("check")}${s}</li>`).join("")}</ul>
        <a class="btn ${e.key==="business"?"primary":""} full" href="#contact" data-plan="${e.name}">${a.choose} ${e.name}</a>
      </article>`).join("")}
    </div>
    <p class="note">${a.pricingNote}</p>
  </section>

  <section class="sec alt" id="process">
    <p class="kicker">${a.processKicker}</p>
    <h2>${a.processTitle}</h2>
    <ol class="steps">${a.steps.map(([e,s],t)=>`<li><span>${String(t+1).padStart(2,"0")}</span><h3>${e}</h3><p>${s}</p></li>`).join("")}</ol>
  </section>

  <section class="sec" id="faq">
    <p class="kicker">${a.faqKicker}</p>
    <h2>${a.faqTitle}</h2>
    <div class="faq">${a.faqs.map(([e,s],t)=>`<details ${t===0?"open":""}><summary>${e}${n("plus")}</summary><p>${s}</p></details>`).join("")}</div>
  </section>

  <section class="contact" id="contact">
    <div class="contact-copy">
      <p class="kicker">${a.contactKicker}</p>
      <h2>${a.contactTitle}</h2>
      <p>${a.contactText}</p>
      <div class="channels">
        ${`<a href="https://wa.me/${p.whatsapp}" target="_blank" rel="noopener">${n("wa")}WhatsApp</a>`}
        ${`<a href="mailto:${p.email}">${n("mail")}${l(p.email)}</a>`}
        
      </div>
    </div>
    <form class="form" novalidate>
      <label><span>${a.form.name} *</span><input name="name" required autocomplete="name"></label>
      <label><span>${a.form.business}</span><input name="business" autocomplete="organization"></label>
      <label><span>${a.form.service}</span><select name="service">${a.services.map(e=>`<option>${e.title}</option>`).join("")}${a.plans.map(e=>`<option>${e.name} package</option>`).join("")}</select></label>
      <label><span>${a.form.budget}</span><select name="budget">${a.form.budgets.map(e=>`<option>${e}</option>`).join("")}</select></label>
      <label class="full"><span>${a.form.message}</span><textarea name="message" rows="4"></textarea></label>
      <p class="form-msg full" role="status"></p>
      <button class="btn primary lg full" type="submit">${n("wa")}${a.form.send}</button>
    </form>
  </section>

  <footer class="foot">
    <div><a class="brand dark" href="#top"><span class="logo">${n("logo")}</span>${l(i)}</a><p>${a.footer}</p></div>
    <span class="muted">© ${new Date().getFullYear()} ${l(i)}. ${a.rights}</span>
  </footer>`,y()}function y(){const a=c[r];document.querySelectorAll("[data-lang]").forEach(e=>e.addEventListener("click",()=>{r=e.dataset.lang;try{localStorage.setItem("arusta.lang",r)}catch{}const s=window.scrollY;u(),window.scrollTo(0,s)})),document.querySelectorAll("[data-plan]").forEach(e=>e.addEventListener("click",()=>{const s=document.querySelector('select[name="service"]');s&&(s.value=`${e.dataset.plan} package`)}));const i=document.querySelector(".form");i.addEventListener("submit",e=>{e.preventDefault();const s=new FormData(i),t=i.querySelector(".form-msg"),d=String(s.get("name")??"").trim();if(!d){t.textContent=r==="id"?"Mohon isi nama Anda.":"Please enter your name.",i.elements.namedItem("name").focus();return}const m=[a.msgIntro.replace("{brand}",p.brand),"",`${a.form.name}: ${d}`,s.get("business")?`${a.form.business.replace(/ \(.*\)/,"")}: ${s.get("business")}`:"",`${a.form.service}: ${s.get("service")}`,`${a.form.budget}: ${s.get("budget")}`,s.get("message")?`
${s.get("message")}`:""].filter(g=>g!=="").join(`
`);window.open(`https://wa.me/${p.whatsapp}?text=${encodeURIComponent(m)}`,"_blank","noopener")});const o="IntersectionObserver"in window?new IntersectionObserver(e=>e.forEach(s=>{s.isIntersecting&&(s.target.classList.add("in"),o?.unobserve(s.target))}),{threshold:.12}):null;document.querySelectorAll(".sec h2, .card, .work, .steps li, .faq details").forEach(e=>{o&&(e.classList.add("reveal"),o.observe(e))})}u();
