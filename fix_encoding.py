
# 1. Capsule Nav + 2. Rich animations throughout the whole site

with open('index.html', encoding='utf-8') as f:
    html = f.read()

# ============================================================
# PART 1 — CAPSULE / PILL NAV
# ============================================================

old_nav_css = """    /* ---- NAVIGATION ---- */
    #nav {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 600;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 24px 64px;
      transition: padding .45s var(--out), background .45s, box-shadow .45s;
    }

    #nav.sc {
      padding: 14px 64px;
      background: rgba(250, 248, 243, .96);
      backdrop-filter: blur(24px) saturate(1.5);
      box-shadow: 0 1px 0 var(--rule-lt);
    }"""

new_nav_css = """    /* ---- NAVIGATION — CAPSULE ---- */
    #nav {
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 600;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 32px;
      width: calc(100% - 80px);
      max-width: 1320px;
      padding: 14px 20px 14px 20px;
      border-radius: 60px;
      background: rgba(26, 23, 20, 0.55);
      backdrop-filter: blur(20px) saturate(1.6);
      border: 1px solid rgba(255,255,255,.1);
      box-shadow: 0 8px 40px rgba(0,0,0,.22);
      transition: top .45s var(--out), background .45s, box-shadow .45s, padding .45s var(--out), width .45s var(--out);
    }

    #nav.sc {
      top: 12px;
      width: calc(100% - 48px);
      background: rgba(250, 248, 243, .97);
      backdrop-filter: blur(28px) saturate(1.8);
      border-color: var(--rule-lt);
      box-shadow: 0 4px 32px rgba(28,20,16,.1);
    }"""

html = html.replace(old_nav_css, new_nav_css)

# Fix n-links — remove absolute positioning (capsule is flex so no need)
old_nlinks = """    .n-links {
      display: flex;
      align-items: center;
      gap: 36px;
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
    }"""
new_nlinks = """    .n-links {
      display: flex;
      align-items: center;
      gap: 28px;
      flex: 1;
      justify-content: center;
    }"""
html = html.replace(old_nlinks, new_nlinks)

# Adjust logo badge size slightly smaller for capsule
html = html.replace(
    '      width: 40px;\n      height: 40px;\n      border-radius: 50%;\n      background: var(--bronze);',
    '      width: 36px;\n      height: 36px;\n      border-radius: 50%;\n      background: var(--bronze);'
)

# Logo name slightly smaller
html = html.replace(
    '    .n-logo-name {\n      font-family: var(--serif);\n      font-size: 16px;',
    '    .n-logo-name {\n      font-family: var(--serif);\n      font-size: 15px;'
)

# CTA button — make it a pill too
old_cta = """    .n-cta {
      font-family: var(--ui);
      font-size: 10.5px;
      font-weight: 600;
      letter-spacing: .12em;
      text-transform: uppercase;
      padding: 10px 22px;
      border: 1.5px solid rgba(255, 255, 255, .3);
      color: rgba(255, 255, 255, .85);
      border-radius: 2px;
      transition: all .3s;
      white-space: nowrap;
    }
    .n-cta:hover { background: rgba(255, 255, 255, .12); color: #fff; border-color: rgba(255, 255, 255, .7); }
    #nav.sc .n-cta { color: var(--ink); border-color: var(--rule); }
    #nav.sc .n-cta:hover { background: var(--ink); color: #fff; border-color: var(--ink); }"""
new_cta = """    .n-cta {
      font-family: var(--ui);
      font-size: 10px;
      font-weight: 600;
      letter-spacing: .12em;
      text-transform: uppercase;
      padding: 9px 20px;
      background: var(--bronze);
      color: #fff;
      border: none;
      border-radius: 40px;
      transition: all .3s var(--out);
      white-space: nowrap;
      flex-shrink: 0;
    }
    .n-cta:hover { background: var(--bronze-lt); transform: scale(1.04); }
    #nav.sc .n-cta { background: var(--bronze); color: #fff; }
    #nav.sc .n-cta:hover { background: var(--bronze-lt); }"""
html = html.replace(old_cta, new_cta)

# Mobile — adjust nav top for capsule
old_mob_nav = """      #nav{padding:20px 40px}\n      #nav.sc{padding:12px 40px}"""
new_mob_nav = """      #nav{top:12px;width:calc(100% - 32px);padding:10px 16px;border-radius:40px}
      #nav.sc{top:8px;width:calc(100% - 24px)}"""
html = html.replace(old_mob_nav, new_mob_nav)

# ============================================================
# PART 2 — RICH ANIMATIONS ACROSS THE WHOLE SITE
# ============================================================

old_gsap_block = "// GSAP extras\ngsap.from('.gm',"

