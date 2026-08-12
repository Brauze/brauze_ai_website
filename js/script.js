/* ==========================================================================
   Brauze - site runtime
   Replaces the generated bundles that shipped with the original template.
   Everything here is plain ES2020: no framework, no build step, no dependencies.

   Modules
     theme     light / dark switching, persisted in localStorage
     reveal    fade-and-rise on scroll  (was: appear effects)
     chars     per-character headline reveal (was: split text)
     ticker    seamless marquee         (was: ticker component)
     pulse     staggered decorative bars
     anchors   smooth in-page scrolling
     nav       disclosure hook for the mobile menu
   ========================================================================== */

const EASE = 'cubic-bezier(.12, .23, .5, 1)';
const STORAGE_KEY = 'brauze-theme';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* -------------------------------------------------------------- theme ---- */

const theme = {
  get current() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  },

  /** Apply a theme and remember it. */
  set(next) {
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* private mode */ }
    for (const btn of document.querySelectorAll('[data-brauze-theme-toggle]')) {
      btn.setAttribute('aria-pressed', String(next === 'dark'));
      btn.setAttribute('title', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
    document.dispatchEvent(new CustomEvent('brauze:themechange', { detail: { theme: next } }));
  },

  toggle() {
    this.set(this.current === 'dark' ? 'light' : 'dark');
  },

  init() {
    // The inline <head> script already set the attribute, so there is no flash.
    // Re-apply through set() to sync the buttons' aria state.
    this.set(this.current);
    // Delegated from the document IN THE CAPTURE PHASE. Something inside the
    // exported header stops propagation while the event is still travelling
    // down, so a listener on the button itself - or any bubble-phase delegate -
    // never runs. Capturing at the document sees the click before that happens.
    document.addEventListener('click', e => {
      if (e.target.closest?.('[data-brauze-theme-toggle]')) this.toggle();
    }, true);
    // Follow the OS only while the visitor has not chosen for themselves.
    let stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch { /* ignore */ }
    if (!stored) {
      const dark = window.matchMedia('(prefers-color-scheme: dark)');
      dark.addEventListener?.('change', e => {
        try { if (localStorage.getItem(STORAGE_KEY)) return; } catch { /* ignore */ }
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      });
    }
  },
};

/* ------------------------------------------------------------- reveal ---- */

/** One observer drives every scroll-triggered effect on the page. */
function observe(elements, onEnter, rootMargin = '0px 0px -10% 0px') {
  if (!elements.length) return;
  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    elements.forEach(onEnter);
    return;
  }
  const io = new IntersectionObserver((entries, self) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      onEnter(entry.target);
      self.unobserve(entry.target);
    }
  }, { rootMargin, threshold: 0.01 });
  elements.forEach(el => io.observe(el));
}

function initReveal() {
  observe(
    [...document.querySelectorAll('.brauze-reveal')],
    el => el.classList.add('is-visible'),
  );
}

/* -------------------------------------------------------------- chars ---- */

/**
 * The template split headlines into one hidden <span> per letter. We group
 * those spans by their parent so each headline staggers on its own timeline.
 */
function initChars() {
  const groups = new Map();
  for (const span of document.querySelectorAll('.brauze-char')) {
    const parent = span.parentElement;
    if (!parent) continue;
    if (!groups.has(parent)) groups.set(parent, []);
    groups.get(parent).push(span);
  }

  for (const [parent, spans] of groups) {
    spans.forEach((span, i) => {
      span.style.setProperty('--brauze-char-delay', (i * 0.03).toFixed(3) + 's');
    });
    parent.dataset.brauzeChars = String(spans.length);
  }

  observe(
    [...groups.keys()],
    parent => groups.get(parent).forEach(s => s.classList.add('is-visible')),
    '0px 0px -5% 0px',
  );
}

/* ------------------------------------------------------------- ticker ---- */

/**
 * Duplicate the track once so translateX(-50%) loops without a visible seam,
 * then derive the duration from the content width to keep a constant speed.
 */
function initTicker() {
  const SPEED = 60; // pixels per second

  for (const track of document.querySelectorAll('.brauze-ticker-track')) {
    if (track.dataset.brauzeTicker === 'ready') continue;

    const items = [...track.children];
    if (!items.length) continue;

    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    track.style.setProperty('--brauze-marquee-gap', gap + 'px');

    for (const item of items) {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    }

    const distance = track.scrollWidth / 2;
    if (distance > 0) {
      track.style.setProperty('--brauze-marquee-duration', (distance / SPEED).toFixed(2) + 's');
    }
    track.dataset.brauzeTicker = 'ready';
  }
}

/* -------------------------------------------------------------- pulse ---- */

/** Stagger the decorative bars so they breathe instead of blinking in unison. */
function initPulse() {
  const bars = [...document.querySelectorAll('.brauze-pulse')];
  bars.forEach((bar, i) => {
    bar.style.setProperty('--brauze-pulse-delay', ((i % 12) * 0.18).toFixed(2) + 's');
  });
}

