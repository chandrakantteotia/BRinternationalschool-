
'use strict';
gsap.registerPlugin(ScrollTrigger);
const lenis = new Lenis({ duration: 1.3, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

// Scroll progress bar
window.addEventListener('scroll', () => {
    document.getElementById('spb').style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight) * 100) + '%';
}, { passive: true });

// Preloader
(function () {
    const pre = document.getElementById('pre'), bar = pre.querySelector('.pre-bar'), sub = pre.querySelector('.pre-sub');
    pre.querySelectorAll('.pw').forEach((w, i) => setTimeout(() => w.classList.add('on'), i * 180));
    setTimeout(() => { bar.classList.add('on'); sub.classList.add('on'); }, 350);
    setTimeout(() => { pre.classList.add('gone'); initHero(); }, 2100);
})();

// Nav scroll
window.addEventListener('scroll', () => document.getElementById('nav').classList.toggle('sc', scrollY > 80), { passive: true });

// Campus tabs: toggle capsule when sticky
(function () {
    const sticky = document.getElementById('cp-tabs-sticky');
    if (!sticky) return;
    window.addEventListener('scroll', () => {
        sticky.classList.toggle('is-stuck', sticky.getBoundingClientRect().top <= 69);
    }, { passive: true });
})();

// Mobile hamburger
const ham = document.getElementById('nav-ham'), mm = document.getElementById('mm');
ham.addEventListener('click', () => {
    const open = mm.classList.toggle('open');
    ham.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', open);
    open ? lenis.stop() : lenis.start();
});
mm.querySelectorAll('.mm-lnk').forEach(l => l.addEventListener('click', () => {
    mm.classList.remove('open'); ham.classList.remove('open');
    ham.setAttribute('aria-expanded', 'false'); lenis.start();
}));

// Smooth scroll links
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const t = document.querySelector(a.getAttribute('href'));
        if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -80, duration: 1.4 }); }
    });
});

// Hero image sequence — disabled (replaced by drone video)
/* (function () {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const TOTAL = 300, frames = new Array(TOTAL);
    let cur = 0;
    function resize() { canvas.width = innerWidth; canvas.height = innerHeight; draw(cur); }
    window.addEventListener('resize', resize, { passive: true }); resize();
    function paint(img) {
        if (!img || !img.complete || !img.naturalWidth) return;
        const s = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
        const x = (canvas.width - img.naturalWidth * s) / 2, y = (canvas.height - img.naturalHeight * s) / 2;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.naturalWidth * s, img.naturalHeight * s);
    }
    function draw(idx) {
        if (frames[idx] && frames[idx].complete) { paint(frames[idx]); return; }
        for (let i = idx; i >= 0; i--) { if (frames[i] && frames[i].complete) { paint(frames[i]); break; } }
    }
    function load(i) { const img = new Image(); img.src = 'images/ezgif-frame-' + String(i + 1).padStart(3, '0') + '.jpg'; frames[i] = img; return img; }
    const f0 = load(0); f0.onload = () => paint(f0);
    for (let i = 1; i < 40; i++) load(i);
    let li = 40;
    const lazy = () => { if (li >= TOTAL) return; for (let e = Math.min(li + 12, TOTAL); li < e; li++)load(li); setTimeout(lazy, 250); };
    setTimeout(lazy, 1600);
    gsap.to({}, { ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom bottom', scrub: .4, onUpdate(self) { cur = Math.round(self.progress * (TOTAL - 1)); draw(cur); } } });
})(); */

// Hero entrance
function initHero() {
    setTimeout(() => document.getElementById('h-ey').classList.add('in'), 50);
    setTimeout(() => document.getElementById('h-l1').classList.add('in'), 200);
    setTimeout(() => document.getElementById('h-l2').classList.add('in'), 340);
    setTimeout(() => document.getElementById('h-rule').classList.add('in'), 580);
    setTimeout(() => document.getElementById('h-bot').classList.add('in'), 760);
}

// Intersection reveal
const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
}, { threshold: .14, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.rv,.rv-l,.rv-r,.cl').forEach(el => obs.observe(el));

// Counters
const cobs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target, tgt = +el.dataset.tgt, sfx = el.dataset.sfx || '';
        let v = 0; const step = tgt / (1800 / 16);
        const iv = setInterval(() => { v += step; if (v >= tgt) { v = tgt; clearInterval(iv); } el.textContent = Math.round(v) + sfx; }, 16);
        cobs.unobserve(el);
    });
}, { threshold: .5 });
document.querySelectorAll('.ach-big[data-tgt]').forEach(el => cobs.observe(el));