new_animations = """// ============================================================
// RICH ANIMATIONS — WHOLE SITE
// ============================================================

// --- NAV entrance ---
gsap.from('#nav', { y: -80, opacity: 0, duration: 1, ease: 'power3.out', delay: 2.3 });

// --- WELCOME section ---
gsap.from('#welcome .sec-bar', { scaleX: 0, transformOrigin: 'left', duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '#welcome', start: 'top 80%' }
});
gsap.from('#welcome .display', { y: 50, opacity: 0, duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '#welcome .display', start: 'top 85%' }
});
gsap.from('#welcome .wl-pull', { x: -30, opacity: 0, duration: .9, ease: 'power3.out',
  scrollTrigger: { trigger: '#welcome .wl-pull', start: 'top 85%' }
});
gsap.from('#welcome .wl-li', { x: -24, opacity: 0, duration: .7, stagger: .1, ease: 'power3.out',
  scrollTrigger: { trigger: '#welcome .wl-li', start: 'top 85%' }
});
gsap.from('.wl-stat', { y: 40, opacity: 0, duration: .8, stagger: .1, ease: 'back.out(1.4)',
  scrollTrigger: { trigger: '.wl-stats', start: 'top 85%' }
});

// --- PRINCIPAL section ---
gsap.from('#principal .pr-num', { y: 40, opacity: 0, duration: 1.1, ease: 'power3.out',
  scrollTrigger: { trigger: '#principal', start: 'top 75%' }
});
gsap.from('#principal .pr-quote', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: .1,
  scrollTrigger: { trigger: '#principal .pr-quote', start: 'top 80%' }
});
gsap.from('#principal .pr-img', { scale: .94, opacity: 0, duration: 1.1, ease: 'power3.out',
  scrollTrigger: { trigger: '#principal .pr-img', start: 'top 80%' }
});

// --- ACADEMICS section ---
gsap.from('#academics .sec-bar', { scaleX: 0, transformOrigin: 'left', duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '#academics', start: 'top 80%' }
});
gsap.from('.ac-row', { x: -36, opacity: 0, duration: .75, stagger: .12, ease: 'power3.out',
  scrollTrigger: { trigger: '.ac-row', start: 'top 82%' }
});

// --- CAMPUS section ---
gsap.from('#campus .cp-viewer', { y: 40, opacity: 0, scale: .97, duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '#campus .cp-viewer', start: 'top 80%' }
});
gsap.from('.cp-tab', { y: 16, opacity: 0, duration: .6, stagger: .07, ease: 'power3.out',
  scrollTrigger: { trigger: '.cp-tabs', start: 'top 85%' }
});

// --- STUDENT LIFE section ---
gsap.from('#student-life .ttl', { y: 30, opacity: 0, duration: .9, ease: 'power3.out',
  scrollTrigger: { trigger: '#student-life .ttl', start: 'top 85%' }
});
gsap.from('.sl-card', { x: 60, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out',
  scrollTrigger: { trigger: '.sl-track', start: 'top 85%' }
});

// --- ACHIEVEMENTS section ---
gsap.from('#achievements .sec-bar', { scaleX: 0, transformOrigin: 'left', duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '#achievements', start: 'top 80%' }
});
gsap.from('#achievements .display', { y: 40, opacity: 0, duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '#achievements .display', start: 'top 80%' }
});
gsap.from('.ach-n', { y: 50, opacity: 0, duration: .8, stagger: .1, ease: 'back.out(1.2)',
  scrollTrigger: { trigger: '.ach-nums', start: 'top 80%' }
});
gsap.from('.ach-aw', { x: -24, opacity: 0, duration: .65, stagger: .08, ease: 'power3.out',
  scrollTrigger: { trigger: '.ach-list', start: 'top 82%' }
});

// --- GALLERY section ---
gsap.from('#gallery .sec-bar', { scaleX: 0, transformOrigin: 'left', duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '#gallery', start: 'top 80%' }
});
gsap.from('.gm', { scale: .88, opacity: 0, duration: .75, stagger: .055, ease: 'power3.out',
  scrollTrigger: { trigger: '.gal-grid', start: 'top 80%' }
});

// --- TESTIMONIALS section ---
gsap.from('#testimonials .ts-qm', { y: -20, opacity: 0, duration: .9, ease: 'power3.out',
  scrollTrigger: { trigger: '#testimonials', start: 'top 80%' }
});
gsap.from('#testimonials .ts-ftext', { y: 30, opacity: 0, duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '#testimonials .ts-ftext', start: 'top 82%' }
});
gsap.from('.ts-it', { x: 30, opacity: 0, duration: .7, stagger: .12, ease: 'power3.out',
  scrollTrigger: { trigger: '.ts-list', start: 'top 82%' }
});

// --- ADMISSIONS section ---
gsap.from('#admissions .ttl', { y: 30, opacity: 0, duration: .9, ease: 'power3.out',
  scrollTrigger: { trigger: '#admissions .ttl', start: 'top 82%' }
});
gsap.from('.adm-cta', { y: 40, opacity: 0, scale: .98, duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '.adm-cta', start: 'top 85%' }
});

// --- CONTACT section ---
gsap.from('#contact .ct-info > *', { y: 24, opacity: 0, duration: .7, stagger: .1, ease: 'power3.out',
  scrollTrigger: { trigger: '#contact .ct-info', start: 'top 82%' }
});
gsap.from('#contact .ct-card', { x: 40, opacity: 0, duration: 1, ease: 'power3.out',
  scrollTrigger: { trigger: '#contact .ct-card', start: 'top 82%' }
});
gsap.from('.ct-map', { y: 30, opacity: 0, duration: .9, ease: 'power3.out',
  scrollTrigger: { trigger: '.ct-map', start: 'top 85%' }
});

// --- FOOTER ---
gsap.from('#footer .ft-top > *', { y: 32, opacity: 0, duration: .8, stagger: .12, ease: 'power3.out',
  scrollTrigger: { trigger: '#footer', start: 'top 85%' }
});

// --- Section bars — sweep across ---
document.querySelectorAll('.sec-bar:not(#welcome .sec-bar):not(#academics .sec-bar):not(#achievements .sec-bar):not(#gallery .sec-bar)').forEach(bar => {
  gsap.from(bar, { scaleX: 0, transformOrigin: 'left', duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: bar, start: 'top 85%' }
  });
});

// GSAP extras (gallery, news, footer already covered above)
gsap.from('.gm',"""

html = html.replace(old_gsap_block, new_animations)

with open('index.html', 'w', encoding='utf-8', newline='') as f:
    f.write(html)

print(f"Done! File size: {len(html):,} bytes")