/* ------------------------------------------------------ hero (webgl) ---- */

/**
 * Restores the original WebGL hero scene.
 *
 * The scene is a compiled module we cannot hand-rewrite, so the original graph
 * (renderer + view layer + the scene component) is kept under js/vendor and
 * mounted into ONE container. That isolation matters: rendering the whole page
 * would re-inject the old generated class names and undo the brauze- rename.
 * Here the render tree is a single canvas, so nothing else is touched.
 *
 * Export names are minified and change on every republish, so the mount API is
 * feature-detected rather than hard-coded.
 */
const VENDOR = (() => {
  try { return new URL('vendor/', document.currentScript.src).href; }
  catch { return 'js/vendor/'; }
})();

const VIEW_MODULE = 'react.BpkJvQWg.mjs';
const FRAMER_MODULE = 'framer.BbCI5GDW.mjs';

/**
 * The scenes will not paint when mounted bare. In the original the component
 * sits inside two Framer wrappers - a viewport provider and a scoped container -
 * which supply the sizing context the renderer measures itself against.
 *
 * Their exports are minified, so they are located by shape: both are forwardRef
 * objects, and the scoped container is the one that accepts `isAuthoredByUser`.
 * Identified on the live template as framer.i (viewport) and framer.j (scoped).
 */
function findWrappers(framer) {
  const isForwardRef = v =>
    v && typeof v === 'object' && typeof v.$$typeof === 'symbol' &&
    String(v.$$typeof).includes('forward_ref');

  const refs = Object.entries(framer).filter(([, v]) => isForwardRef(v));
  return {
    viewport: framer.i && isForwardRef(framer.i) ? framer.i : (refs[1] && refs[1][1]) || null,
    scoped: framer.j && isForwardRef(framer.j) ? framer.j : (refs[0] && refs[0][1]) || null,
  };
}


/**
 * These bundles initialise lazily: their exported bindings stay undefined until
 * the no-argument initialiser is called. Run every initialiser before probing,
 * or createRoot simply is not there yet.
 */
function runLazyInit(mod) {
  for (const value of Object.values(mod)) {
    if (typeof value === 'function' && value.length === 0) {
      try { value(); } catch { /* already initialised, or not an initialiser */ }
    }
  }
}

/** Find createRoot: takes an element, returns something with render + unmount. */
function findCreateRoot(mod) {
  for (const value of Object.values(mod)) {
    if (typeof value !== 'function') continue;
    try {
      const probe = document.createElement('div');
      const root = value(probe);
      if (root && typeof root.render === 'function' && typeof root.unmount === 'function') {
        try { root.unmount(); } catch { /* fine */ }
        return value;
      }
    } catch { /* not this one */ }
  }
  return null;
}

/**
 * Find createElement.
 *
 * Checking only for `$$typeof` and `type === 'div'` is not enough: memo('div')
 * satisfies both and returns {$$typeof, type, compare}. Handing that to render()
 * throws "Objects are not valid as a React child". Match the element tag exactly.
 */
const REACT_ELEMENT = [
  Symbol.for('react.element'),
  Symbol.for('react.transitional.element'),
];

function findCreateElement(mod) {
  for (const value of Object.values(mod)) {
    if (typeof value !== 'function') continue;
    try {
      const el = value('div', null);
      if (el && REACT_ELEMENT.includes(el.$$typeof) && el.type === 'div' && 'props' in el) return value;
    } catch { /* not this one */ }
  }
  return null;
}

