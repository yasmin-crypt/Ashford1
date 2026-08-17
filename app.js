/* ============================================================
   ASHFORD & VALE — app.js
   ============================================================ */
(function () {
  "use strict";

  /* ---------------- ICONS (inline SVG strings, reused) ---------------- */
  const ICONS = {
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6"/><path d="M3 18v2M21 18v2M3 12V8a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>',
    bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h16v2a5 5 0 01-5 5H9a5 5 0 01-5-5v-2z"/><path d="M6 12V6a2 2 0 012-2 2 2 0 012 2M4 19v1M18 19v1"/></svg>',
    area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 9h4V4M20 15h-4v5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22s7-7.6 7-13a7 7 0 10-14 0c0 5.4 7 13 7 13z"/><circle cx="12" cy="9" r="2.4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-7.5-4.7-10-9.3C.6 8.4 2.2 5 5.6 5c2 0 3.4 1 4.4 2.4C11 6 12.4 5 14.4 5c3.4 0 5 3.4 3.6 6.7C19.5 16.3 12 21 12 21z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 2l3.1 6.6 7.2.8-5.4 4.9 1.5 7.2L12 17.9 5.6 21.5l1.5-7.2L1.7 9.4l7.2-.8z"/></svg>',
    buy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10l9-7 9 7v10a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>',
    sell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 12l4-4 4 4 6-6M17 6h4v4"/></svg>',
    manage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.9 2.9l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1-1.6 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 112.9-2.9l.1.1a1.7 1.7 0 001.9.3 1.7 1.7 0 001-1.5V15"/></svg>',
    invest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 21h18M6 21V10l5-4 5 4v11M11 21v-6h2v6"/></svg>',
    verified: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2l2.4 1.8 3-.1.8 2.9L21 8.5l-1.4 2.6 1.4 2.6-2.8 1.9-.8 2.9-3-.1L12 20l-2.4-1.8-3 .1-.8-2.9L3 13.7l1.4-2.6L3 8.5l2.8-1.9.8-2.9 3 .1z"/><path d="M9 12l2 2 4-4"/></svg>',
    agent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6.5 8-6.5S20 17 20 21"/></svg>',
    personal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 10-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 000-7.8z"/></svg>',
    secure: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2l8 3v6c0 5-3.4 8.7-8 11-4.6-2.3-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/></svg>',
  };

  /* ---------------- DATA ---------------- */
  const PROPERTIES = [
    { plat:'01', tag:'Villa', name:'The Marbella Villa', loc:'Marbella, Spain', price:'$2,450,000', beds:5, baths:5, area:'4,200', img:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop' },
    { plat:'02', tag:'Penthouse', name:'Skyline Penthouse', loc:'Manhattan, New York', price:'$5,900,000', beds:4, baths:4, area:'3,600', img:'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200&auto=format&fit=crop' },
    { plat:'03', tag:'House', name:'Cedar Ridge House', loc:'Aspen, Colorado', price:'$3,180,000', beds:6, baths:5, area:'5,100', img:'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop' },
    { plat:'04', tag:'Apartment', name:'The Laurent Residence', loc:'Paris, France', price:'$1,720,000', beds:3, baths:2, area:'2,050', img:'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop' },
    { plat:'05', tag:'Villa', name:'Casa del Sol', loc:'Lake Como, Italy', price:'$4,650,000', beds:6, baths:6, area:'6,000', img:'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop' },
    { plat:'06', tag:'Commercial', name:'Harbor View Offices', loc:'Miami, Florida', price:'$8,200,000', beds:0, baths:8, area:'12,400', img:'https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=1200&auto=format&fit=crop' },
  ];

  const CATEGORIES = [
    { name:'Luxury Properties', count:'86 Listings', img:'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?q=80&w=1200&auto=format&fit=crop' },
    { name:'Villas', count:'52 Listings', img:'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1000&auto=format&fit=crop' },
    { name:'Apartments', count:'134 Listings', img:'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1000&auto=format&fit=crop' },
    { name:'Houses', count:'97 Listings', img:'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop' },
    { name:'Commercial', count:'28 Listings', img:'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1000&auto=format&fit=crop' },
  ];

  const SERVICES = [
    { icon:'buy', title:'Property Buying', desc:'Guided search and negotiation for buyers who value discretion as much as detail.' },
    { icon:'sell', title:'Property Selling', desc:'Strategic positioning and private marketing to secure the right buyer, quietly.' },
    { icon:'manage', title:'Property Management', desc:'Full-service care for owners — from tenants to maintenance to reporting.' },
    { icon:'invest', title:'Investment Consulting', desc:'Portfolio strategy grounded in market data and three decades of insight.' },
  ];

  const WHY = [
    { icon:'verified', title:'Verified Properties', desc:'Every listing is inspected and authenticated before it reaches our collection.' },
    { icon:'agent', title:'Expert Agents', desc:'Advisors with deep local knowledge and decades of combined experience.' },
    { icon:'personal', title:'Personalized Service', desc:'A dedicated advisor for every client, from first search to final signature.' },
    { icon:'secure', title:'Secure Transactions', desc:'Escrow, legal, and closing handled with rigorous care at every step.' },
  ];

  const TESTIMONIALS = [
    { name:'Eleanor Sinclair', role:'Homeowner, Bel Air', quote:'Ashford & Vale found us a home we didn\u2019t know we were looking for. Every step felt considered, never rushed.', img:'https://randomuser.me/api/portraits/women/68.jpg' },
    { name:'Marcus Whitfield', role:'Investor, New York', quote:'Their market read is exceptional. Three acquisitions in two years, each one outperforming projection.', img:'https://randomuser.me/api/portraits/men/32.jpg' },
    { name:'Sophia Bellamy', role:'Seller, Aspen', quote:'Discreet, sharp, and genuinely on our side. Our house sold above ask in eleven days.', img:'https://randomuser.me/api/portraits/women/45.jpg' },
    { name:'James Okafor', role:'Homeowner, Miami', quote:'It felt less like a transaction and more like being advised by a trusted friend with impeccable taste.', img:'https://randomuser.me/api/portraits/men/54.jpg' },
  ];

  /* ---------------- RENDER: Property cards ---------------- */
  const propertyGrid = document.getElementById('propertyGrid');
  propertyGrid.innerHTML = PROPERTIES.map((p, i) => `
    <div class="p-card reveal" data-index="${i}">
      <div class="p-media">
        <img src="${p.img}" alt="${p.name} in ${p.loc}" loading="lazy">
        <span class="p-tag">${p.tag}</span>
        <button class="p-fav" aria-label="Save ${p.name} to favorites" aria-pressed="false">${ICONS.heart}</button>
        <span class="p-plat">N&deg; ${p.plat}</span>
      </div>
      <div class="p-body">
        <div class="p-loc">${ICONS.pin} ${p.loc}</div>
        <div class="p-name">${p.name}</div>
        <div class="p-price">${p.price} <span>USD</span></div>
        <div class="p-stats">
          ${p.beds ? `<div class="p-stat">${ICONS.bed} ${p.beds} Beds</div>` : ''}
          <div class="p-stat">${ICONS.bath} ${p.baths} Baths</div>
          <div class="p-stat">${ICONS.area} ${p.area} sqft</div>
        </div>
        <a href="#" class="btn btn-ghost p-view">View Property</a>
      </div>
    </div>
  `).join('');

  propertyGrid.addEventListener('click', (e) => {
    const favBtn = e.target.closest('.p-fav');
    if (favBtn) {
      e.preventDefault();
      const active = favBtn.classList.toggle('active');
      favBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      gsap.fromTo(favBtn, { scale: 1 }, { scale: 1.25, duration: .18, yoyo: true, repeat: 1, ease: 'power1.inOut' });
    }
  });

  /* ---------------- RENDER: Categories ---------------- */
  const catGrid = document.getElementById('catGrid');
  catGrid.innerHTML = CATEGORIES.map(c => `
    <a href="#" class="reveal">
      <div class="cat-card">
        <img src="${c.img}" alt="${c.name} listings" loading="lazy">
        <div class="cat-content">
          <div>
            <h3>${c.name}</h3>
            <p>${c.count}</p>
          </div>
          <span class="cat-arrow">${ICONS.arrow}</span>
        </div>
      </div>
    </a>
  `).join('');

  /* ---------------- RENDER: Services ---------------- */
  const servicesGrid = document.getElementById('servicesGrid');
  servicesGrid.innerHTML = SERVICES.map(s => `
    <div class="serv-card reveal">
      <div class="serv-icon">${ICONS[s.icon]}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <span class="serv-arrow">${ICONS.arrow}</span>
    </div>
  `).join('');

  /* ---------------- RENDER: Why choose us ---------------- */
  const whyGrid = document.getElementById('whyGrid');
  whyGrid.innerHTML = WHY.map(w => `
    <div class="why-item reveal">
      <div class="why-icon">${ICONS[w.icon]}</div>
      <h3>${w.title}</h3>
      <p>${w.desc}</p>
    </div>
  `).join('');

  /* ---------------- RENDER: Testimonials ---------------- */
  const testSlides = document.getElementById('testSlides');
  const testDots = document.getElementById('testDots');
  testSlides.innerHTML = TESTIMONIALS.map(t => `
    <div class="test-slide">
      <div class="test-stars">${ICONS.star.repeat(5)}</div>
      <blockquote>&ldquo;${t.quote}&rdquo;</blockquote>
      <div class="test-person">
        <img src="${t.img}" alt="${t.name}">
        <div>
          <div class="name">${t.name}</div>
          <div class="role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
  testDots.innerHTML = TESTIMONIALS.map((_, i) => `<button class="test-dot${i===0?' active':''}" aria-label="Go to testimonial ${i+1}" data-i="${i}"></button>`).join('');

  let testIndex = 0;
  function goToTest(i) {
    testIndex = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
    testSlides.style.transform = `translateX(-${testIndex * 100}%)`;
    [...testDots.children].forEach((d, idx) => d.classList.toggle('active', idx === testIndex));
  }
  document.getElementById('testPrev').addEventListener('click', () => goToTest(testIndex - 1));
  document.getElementById('testNext').addEventListener('click', () => goToTest(testIndex + 1));
  testDots.addEventListener('click', (e) => {
    const dot = e.target.closest('.test-dot');
    if (dot) goToTest(+dot.dataset.i);
  });
  let testTimer = setInterval(() => goToTest(testIndex + 1), 6000);
  document.getElementById('testimonials').addEventListener('mouseenter', () => clearInterval(testTimer));
  document.getElementById('testimonials').addEventListener('mouseleave', () => { testTimer = setInterval(() => goToTest(testIndex + 1), 6000); });

  /* ---------------- NAVBAR: scroll state + active link ---------------- */
  const navbar = document.getElementById('navbar');
  const sections = ['hero', 'properties', 'about', 'services', 'footer-contact'].map(id => document.getElementById(id));
  const navLinks = document.querySelectorAll('.nav-links a');

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    document.getElementById('back-to-top').classList.toggle('show', window.scrollY > 700);

    let current = sections[0].id;
    for (const sec of sections) {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
    }
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- MOBILE MENU ---------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  function closeMenu() {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* ---------------- BACK TO TOP ---------------- */
  document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- GSAP ANIMATIONS ---------------- */
  gsap.registerPlugin(ScrollTrigger);

  function initAnimations() {
    // Hero timeline
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('#heroImg', { scale: 1, duration: 2.6, ease: 'power2.out' }, 0)
      .to('.hero-eyebrow span', { y: 0, duration: .9 }, .2)
      .from('.hero-eyebrow span', { y: '110%', duration: .9 }, .2)
      .to('.hero-inner h1 .line span', { y: 0, duration: 1.05, stagger: .12 }, .35)
      .from('.hero-inner h1 .line span', { y: '115%', duration: 1.05, stagger: .12 }, .35)
      .to('.hero-sub', { opacity: 1, y: 0, duration: .9 }, .95)
      .from('.hero-sub', { y: 20 }, .95)
      .to('.hero-btns', { opacity: 1, y: 0, duration: .9 }, 1.1)
      .from('.hero-btns', { y: 20 }, 1.1)
      .to('.search-panel', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 1.25)
      .to('.hero-corner', { opacity: 1, duration: 1.2 }, 1.4)
      .to('.scroll-cue', { opacity: 1, duration: .8 }, 1.6);

    // Reveal on scroll for any .reveal element
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });

    // Staggered card grids
    [ '#propertyGrid', '#catGrid', '#servicesGrid', '#whyGrid' ].forEach(sel => {
      const grid = document.querySelector(sel);
      if (!grid) return;
      gsap.to(grid.children, {
        opacity: 1, y: 0, duration: .85, ease: 'power3.out', stagger: .12,
        scrollTrigger: { trigger: grid, start: 'top 85%' }
      });
    });

    // Category image parallax-ish zoom already via CSS hover; add reveal scale-in
    gsap.utils.toArray('.cat-card img').forEach((img) => {
      gsap.fromTo(img, { scale: 1.15 }, {
        scale: 1, duration: 1.4, ease: 'power2.out',
        scrollTrigger: { trigger: img, start: 'top 90%' }
      });
    });

    // Spotlight image reveal (clip-path wipe)
    gsap.fromTo('.spot-media img', { clipPath: 'inset(0 0 100% 0)' }, {
      clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'power4.inOut',
      scrollTrigger: { trigger: '.spot-media', start: 'top 80%' }
    });

    // About image reveal
    gsap.fromTo('.about-media .frame img', { scale: 1.25 }, {
      scale: 1, duration: 1.6, ease: 'power2.out',
      scrollTrigger: { trigger: '.about-media', start: 'top 80%' }
    });

    // Counters
    document.querySelectorAll('.counter').forEach((counter) => {
      const target = +counter.dataset.target;
      ScrollTrigger.create({
        trigger: counter,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target, duration: 2, ease: 'power2.out',
            onUpdate: () => { counter.textContent = Math.floor(obj.val).toLocaleString(); }
          });
        }
      });
    });
  }

  /* ---------------- PRELOADER ---------------- */
  window.addEventListener('load', () => {
    const pl = document.getElementById('preloader');
    gsap.to(pl, {
      opacity: 0, duration: .7, delay: .3, ease: 'power2.inOut',
      onComplete: () => { pl.style.display = 'none'; initAnimations(); }
    });
  });

  // Fallback in case load event already fired / assets slow
  setTimeout(() => {
    const pl = document.getElementById('preloader');
    if (pl && pl.style.display !== 'none') {
      gsap.to(pl, { opacity: 0, duration: .6, onComplete: () => { pl.style.display = 'none'; initAnimations(); } });
    }
  }, 3500);

})();