// Principal signature
new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) document.getElementById('pr-sp').classList.add('drawn'); });
}, { threshold: .5 }).observe(document.getElementById('principal'));

// Campus tabs
const facs = {
    library:   { icon: 'fa-book-open',    name: 'Digital Library &amp; Resource Centre',       desc: 'Over 20,000 titles, digital catalogues, e-book access and reading nooks &mdash; a sanctuary for lifelong learners.',                                   stats: ['20,000+ Books', 'E-Library', '24/7 Catalogue'],    img: 'ezgif-frame-010.jpg', tabImg: 'campus_library.jpg' },
    science:   { icon: 'fa-flask',         name: 'Advanced Science Laboratories',               desc: 'Three fully-equipped labs &mdash; Physics, Chemistry, Biology &mdash; with modern instruments from Class VI onwards.',                                stats: ['3 Labs', 'Modern Equipment', 'Expert Staff'],       img: 'ezgif-frame-060.jpg', tabImg: 'campus_science_lab.jpg' },
    computer:  { icon: 'fa-laptop-code',   name: 'Technology &amp; Computer Centre',            desc: '100+ workstations, high-speed internet, coding and AI tools. Digital literacy built from an early age.',                                              stats: ['100+ Stations', 'High-Speed Wi-Fi', 'AI &amp; Coding'],  img: 'ezgif-frame-110.jpg', tabImg: 'campus_computer_lab.jpg' },
    sports:    { icon: 'fa-futbol',        name: 'Sports Complex &amp; Grounds',                desc: 'Cricket, football, basketball, badminton and indoor sports. Professional coaches year-round.',                                                         stats: ['5+ Arenas', 'Pro Coaching', 'State Champions'],     img: 'ezgif-frame-160.jpg', tabImg: 'campus_sports.jpg' },
    auditorium:{ icon: 'fa-masks-theater', name: 'Grand Auditorium',                            desc: '1,500-seat air-conditioned auditorium with professional lighting and sound for all school events.',                                                    stats: ['1,500 Seats', 'Pro AV', 'Year-Round Events'],      img: 'ezgif-frame-210.jpg', tabImg: 'campus_auditorium.jpg' },
    transport: { icon: 'fa-bus',           name: 'Safe GPS-Tracked Transport',                  desc: '30+ buses with trained drivers, lady attendants, and real-time GPS covering Hapur&ndash;Meerut corridor.',                                            stats: ['30+ Buses', 'GPS Tracked', 'Lady Attendants'],     img: 'ezgif-frame-260.jpg', tabImg: 'campus_transport.jpg' },
};
document.querySelectorAll('.cp-tab').forEach(btn => btn.addEventListener('click', () => {
    const d = facs[btn.dataset.fac]; if (!d) return;
    document.querySelectorAll('.cp-tab').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    const vimg = document.getElementById('cp-vimg'), det = document.getElementById('cp-detail');
    vimg.style.opacity = '.3'; det.classList.add('dim');
    setTimeout(() => {
        vimg.src = 'images/' + d.img; vimg.style.opacity = '1';
        // Update icon
        const iconEl = document.getElementById('cp-icon');
        iconEl.innerHTML = `<i class="fa-solid ${d.icon} fa-2x"></i>`;
        document.getElementById('cp-name').innerHTML = d.name;
        document.getElementById('cp-desc').innerHTML = d.desc;
        ['cs1', 'cs2', 'cs3'].forEach((id, i) => { const el = document.getElementById(id); if (el) el.innerHTML = d.stats[i]; });
        // Update tab image panel
        const tabImg = document.getElementById('cp-tab-img');
        if (tabImg && d.tabImg) { tabImg.style.opacity = '0'; tabImg.src = 'images/' + d.tabImg; tabImg.onload = () => { tabImg.style.opacity = '1'; }; }
        det.classList.remove('dim');
    }, 360);
}));