/** Mount every 3D instance this page declares. Returns how many drew. */
async function initHeroWebGL() {
  // a page opts in by declaring where its scene settings live
  const meta = document.querySelector('meta[name="brauze-scenes"]');
  if (!meta) return 0;

  const entries = (await fetch(meta.getAttribute('content')).then(r => r.json()))
    .filter(e => e.module);
  if (!entries.length) return 0;

  const view = await import(VENDOR + VIEW_MODULE);
  runLazyInit(view);
  const framer = await import(VENDOR + FRAMER_MODULE);
  runLazyInit(framer);
  const { viewport: Viewport, scoped: Scoped } = findWrappers(framer);

  const modules = {};
  for (const name of new Set(entries.map(e => e.module))) {
    modules[name] = await import(VENDOR + name);
    runLazyInit(modules[name]);
  }

  const createRoot = findCreateRoot(view);
  const createElement = findCreateElement(view);
  if (!createRoot || !createElement) throw new Error('mount API unavailable');

  // The scenes size themselves from their container when they mount. Mounting
  // before layout settles makes them build an empty scene they never rebuild,
  // so wait for the containers to have real dimensions first.
  await new Promise(resolve => {
    let waited = 0;
    const ready = () => entries.every(e => {
      const el = document.querySelector('.' + e.container);
      return !el || el.getBoundingClientRect().width > 1;
    });
    const tick = () => {
      if (ready() || (waited += 100) > 4000) return resolve();
      setTimeout(tick, 100);
    };
    tick();
  });

  /**
   * The scenes are built to blend additively, and it is enforced in two places.
   * The colour factors add the fragment to what is behind it, and the alpha
   * factors (Zero / One) stop the canvas alpha ever rising above the cleared 0.
   * Because the renderer is created with alpha:true the canvas is premultiplied,
   * so an all-zero alpha channel makes the browser composite the canvas onto the
   * page by addition no matter what the colour factors say. Additive light on a
   * light page is a no-op, which is why nothing can be darkened until all three
   * factors move together.
   *
   *   dark : src SrcAlpha / dst One,            alpha Zero / One  -> the original glow
   *   light: src SrcAlpha / dst OneMinusSrcAlpha, alpha One / OneMinusSrcAlpha
   *                                                  -> ordinary "over", can lay down ink
   *
   * The factors are baked into the material when the scene builds, so they have
   * to be set before anything mounts, and a theme change needs a remount rather
   * than just new props.
   */
  /**
   * Which ground is this scene actually drawn on?
   *
   * The light-mode treatments below exist because the page ground is light.
   * They are wrong for a scene sitting inside the dark band, which is on the
   * black it was authored against - and since the site ships light-only, the
   * light branch would otherwise apply there unconditionally. That is how the
   * burst ended up at strandOpacity 0: an override written for a light page,
   * applied to a scene on black.
   *
   * So the ground is read from the DOM rather than assumed from the theme.
   */
  const groundFor = container => {
    const el = document.querySelector('.' + container);
    return el && el.closest('.brauze-dark') ? 'dark' : theme.current;
  };

  const applyBlendForTheme = (ground) => {
    const light = (ground || theme.current) === 'light';
    globalThis.__brauzeBlendDst = light ? 205 : 201;
    globalThis.__brauzeBlendSrcAlpha = light ? 201 : 200;
    globalThis.__brauzeBlendDstAlpha = light ? 205 : 201;

    // Extra GLSL spliced into the strand's alpha when the page is light, doing
    // two things.
    //
    // Thinning the base: where the burst is dense, thousands of strands overlap.
    // Added together on black that is the glow the design wants; composited onto
    // a light page the same density silts up into a solid grey cloud that
    // swallows whatever sits over it. Scaling the base back keeps the falloff and
    // the shape while letting the page through.
    //
    // Lifting the lit: the dispersion colours are ADDED to the fragment, and an
    // added colour at these alphas composites to pastel. Making a lit fragment
    // opaque in proportion to how lit it is lets the pulse and the cursor
    // highlight read at the strength they do on black.
    globalThis.__brauzeInkAlpha = light
      ? '* 0.35 + max(color.r, max(color.g, color.b)) * 1.8'
      : '';
  };
  applyBlendForTheme();

  /** Assemble one scene's element tree for the theme currently applied. */
  const buildTree = entry => {
    const Component = modules[entry.module][entry.exportName];
    if (typeof Component !== 'function') return null;

    const forTheme = entry.themeProps && entry.themeProps[groundFor(entry.container)];
    const props = { ...entry.props, ...forTheme, style: { width: '100%', height: '100%' } };
    delete props.themeProps;

    // One scene draws a shape per slot child and swaps the matching card as
    // the section scrolls. Only the active card is server-rendered, so the
    // others are not in our markup at all - the bundle has to build them or
    // the shape morphs while the card never changes.
    if (props.slotFrom) {
      const build = modules[entry.module][props.slotFrom];
      if (typeof build === 'function') {
        try { props.slot = build(); } catch { /* fall through to the boxes */ }
      }
      delete props.slotFrom;
    }
    if (props.slotBoxes) {
      // Fallback: inert boxes at the original sizes. The scene measures its
      // children, so unsized ones make it build the canvas at 0x0, and an
      // empty slot makes it render an authoring placeholder instead.
      if (!props.slot) {
        props.slot = props.slotBoxes.map((box, i) =>
          createElement('div', { key: i, style: { width: box.width, height: box.height + 'px' } }));
      }
      delete props.slotBoxes;
    }

    let tree = createElement(Component, props);
    if (Scoped) {
      // The class has to stay - it carries the sizing the scene measures itself
      // against. But it nests a second element with that class inside the real
      // container, and some of those rules only resolve in the parent's flex row
      // (`flex: 1 0 0; width: 1px`). Out of that context the copy collapses to
      // the 1px and the scene builds at its 100px minimum. Filling the parent
      // restores the size the original measured.
      tree = createElement(Scoped, {
        className: entry.container,
        isAuthoredByUser: true,
        nodeId: entry.props.id || entry.container,
        scopeId: 'brauze',
        style: { width: '100%', height: '100%' },
      }, tree);
    }
    if (Viewport) tree = createElement(Viewport, {}, tree);
    return tree;
  };

  const roots = [];
  for (const entry of entries) {
    const holder = document.querySelector('.' + entry.container);
    if (!holder) continue;
    // the renderer originally drew into the innermost absolutely-placed div
    const mount = holder.querySelector('div[style*="position:absolute"]') || holder;

    // Not every candidate turns out to be a scene. Keep the server-rendered
    // markup so a component that never draws can be put back exactly as it was.
    const snapshot = mount.innerHTML;
    let root;
    try {
      // Per scene, not once for the page. The factors are baked into the
      // material as it is constructed, so a scene on black and a scene on the
      // light page cannot share one setting - it has to be right at the moment
      // each one builds.
      applyBlendForTheme(groundFor(entry.container));
      const tree = buildTree(entry);
      if (!tree) continue;
      root = createRoot(mount);
      root.render(tree);
    } catch {
      try { root && root.unmount(); } catch { /* ignore */ }
      mount.innerHTML = snapshot;
      continue;
    }
    roots.push({ root, mount, entry, snapshot });
  }
  if (!roots.length) return 0;

  // scenes build asynchronously; give them a window to produce a canvas
  await new Promise(resolve => {
    let waited = 0;
    const tick = () => {
      if (roots.every(r => r.mount.querySelector('canvas'))) return resolve();
      if ((waited += 150) > 9000) return resolve();
      setTimeout(tick, 150);
    };
    tick();
  });

  // nudge the renderers to re-measure now that everything is laid out
  await new Promise(r => setTimeout(r, 300));
  window.dispatchEvent(new Event('resize'));
  await new Promise(r => setTimeout(r, 600));

  // A canvas at the placeholder's minimum size means the component mounted into
  // a box with no layout - that renders as a stray sliver, so treat it as a miss
  // and restore the original markup.
  const MIN_W = 140, MIN_H = 100;
  let drew = 0;
  const failed = [];
  for (const r of roots) {
    const cv = r.mount.querySelector('canvas');
    if (cv && cv.width >= MIN_W && cv.height >= MIN_H) {
      drew++;
      r.mount.dataset.brauzeScene = r.entry.module.split('.')[0];
      // A scene that spans the viewport is a background band, not a panel, so
      // the light-theme plate behind it should not have rounded corners.
      if (cv.getBoundingClientRect().width >= window.innerWidth * 0.9)
        r.mount.dataset.brauzeSceneFullbleed = '';
    } else {
      try { r.root.unmount(); } catch { /* ignore */ }
      r.mount.innerHTML = r.snapshot;
      failed.push(r.entry.container);
    }
  }
  if (failed.length) console.warn('[brauze] scenes that did not draw:', failed.join(', '));

  // Switching theme changes both the colour the scenes draw at and the blend
  // factor their materials were built with. The factor is fixed at build time,
  // so each scene is torn down and mounted again rather than re-rendered.
  const live = roots.filter(r => r.mount.dataset.brauzeScene !== undefined);
  let swapping = false;
  document.addEventListener('brauze:themechange', () => {
    if (swapping) return;          // a rebuild mid-rebuild would strand a context
    swapping = true;
    applyBlendForTheme();
    for (const r of live) {
      try {
        r.root.unmount();
        const tree = buildTree(r.entry);
        if (!tree) continue;
        r.root = createRoot(r.mount);
        r.root.render(tree);
      } catch { /* leave this one as it was and keep the rest going */ }
    }
    // give the new contexts a moment before another swap is allowed
    setTimeout(() => { swapping = false; }, 400);
  });

  return drew;
}

/* ------------------------------------------------------------ anchors ---- */

function initAnchors() {
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: reduceMotion.matches ? 'auto' : 'smooth',
      block: 'start',
    });
    history.pushState(null, '', id);
  });
}

/* ---------------------------------------------------------------- nav ---- */

/**
 * The menus were a React state machine. Two different things are left behind.
 *
 * The tablet and mobile accordions ARE in the markup, along with the CSS for
 * their open state - the original just swapped a variant class, so all that is
 * missing is something to swap it. Those are toggled directly rather than
 * through a hidden/is-open contract of our own, because neither has any rule in
 * this stylesheet and the authored `display:flex` would beat `[hidden]` anyway.
 *
 * The desktop panels are NOT in the markup at all - only their triggers are.
 * Rather than retype the links, the accordion's already-rendered contents are
 * cloned into a panel, so every href, icon and description comes with it and
 * cannot drift from the mobile menu.
 */

/** Variant class that represents "open" for each accordion. */
const MENU_VARIANTS = [
  { section: '.brauze-features-section', open: 'brauze-fx-v-11vd6zm' },
  { section: '.brauze-resources-section', open: 'brauze-fx-v-1fohrme' },
];

/**
 * The first menu becomes Industries. These are placeholders with the right
 * shape and count, so the layout is real and the copy pass is a find-and-replace
 * rather than a rebuild. Point the hrefs at real pages as they are written.
 */