// Student life — infinite auto-scroll carousel
(function () {
    const track = document.getElementById('sl-track');
    if (!track) return;

    // Clone all cards for seamless infinite loop
    const cards = Array.from(track.children);
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    });

    // Auto-scroll speed (px per frame)
    const SPEED = 0.7;
    let paused = false;
    let rafId;
    let pos = 0;

    // Get the total width of the original set of cards
    function getHalfWidth() {
        let w = 0;
        const orig = Array.from(track.children).slice(0, cards.length);
        orig.forEach(c => { w += c.offsetWidth + 16; }); // 16 = gap
        return w;
    }

    function autoScroll() {
        if (!paused) {
            pos += SPEED;
            const half = getHalfWidth();
            if (pos >= half) pos = 0; // seamless reset
            track.scrollLeft = pos;
        }
        rafId = requestAnimationFrame(autoScroll);
    }

    autoScroll();

    // Pause on hover
    track.addEventListener('mouseenter', () => { paused = true; });
    track.addEventListener('mouseleave', () => { paused = false; });

    // Pause on touch
    track.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    track.addEventListener('touchend', () => { setTimeout(() => { paused = false; }, 1200); }, { passive: true });

    // Manual drag (also pauses auto)
    let dn = false, sx, sl2;
    track.addEventListener('mousedown', e => {
        dn = true; paused = true;
        sx = e.pageX - track.offsetLeft; sl2 = track.scrollLeft;
        track.classList.add('drg');
    });
    track.addEventListener('mouseup', () => {
        dn = false; track.classList.remove('drg');
        // Sync pos then resume
        pos = track.scrollLeft;
        setTimeout(() => { paused = false; }, 800);
    });
    track.addEventListener('mousemove', e => {
        if (!dn) return;
        e.preventDefault();
        pos = sl2 - (e.pageX - track.offsetLeft - sx) * 1.5;
        track.scrollLeft = pos;
    });

    // Arrow buttons
    document.getElementById('sl-prev').addEventListener('click', () => {
        pos = Math.max(0, pos - 360);
        track.scrollLeft = pos;
    });
    document.getElementById('sl-next').addEventListener('click', () => {
        pos += 360;
        track.scrollLeft = pos;
    });
})();

// Gallery lightbox
(function () {
    const lb = document.getElementById('lb'), lbI = document.getElementById('lb-img');
    const items = Array.from(document.querySelectorAll('.gm')), imgs = items.map(el => el.dataset.gi);
    let cur = 0;
    const open = i => { cur = i; lbI.src = imgs[i]; lb.classList.add('open'); document.body.style.overflow = 'hidden'; };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
    const prev = () => { cur = (cur - 1 + imgs.length) % imgs.length; lbI.src = imgs[cur]; };
    const nxt = () => { cur = (cur + 1) % imgs.length; lbI.src = imgs[cur]; };
    items.forEach((el, i) => { el.addEventListener('click', () => open(i)); el.addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open(i))); });
    document.getElementById('lb-close').addEventListener('click', close);
    document.getElementById('lb-prev').addEventListener('click', prev);
    document.getElementById('lb-next').addEventListener('click', nxt);
    lb.addEventListener('click', e => e.target === lb && close());
    document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') nxt(); });
})();

// Admission steps reveal
new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) document.querySelectorAll('.adm-st').forEach((s, i) => setTimeout(() => s.classList.add('in'), i * 150)); });
}, { threshold: .2 }).observe(document.getElementById('admissions'));

// Contact form
document.getElementById('ct-form').addEventListener('submit', e => {
    e.preventDefault();
    const btn = document.getElementById('ct-sub');
    btn.textContent = "Message Received - We'll be in touch within 24h";
    btn.classList.add('ok');
    setTimeout(() => { btn.textContent = 'Send Message'; btn.classList.remove('ok'); e.target.reset(); }, 4000);
});

// GSAP extras
gsap.from('.gm', { opacity: 0, y: 36, duration: .8, stagger: .05, ease: 'power2.out', scrollTrigger: { trigger: '.gal-grid', start: 'top 80%' } });
// News section - header reveal
gsap.from('#news .lbl, #news .ttl, #news .txt-lnk', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: { trigger: '#news', start: 'top 78%' }
});

// News entries - staggered slide-in from left with fade
gsap.from('.nw-entry', {
    opacity: 0,
    x: -40,
    duration: 0.75,
    stagger: 0.14,
    ease: 'power3.out',
    scrollTrigger: { trigger: '#news .nw-entry', start: 'top 82%' }
});

// News thumbnails - scale in with slight delay
gsap.from('.nw-thumb', {
    scale: 0.88,
    opacity: 0,
    duration: 0.85,
    stagger: 0.14,
    ease: 'power3.out',
    scrollTrigger: { trigger: '#news .nw-entry', start: 'top 82%' }
});

// Date column - fade in from right
gsap.from('.nw-dt', {
    opacity: 0,
    x: 20,
    duration: 0.7,
    stagger: 0.14,
    ease: 'power3.out',
    scrollTrigger: { trigger: '#news .nw-entry', start: 'top 82%' }
});
gsap.from('#footer .ft-top > *', { opacity: 0, y: 28, duration: .8, stagger: .1, ease: 'power2.out', scrollTrigger: { trigger: '#footer', start: 'top 85%' } });