const INDUSTRIES = [
  { label: 'Financial services', blurb: 'Risk, reporting and reconciliation' },
  { label: 'Healthcare', blurb: 'Patient, claims and clinical data' },
  { label: 'Retail & e-commerce', blurb: 'Catalogue, orders and returns' },
  { label: 'Manufacturing', blurb: 'Production, quality and supply' },
  { label: 'Logistics', blurb: 'Fleet, freight and fulfilment' },
  { label: 'Telecommunications', blurb: 'Network, usage and billing' },
  { label: 'Energy & utilities', blurb: 'Grid, metering and assets' },
  { label: 'Public sector', blurb: 'Services, records and reporting' },
  { label: 'Media', blurb: 'Audience, rights and revenue' },
];

/** A third menu, for the company pages the footer already links to. */
const COMPANY = [
  { label: 'About', href: 'about-us.html', blurb: 'Who we are' },
  { label: 'Careers', href: 'careers.html', blurb: 'Work with us' },
  { label: 'Blog', href: 'blog.html', blurb: 'What we are thinking' },
  { label: 'Contact', href: 'contact-us.html', blurb: 'Talk to us' },
];

/**
 * Build a menu panel's contents.
 *
 * The existing menu entries carry an icon, a label and a description, and that
 * treatment is the design. So rather than authoring bare links, one real entry
 * is used as a stencil and its text swapped - every entry then keeps the icon,
 * the spacing and the hover state for free. Only if no stencil is available
 * does it fall back to plain rows.
 */
function menuList(items, prefix, stencil) {
  const wrap = document.createElement('div');
  wrap.className = 'brauze-desktop-menu__inner';

  for (const it of items) {
    let node;
    if (stencil) {
      node = stencil.cloneNode(true);
      // the first two text-bearing nodes are the label and its description
      const texts = [...node.querySelectorAll('p, span, h3, h4')]
        .filter(el => el.children.length === 0 && el.textContent.trim());
      if (texts[0]) texts[0].textContent = it.label;
      if (texts[1]) texts[1].textContent = it.blurb || texts[1].textContent;
      const link = node.matches('a') ? node : node.querySelector('a');
      if (link) {
        if (it.href) link.href = prefix + it.href;
        else { link.removeAttribute('href'); link.setAttribute('aria-disabled', 'true'); }
      }
    } else {
      node = document.createElement('a');
      node.className = 'brauze-desktop-menu__item';
      if (it.href) node.href = prefix + it.href;
      else node.setAttribute('aria-disabled', 'true');
      const label = document.createElement('span');
      label.className = 'brauze-desktop-menu__label';
      label.textContent = it.label;
      node.appendChild(label);
      if (it.blurb) {
        const blurb = document.createElement('span');
        blurb.className = 'brauze-desktop-menu__blurb';
        blurb.textContent = it.blurb;
        node.appendChild(blurb);
      }
    }
    wrap.appendChild(node);
  }
  return wrap;
}

/** One existing menu entry, to copy the icon-and-text treatment from. */
function menuStencil(source) {
  if (!source) return null;
  const first = source.querySelector('a[href]');
  if (!first) return null;
  const row = first.closest('div') && first.closest('div') !== source
    ? first.closest('div')
    : first;
  return row.cloneNode(true);
}

/** Pages sit at different depths, so links need the right number of hops up. */
function pagePrefix() {
  const path = location.pathname.replace(/\/[^/]*$/, '/');
  const depth = path.split('/').filter(Boolean).length;
  const marker = document.querySelector('meta[name="brauze-scenes"]');
  if (marker) {
    const up = (marker.getAttribute('content') || '').match(/^(\.\.\/)+/);
    if (up) return up[0];
  }
  return depth > 1 ? '' : '';
}

/**
 * Mark a non-semantic trigger up as a button. Activation itself is delegated
 * from the document, because listeners bound directly to nodes inside the
 * exported header never receive their clicks.
 */
function markAsButton(el, label) {
  el.setAttribute('role', 'button');
  if (!el.hasAttribute('aria-expanded')) el.setAttribute('aria-expanded', 'false');
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
  if (label && !el.hasAttribute('aria-label')) el.setAttribute('aria-label', label);
}

/** Toggle an accordion section from its trigger. */
function toggleAccordion(trigger) {
  const spec = MENU_VARIANTS.find(v => trigger.closest(v.section));
  const root = trigger.closest('.brauze-closed-9');
  if (!spec || !root) return;
  const open = root.classList.toggle(spec.open);
  trigger.setAttribute('aria-expanded', String(open));
}

/** Which variant class opens a given mobile sheet. */
function sheetVariant(root) {
  return root.classList.contains('brauze-mobile-closed-state')
    ? 'brauze-fx-v-f7y5qv'
    : 'brauze-fx-v-1884w20';
}

function closeSheets() {
  for (const btn of document.querySelectorAll('.brauze-mobile-button')) {
    const root = btn.closest('.brauze-desktop-9');
    if (!root) continue;
    root.classList.remove(sheetVariant(root));
    btn.setAttribute('aria-expanded', 'false');
  }
}

function initAccordions() {
  const triggers = document.querySelectorAll('a.brauze-closed-8:not([href])');
  for (const t of triggers) markAsButton(t);
  return triggers.length;
}

function initMobileSheet() {
  const buttons = document.querySelectorAll('.brauze-mobile-button');
  for (const b of buttons) markAsButton(b, 'Menu');

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheets(); });
  // the sheet is a small-screen affordance; leaving it open past the breakpoint
  // strands it on top of the desktop layout
  window.addEventListener('resize', () => { if (window.innerWidth >= 1200) closeSheets(); });
  return buttons.length;
}

/** One delegated handler for every menu control on the page. */
function initMenuDelegation() {
  const activate = target => {
    const sheetBtn = target.closest('.brauze-mobile-button');
    if (sheetBtn) {
      const root = sheetBtn.closest('.brauze-desktop-9');
      if (!root) return true;
      const open = root.classList.toggle(sheetVariant(root));
      sheetBtn.setAttribute('aria-expanded', String(open));
      return true;
    }
    const acc = target.closest('a.brauze-closed-8:not([href])');
    if (acc) { toggleAccordion(acc); return true; }
    return false;
  };

  // capture phase: see the click before the header stops it travelling down
  document.addEventListener('click', e => {
    if (activate(e.target)) e.preventDefault();
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    const el = e.target;
    if (!el.closest?.('.brauze-mobile-button, a.brauze-closed-8:not([href])')) return;
    if (activate(el)) e.preventDefault();
  }, true);
}

function initDesktopMenus() {
  const SOURCES = [
    { slot: '.brauze-features-slot', from: '.brauze-features-section .brauze-section-contents-2' },
    { slot: '.brauze-resources-slot', from: '.brauze-resources-section .brauze-section-contents' },
  ];
  const items = [];
  const prefix = pagePrefix();

  for (const { slot, from } of SOURCES) {
    const host = document.querySelector(slot);
    const source = document.querySelector(from);
    const trigger = host && host.querySelector('a.brauze-ghost-lg-3:not([href])');
    if (!host || !source || !trigger) continue;
    if (host.querySelector('.brauze-desktop-menu')) continue;   // already built

    const panel = document.createElement('div');
    panel.className = 'brauze-desktop-menu';
    let inner;
    if (slot === '.brauze-features-slot') {
      // this menu is Industries now: no product list in the markup matches it,
      // so the entries are built from data - but off a stencil taken from a
      // real entry, so they keep the icon treatment the design already has
      inner = menuList(INDUSTRIES, prefix, menuStencil(source));
      panel.classList.add('brauze-desktop-menu--wide');
      const label = trigger.querySelector('p, span');
      if (label) label.textContent = 'Industries';
    } else {
      inner = source.cloneNode(true);
      // the source classes carry the accordion's collapsed height; drop them so
      // the clone lays out at its natural size
      inner.className = 'brauze-desktop-menu__inner';
      inner.removeAttribute('style');
    }
    panel.appendChild(inner);
    host.appendChild(panel);

    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    items.push({ host, trigger });
  }

  // Company is a new menu: clone an existing nav item so it inherits every
  // style and hover state, then give it its own trigger and panel.
  const menu = document.querySelector('.brauze-navigation-menu');
  const model = document.querySelector('.brauze-resources-slot');
  if (menu && model && !document.querySelector('.brauze-company-slot')) {
    const slot = model.cloneNode(true);
    slot.classList.remove('brauze-resources-slot', 'is-open');
    slot.classList.add('brauze-company-slot');
    slot.querySelector('.brauze-desktop-menu')?.remove();
    const trig = slot.querySelector('a.brauze-ghost-lg-3');
    if (trig) {
      trig.removeAttribute('href');
      const label = trig.querySelector('p, span');
      if (label) label.textContent = 'Company';
      trig.setAttribute('aria-haspopup', 'true');
      trig.setAttribute('aria-expanded', 'false');
      const panel = document.createElement('div');
      panel.className = 'brauze-desktop-menu';
      // stencil from the features list, not resources: the resources rows are
      // group headers and carry no icon, so cloning those loses the treatment
      const src = document.querySelector('.brauze-features-section .brauze-section-contents-2');
      panel.appendChild(menuList(COMPANY, prefix, menuStencil(src)));
      slot.appendChild(panel);
      // Company belongs with the other "about us" items, not tacked on the end
      // after Pricing and About. Insert it before the first plain link instead
      // of appending, so the two dropdowns stay together at the front.
      const plain = [...menu.children].find(c =>
        !c.classList.contains('brauze-features-slot') &&
        !c.classList.contains('brauze-resources-slot'));
      if (plain) menu.insertBefore(slot, plain);
      else menu.appendChild(slot);
      items.push({ host: slot, trigger: trig });
    }
  }

  if (!items.length) return 0;

  const closeAll = except => {
    for (const it of items) {
      if (it.host === except) continue;
      it.host.classList.remove('is-open');
      it.trigger.setAttribute('aria-expanded', 'false');
    }
  };
  const setOpen = (it, open) => {
    it.host.classList.toggle('is-open', open);
    it.trigger.setAttribute('aria-expanded', String(open));
    if (open) closeAll(it.host);
  };

  for (const it of items) {
    // hover reaches the header fine; only click is swallowed on the way down
    it.host.addEventListener('mouseenter', () => setOpen(it, true));
    it.host.addEventListener('mouseleave', () => setOpen(it, false));
    it.host.addEventListener('focusout', e => {
      if (!it.host.contains(e.relatedTarget)) setOpen(it, false);
    });
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(null); });
  // capture, for the same reason as the other menu handlers
  document.addEventListener('click', e => {
    const host = e.target.closest?.('.brauze-features-slot, .brauze-resources-slot');
    if (!host) { closeAll(null); return; }
    const it = items.find(x => x.host === host);
    // a click on the trigger itself toggles; a click on a real link passes through
    if (it && !e.target.closest('a[href]')) {
      e.preventDefault();
      setOpen(it, !host.classList.contains('is-open'));
    }
  }, true);
  return items.length;
}

/** The header only draws its bottom rule once the page has left the top. */
function initStickyHeader() {
  const nav = document.querySelector('.brauze-nav-stack');
  if (!nav) return;
  const sync = () => nav.classList.toggle('is-stuck', window.scrollY > 8);
  window.addEventListener('scroll', sync, { passive: true });
  sync();
}

function initNav() {
  initAccordions();
  initMobileSheet();
  initDesktopMenus();
  initMenuDelegation();
  initStickyHeader();
}

/* --------------------------------------------------------------- hero ---- */

/**
 * Set the hero up as two columns: the headline carries the left, its supporting
 * paragraph sits to the right of it.
 *
 * The block that holds them both is found from the h1 rather than by class,
 * because those class names are generated fresh on every build - keying layout
 * to one would work until the next run. Tagging the node here and styling the
 * tag keeps the two apart.
 */
function initHeroLayout() {
  const hero = document.querySelector('[data-brauze-name="Hero"]');
  const h1 = hero && hero.querySelector('h1');
  if (!h1) return;

  // walk out from the headline to the first ancestor that also holds the
  // paragraph - that is the block to split
  let node = h1.parentElement;
  for (let hops = 0; node && hops < 6; hops++, node = node.parentElement) {
    const kids = [...node.children];
    if (kids.length < 2) continue;
    const holdsHeadline = kids.some(k => k.contains(h1));
    const holdsCopy = kids.some(k => !k.contains(h1) && k.querySelector('p'));
    if (holdsHeadline && holdsCopy) {
      node.classList.add('brauze-hero-split');
      // the column the headline is in, so the CSS can size the two differently
      for (const k of kids) k.classList.add(k.contains(h1) ? 'brauze-hero-lead' : 'brauze-hero-aside');

      // Every level between the split and the band carries its own pixel width,
      // so widening the split alone does nothing - it is still 100% of a capped
      // parent. Tag the chain up to the band and release the whole run at once.
      for (let up = node; up && up !== hero; up = up.parentElement) {
        up.classList.add('brauze-hero-wide');
      }

      // The hero was a two-column grid with a scene on the right. That scene is
      // gone, but its box is still here holding half the row, so the text can
      // never widen past its own track however it is styled. Retire any sibling
      // column that is now empty - measured, not assumed, so a column that still
      // has something in it is left alone.
      let scan = node;
      while (scan && scan.parentElement) {
        const parent = scan.parentElement;
        const cs = getComputedStyle(parent);
        if (cs.display === 'grid' || (cs.display === 'flex' && cs.flexDirection === 'row')) {
          for (const col of parent.children) {
            if (col.contains(h1)) continue;
            const empty = !col.querySelector('canvas, img, svg, video') && !col.textContent.trim();
            if (empty && col.getBoundingClientRect().width > 1) col.classList.add('brauze-hero-empty');
          }

          // Hiding the column is only half of it. The export declares two
          // explicit tracks, and display:none retires the item while the track
          // it sat in stays exactly where it was - so the text keeps one half
          // of the row and the other half is simply blank. Count what is still
          // standing, remembering that a display:contents wrapper is not itself
          // a column but its children are, and if only one survives say so on
          // the parent, which is where the template can actually be collapsed.
          const live = [];
          for (const col of parent.children) {
            const display = getComputedStyle(col).display;
            if (display === 'none') continue;
            if (display === 'contents') {
              for (const inner of col.children) {
                if (getComputedStyle(inner).display !== 'none') live.push(inner);
              }
            } else {
              live.push(col);
            }
          }
          if (live.length <= 1) parent.classList.add('brauze-hero-solo');
          break;
        }
        scan = parent;
      }
      return;
    }
  }
}

/**
 * The dark band peeks into the hero as an inset panel and straightens to full
 * bleed as it is scrolled through. The CSS does the drawing; this only reports
 * how far through it we are, so with no JS the band renders finished rather
 * than stuck halfway.
 */
function initBandFill() {
  const band = document.querySelector('.brauze-dark');
  if (!band || reduceMotion.matches) return;

  // Where the band's top sits before anything has been scrolled. Progress is
  // measured against how far it has risen from there, not against the
  // viewport: viewport intersection has the panel already two-thirds filled on
  // first paint, because it is on screen the moment the page opens. Against
  // rest, it starts fully inset and straightens as you scroll - which is the
  // whole gesture.
  let rest = 0;
  const measure = () => {
    rest = band.getBoundingClientRect().top + window.scrollY;
  };

  const sync = () => {
    const header = document.querySelector('.brauze-header, header');
    const stick = header ? header.getBoundingClientRect().height : 72;
    // it is finished by the time its top edge reaches the header
    const travel = Math.max(1, rest - stick);
    const p = window.scrollY / travel;
    band.style.setProperty('--brauze-fill', String(Math.min(1, Math.max(0, p))));
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; sync(); });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { measure(); onScroll(); }, { passive: true });
  measure();
  sync();
  // the band's resting position moves once fonts land and the scenes size
  // themselves, so take it again rather than trusting the first read
  (document.fonts?.ready ?? Promise.resolve()).then(() => { measure(); sync(); });
  setTimeout(() => { measure(); sync(); }, 1200);
}

/* -------------------------------------------------------------- entry ---- */

const ENTRY_KEY = 'brauze-entry-seen';

/**
 * The entry overlay. It exists to give the page something finished to show
 * while the scenes load, so it must never be the thing that keeps you waiting:
 * it is plain markup, it is dismissible from the first frame, and the scene it
 * hosts is optional.
 *
 * Dismissal is remembered for the session so moving around the site does not
 * make you walk past it again.
 */
function initEntry() {
  const entry = document.getElementById('brauze-entry');
  if (!entry) return null;

  let seen = false;
  try { seen = sessionStorage.getItem(ENTRY_KEY) === '1'; } catch { /* private mode */ }
  if (seen) { entry.remove(); return null; }

  document.documentElement.classList.add('brauze-entry-open');

  const dismiss = () => {
    entry.classList.add('is-leaving');
    document.documentElement.classList.remove('brauze-entry-open');
    try { sessionStorage.setItem(ENTRY_KEY, '1'); } catch { /* ignore */ }
    const done = () => entry.remove();
    entry.addEventListener('transitionend', done, { once: true });
    // never leave the site unreachable if the transition does not fire
    setTimeout(done, 1200);
  };

  const panel = entry.querySelector('[data-brauze-entry-panel]');
  const title = entry.querySelector('[data-brauze-auth-title]');
  const prompt = entry.querySelector('[data-brauze-auth-prompt]');
  const swap = entry.querySelector('[data-brauze-auth-toggle]');
  let creating = false;

  const setPanel = open => {
    if (!panel) return;
    panel.hidden = !open;
    if (open) panel.querySelector('input')?.focus();
  };

  // capture phase, for the same reason the menus use it
  entry.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('[data-brauze-entry-dismiss]')) { dismiss(); return; }
    if (t.closest('[data-brauze-entry-login]')) { setPanel(true); return; }
    if (t.closest('[data-brauze-entry-close]')) { setPanel(false); return; }
    if (t.closest('[data-brauze-auth-toggle]')) {
      creating = !creating;
      if (title) title.textContent = creating ? 'Create an account' : 'Log in';
      if (prompt) prompt.textContent = creating ? 'Already have an account?' : 'New here?';
      if (swap) swap.textContent = creating ? 'Log in' : 'Create an account';
      return;
    }
    if (panel && !panel.hidden && !t.closest('.brauze-entry__auth-card')) setPanel(false);
  }, true);

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (panel && !panel.hidden) setPanel(false);
    else dismiss();
  });

  return entry.querySelector('[data-brauze-entry-scene]');
}

/* --------------------------------------------------------------- boot ---- */

function start() {
  // tells the <head> failsafe that the runtime is alive, so it keeps the
  // .brauze-js marker (and therefore the reveal animations) in place
  window.__brauzeBooted = true;
  theme.init();
  // first, so the overlay is interactive before any of the heavy work starts
  initEntry();
  initHeroLayout();
  initBandFill();
  initReveal();
  initChars();
  initPulse();
  initAnchors();
  initNav();

  // Original WebGL scene first; the hand-written canvas is the fallback for
  // file:// (module imports are blocked), missing WebGL, or a load failure.
  initHeroWebGL()
    .then(drew => { document.documentElement.dataset.brauzeScenes = String(drew); })
    .catch(err => {
      document.documentElement.dataset.brauzeScenes = 'error';
      console.error('[brauze] scene mount failed:', err);
    });
  // fonts change text width, which changes the marquee distance
  (document.fonts?.ready ?? Promise.resolve()).then(initTicker);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}

// Exposed so future pages can re-run a module after injecting markup.
window.Brauze = { theme, initReveal, initChars, initTicker, initPulse, initNav, initHeroWebGL, EASE };
