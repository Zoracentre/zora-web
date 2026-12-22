/* =========================================================
   ZORA — Shared data layer, money logic, UI helpers
   Frontend prototype · localStorage persistence
   ========================================================= */
const Z = {
  brand: {
    name: 'ZORA',
    motto: 'Everyday essentials. Delivered with trust.',
    phone1: '+254 727 714669',
    phone2: '+255 677 532140',
    email: 'zora@gmail.com',
    ig: '@zora.tanzania'
  },
  /* Monetization rules — sellers free to join, % commission only */
  rules: {
    commission: 0.06,       /* 6% per completed order */
    serviceFee: 500,        /* customer platform fee (TZS) */
    baseFare: 1500,         /* bodaboda base */
    perKm: 500,
    freeAbove: 100000,      /* free delivery threshold */
    intercity: 8000,        /* inter-city courier flat */
    otpDemo: '123456'       /* demo SMS OTP for all phones */
  },

  /* ---------- helpers ---------- */
  fmt: n => 'TZS ' + Math.round(n || 0).toLocaleString('en-US'),
  img(file) {
    const f = String(file || '').replace(/^.*\//, '');
    const depth = (location.pathname.match(/\/(seller|rider|admin|pages|shop)\//) || [])[1] ? '../' : '';
    return depth + 'shared/img/' + f;
  },
  rnd: (len = 4) => Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join(''),
  ago(ts) {
    const s = Math.floor((Date.now() - ts) / 1000);
    if (s < 60) return 'just now';
    if (s < 3600) return Math.floor(s / 60) + 'm ago';
    if (s < 86400) return Math.floor(s / 3600) + 'h ago';
    return Math.floor(s / 86400) + 'd ago';
  },
  $(s, r = document) { return r.querySelector(s); },
  $$(s, r = document) { return [...r.querySelectorAll(s)]; },
  toast(msg, ms = 2600) {
    let t = Z.$('#z-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'z-toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('show'), ms);
  },
  chip(label, type = '') {
    return `<span class="z-chip ${type}">${label}</span>`;
  },
  statusChip(st) {
    const map = {
      pending: ['Pending review', 'warn'],
      approved: ['Approved', 'success'],
      rejected: ['Rejected', 'danger'],
      suspended: ['Suspended', 'danger'],
      placed: ['Placed', 'muted'],
      accepted: ['Accepted', ''],
      packed: ['Packed · Ready', 'warn'],
      picked: ['In transit', ''],
      delivered: ['Delivered', 'success'],
      cancelled: ['Cancelled', 'danger'],
      refunded: ['Refunded', 'danger'],
      open: ['Open', 'warn'],
      resolved: ['Resolved', 'success']
    };
    const [l, t] = map[st] || [st, 'muted'];
    return Z.chip(l, t);
  },
  stars(n) {
    const full = Math.round(n || 0);
    return '<span class="text-warning">' + '★'.repeat(full) + '☆'.repeat(5 - full) + '</span>';
  },

  /* ---------- persistence ---------- */
  get db() {
    if (!Z._db) {
      try { Z._db = JSON.parse(localStorage.getItem('zora') || 'null'); } catch (e) { Z._db = null; }
      if (!Z._db || Z._db.v !== 6) { Z._db = Z.seed(); Z.save(); }
    }
    return Z._db;
  },
  save() { localStorage.setItem('zora', JSON.stringify(Z._db)); },
  reset() {
    localStorage.removeItem('zora');
    localStorage.removeItem('zsess');
    location.reload();
  },
  sess() { try { return JSON.parse(localStorage.getItem('zsess') || '{}'); } catch (e) { return {}; } },
  setSess(k, v) {
    const s = Z.sess();
    if (v == null) delete s[k]; else s[k] = v;
    localStorage.setItem('zsess', JSON.stringify(s));
  },

  /* ---------- seed data ---------- */
  seed() {
    const now = Date.now();
    const D = 86400000;
    return {
      v: 6,
      products: [
        { id: 1, s: 's1', name: 'Coastal Linen Kitenge Shirt', cat: 'Fashion', p: 45000, stock: 18, rating: 4.7, img: 'p1.jpg', brand: 'Serengeti Outfitters', region: 'Dar es Salaam', desc: 'Hand-tailored linen kitenge shirt. Breathable coastal fabric.' },
        { id: 2, s: 's1', name: 'Safari Canvas Daypack', cat: 'Safari', p: 89000, stock: 9, rating: 4.9, img: 'p2.jpg', brand: 'Serengeti Outfitters', region: 'Dar es Salaam', desc: 'Rugged canvas pack for day treks and city use.' },
        { id: 3, s: 's2', name: 'Kilimanjaro AA Coffee Pack', cat: 'Food', p: 28000, stock: 40, rating: 4.8, img: 'p3.jpg', brand: 'Arusha Roasters', region: 'Arusha', desc: 'Single-origin AA beans. 500g vacuum sealed.' },
        { id: 4, s: 's2', name: 'Northern Spice Gift Box', cat: 'Food', p: 34000, stock: 22, rating: 4.6, img: 'p4.jpg', brand: 'Arusha Roasters', region: 'Arusha', desc: 'Curated spices from the northern highlands.' },
        { id: 5, s: 's3', name: 'Wireless Earbuds Pro', cat: 'Electronics', p: 125000, stock: 14, rating: 4.5, img: 'p5.jpg', brand: 'TechHub Dar', region: 'Dar es Salaam', desc: 'ANC earbuds with 28h battery case.' },
        { id: 6, s: 's3', name: 'USB-C Power Bank 20k', cat: 'Electronics', p: 55000, stock: 30, rating: 4.4, img: 'p1.jpg', brand: 'TechHub Dar', region: 'Dar es Salaam', desc: 'Fast-charge 20,000mAh dual-port bank.' },
        { id: 7, s: 's1', name: 'Maasai Beaded Sandals', cat: 'Fashion', p: 38000, stock: 12, rating: 4.7, img: 'p2.jpg', brand: 'Serengeti Outfitters', region: 'Dar es Salaam', desc: 'Hand-beaded leather sandals. Unisex fit.' },
        { id: 8, s: 's2', name: 'Highland Honey 500ml', cat: 'Food', p: 18000, stock: 50, rating: 4.9, img: 'p3.jpg', brand: 'Arusha Roasters', region: 'Arusha', desc: 'Raw highland honey. Glass jar.' }
      ],
      sellers: {
        s1: { id: 's1', name: 'Serengeti Outfitters', owner: 'Grace Kimaro', phone: '0713000001', email: 'grace@serengeti.co.tz', region: 'Dar es Salaam', addr: 'Msasani, Dar', status: 'approved', pay: 'M-Pesa 0713000001', tin: 'TIN-101-442-118', gender: 'Female', bizType: 'Retail', withdrawn: 0, nida: '1988••••••42' },
        s2: { id: 's2', name: 'Arusha Roasters', owner: 'Daniel Mollel', phone: '0713000002', email: 'hello@arusharoasters.tz', region: 'Arusha', addr: 'Njiro, Arusha', status: 'approved', pay: 'Tigo Pesa 0713000002', tin: 'TIN-102-883-441', gender: 'Male', bizType: 'Food & Beverage', withdrawn: 0, nida: '1991••••••17' },
        s3: { id: 's3', name: 'TechHub Dar', owner: 'Peter Mwakyusa', phone: '0713000003', email: 'peter@techhub.tz', region: 'Dar es Salaam', addr: 'Sinza, Dar', status: 'approved', pay: 'Airtel Money 0713000003', tin: 'TIN-105-221-908', gender: 'Male', bizType: 'Electronics', withdrawn: 0, nida: '1990••••••63' },
        s4: { id: 's4', name: 'Zanzibar Craft Co', owner: 'Fatma Ali', phone: '0713000004', email: 'fatma@znzcraft.tz', region: 'Zanzibar', addr: 'Stone Town', status: 'pending', pay: 'M-Pesa 0713000004', tin: 'TIN-106-773-554', gender: 'Female', bizType: 'Handcraft', withdrawn: 0, nida: '1993••••••09' }
      },
      riders: {
        r1: { id: 'r1', name: 'Juma Hassan', phone: '0714000001', region: 'Dar es Salaam', plate: 'MC 482 BQR', license: 'DL-TZ-88211', nida: '1989••••••55', status: 'approved', paid: 0 },
        r2: { id: 'r2', name: 'Baraka Lyimo', phone: '0714000002', region: 'Arusha', plate: 'MC 117 DHK', license: 'DL-TZ-44190', nida: '1992••••••28', status: 'approved', paid: 0 },
        r3: { id: 'r3', name: 'Said Ally', phone: '0714000003', region: 'Dar es Salaam', plate: 'MC 903 CPL', license: 'DL-TZ-33012', nida: '1994••••••71', status: 'pending', paid: 0 }
      },
      customers: {
        '0712000001': { phone: '0712000001', name: 'Amina Mwinyi', addr: 'Masaki Peninsula, Dar es Salaam', region: 'Dar es Salaam', email: 'amina@example.com', gender: 'Female' },
        '0712000002': { phone: '0712000002', name: 'Neema Mushi', addr: 'Sinza C, Dar es Salaam', region: 'Dar es Salaam', email: '', gender: 'Female' }
      },
      orders: [
        {
          id: 'Z-1001', cust: '0712000001', s: 's2', items: [{ id: 3, q: 2 }],
          item: 56000, del: 8000, svc: 500, total: 64500, pay: 'M-Pesa',
          region: 'Dar es Salaam', addr: 'Masaki Peninsula, Dar es Salaam',
          status: 'delivered', t: now - 12 * D, rider: 'r1', pin: '4829', otp: '5521',
          settled: true, cashReturn: null
        },
        {
          id: 'Z-1002', cust: '0712000001', s: 's1', items: [{ id: 1, q: 1 }],
          item: 45000, del: 3000, svc: 500, total: 48500, pay: 'COD',
          region: 'Dar es Salaam', addr: 'Masaki Peninsula, Dar es Salaam',
          status: 'delivered', t: now - 5 * D, rider: 'r1', pin: '1177', otp: '3098',
          settled: false, cashReturn: null /* rider still holding COD cash */
        },
        {
          id: 'Z-1003', cust: '0712000002', s: 's3', items: [{ id: 5, q: 1 }],
          item: 125000, del: 2500, svc: 500, total: 128000, pay: 'Tigo Pesa',
          region: 'Dar es Salaam', addr: 'Sinza C, Dar es Salaam',
          status: 'packed', t: now - 3 * 3600000, rider: null, pin: '8831', otp: Z.rnd(4),
          settled: false, cashReturn: null
        },
        {
          id: 'Z-1004', cust: '0712000001', s: 's1', items: [{ id: 7, q: 1 }],
          item: 38000, del: 3000, svc: 500, total: 41500, pay: 'COD',
          region: 'Dar es Salaam', addr: 'Masaki Peninsula, Dar es Salaam',
          status: 'picked', t: now - 1 * 3600000, rider: 'r1', pin: '2290', otp: '7741',
          settled: false, cashReturn: null
        }
      ],
      cart: [],
      withdrawals: [],
      settlements: [], /* COD cash deposits / returns logged by admin */
      disputes: [
        { id: 'D-21', order: 'Z-1001', by: 'Amina Mwinyi', issue: 'One coffee pack arrived with a torn seal.', status: 'open', t: now - 10 * D },
        { id: 'D-22', order: 'Z-1002', by: 'Amina Mwinyi', issue: 'Shirt sizing felt smaller than listed.', status: 'open', t: now - 4 * D }
      ],
      config: {
        commission: 0.06,
        serviceFee: 500,
        baseFare: 1500,
        perKm: 500,
        freeAbove: 100000,
        intercity: 8000
      }
    };
  },

  prod(id) { return Z.db.products.find(p => p.id == id); },

  /* ---------- money logic ---------- */
  split(o) {
    const rate = Z.db.config.commission ?? Z.rules.commission;
    const c = Math.round(o.item * rate);
    return {
      commission: c,
      sellerNet: o.item - c,
      rider: o.del,
      platform: c + o.svc
    };
  },

  sellerWallet(sid) {
    let available = 0, pending = 0;
    Z.db.orders
      .filter(o => o.s === sid && !['cancelled', 'refunded'].includes(o.status))
      .forEach(o => {
        const net = Z.split(o).sellerNet;
        /* Available only after delivery OTP + (for COD) cash settled to platform or seller */
        const cleared = o.status === 'delivered' && (o.pay !== 'COD' || o.settled);
        if (cleared) available += net; else pending += net;
      });
    const withdrawn = Z.db.sellers[sid]?.withdrawn || 0;
    return { available: available - withdrawn, pending, withdrawn };
  },

  /**
   * Rider earnings are tracked for monthly payout by ZORA.
   * COD: rider collects cash; may return to seller OR deposit to ZORA.
   * Rider is NOT paid per-trip immediately — paid monthly.
   */
  riderWallet(rid) {
    const jobs = Z.db.orders.filter(o => o.rider === rid && o.status === 'delivered');
    const earned = jobs.reduce((a, o) => a + o.del, 0);
    const paid = Z.db.riders[rid]?.paid || 0;
    const codOpen = jobs.filter(o => o.pay === 'COD' && !o.settled);
    return {
      earned: earned - paid,          /* net due this month */
      lifetime: earned,
      paid,
      jobs: jobs.length,
      codOpen,
      cashHeld: codOpen.reduce((a, o) => a + o.item + o.svc, 0) /* item+fee still with rider */
    };
  },

  quote(cart, region) {
    const by = {};
    cart.forEach(c => {
      const p = Z.prod(c.id);
      if (!p) return;
      (by[p.s] = by[p.s] || []).push({ ...c, p });
    });
    const cfg = Z.db.config;
    return Object.entries(by).map(([sid, lines]) => {
      const item = lines.reduce((a, l) => a + l.p.p * l.q, 0);
      const sel = Z.db.sellers[sid];
      const same = sel.region === region;
      const km = same ? 6 : 0;
      let del = same ? (cfg.baseFare + cfg.perKm * km) : cfg.intercity;
      const free = item >= cfg.freeAbove;
      return {
        sid, sel, lines, item, same,
        del: free ? 0 : del,
        rawDel: del,
        free,
        svc: cfg.serviceFee,
        eta: same ? 'Today · 45–90 min (Bodaboda)' : '2–4 days (regional courier)'
      };
    });
  },

  /* ---------- router ---------- */
  router(views, def, after) {
    if (Z._go) removeEventListener('hashchange', Z._go);
    const go = Z._go = () => {
      const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
      const name = views[parts[0]] ? parts[0] : def;
      Z.view = name;
      const el = Z.$('#app');
      if (!el) return;
      el.innerHTML = views[name](...parts.slice(1).map(decodeURIComponent));
      window.scrollTo(0, 0);
      if (after) after(name, parts);
    };
    addEventListener('hashchange', go);
    go();
  },

  /* ---------- modals ---------- */
  modal(title, bodyHtml, okLabel, onOk) {
    let m = Z.$('#zmodal');
    if (m) m.remove();
    document.body.insertAdjacentHTML('beforeend', `
      <div class="modal fade" id="zmodal" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title fw-bold">${title}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">${bodyHtml}</div>
            <div class="modal-footer">
              <button type="button" class="btn btn-light" data-bs-dismiss="modal">Cancel</button>
              <button type="button" class="btn btn-primary" id="zmodal-ok">${okLabel || 'Confirm'}</button>
            </div>
          </div>
        </div>
      </div>`);
    const modal = new bootstrap.Modal(Z.$('#zmodal'));
    modal.show();
    Z.$('#zmodal-ok').onclick = async () => {
      const btn = Z.$('#zmodal-ok');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner-border spinner-border-sm"></span>';
      try {
        if (onOk) await onOk();
        modal.hide();
      } catch (e) {
        Z.toast(e.message || 'Something went wrong');
        btn.disabled = false;
        btn.textContent = okLabel || 'Confirm';
      }
    };
    Z.$('#zmodal').addEventListener('hidden.bs.modal', () => Z.$('#zmodal')?.remove());
  },

  /* ---------- OTP UI ---------- */
  otpForm(idPrefix = 'otp') {
    return `<div class="otp-row" id="${idPrefix}-row">
      ${[0,1,2,3,4,5].map(i => `<input maxlength="1" inputmode="numeric" pattern="[0-9]" data-i="${i}" autocomplete="one-time-code">`).join('')}
    </div>`;
  },
  bindOtp(idPrefix = 'otp') {
    const inputs = Z.$$(`#${idPrefix}-row input`);
    inputs.forEach((inp, i) => {
      inp.addEventListener('input', () => {
        inp.value = inp.value.replace(/\D/g, '').slice(0, 1);
        if (inp.value && i < inputs.length - 1) inputs[i + 1].focus();
      });
      inp.addEventListener('keydown', e => {
        if (e.key === 'Backspace' && !inp.value && i > 0) inputs[i - 1].focus();
      });
      inp.addEventListener('paste', e => {
        e.preventDefault();
        const t = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
        t.split('').forEach((c, j) => { if (inputs[j]) inputs[j].value = c; });
        if (t.length) inputs[Math.min(t.length, 5)].focus();
      });
    });
    return () => inputs.map(i => i.value).join('');
  },

  /* ---------- loading button helper ---------- */
  async withLoading(btn, fn) {
    if (!btn) return fn();
    const prev = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm"></span>';
    try {
      await new Promise(r => setTimeout(r, 450)); /* demo latency */
      return await fn();
    } finally {
      btn.disabled = false;
      btn.innerHTML = prev;
    }
  },

  /* ---------- footer ---------- */
  footer(base = '') {
    return `<footer class="z-footer">
      <div class="container">
        <div class="row g-4">
          <div class="col-md-4">
            <div class="d-flex align-items-center gap-2 mb-2">
              <img src="${base}shared/img/logo-final.png" alt="ZORA" width="36" height="36" style="border-radius:10px;object-fit:cover">
              <span class="text-white fw-bold fs-5">ZORA</span>
            </div>
            <p class="mb-1 small">${Z.brand.motto}</p>
            <p class="small mb-0 opacity-75">Multi-vendor marketplace & on-demand delivery across Tanzania.</p>
          </div>
          <div class="col-6 col-md-2">
            <h6>Shop</h6>
            <div class="d-flex flex-column gap-1 small">
              <a href="${base}index.html">Marketplace</a>
              <a href="${base}index.html#/categories">Categories</a>
              <a href="${base}pages/about.html">About us</a>
            </div>
          </div>
          <div class="col-6 col-md-2">
            <h6>Partners</h6>
            <div class="d-flex flex-column gap-1 small">
              <a href="${base}seller/index.html">Sell on ZORA</a>
              <a href="${base}rider/index.html">Ride with us</a>
              <a href="${base}admin/index.html">Admin</a>
            </div>
          </div>
          <div class="col-md-4">
            <h6>Contact</h6>
            <div class="small">
              <div>${Z.brand.phone1}</div>
              <div>${Z.brand.phone2}</div>
              <div>${Z.brand.email}</div>
              <div class="mt-1">${Z.brand.ig}</div>
            </div>
          </div>
        </div>
        <hr class="border-secondary opacity-25 my-4">
        <div class="d-flex flex-wrap justify-content-between gap-2 small opacity-75">
          <span>© ${new Date().getFullYear()} ZORA Tanzania</span>
          <span>
            <a href="${base}pages/terms.html">Terms</a> ·
            <a href="${base}pages/privacy.html">Privacy</a>
          </span>
        </div>
      </div>
    </footer>`;
  },

  /* ---------- splash (animated logo) ---------- */
  mountSplash(container, onDone) {
    const el = typeof container === 'string' ? Z.$(container) : container;
    if (!el) { onDone && onDone(); return; }
    el.innerHTML = `
      <div class="zora-splash" id="z-splash">
        <div class="zora-splash-inner">
          <div class="zora-splash-logo" id="z-splash-stage">
            <img src="shared/img/splash.jpg" alt="Mount Kilimanjaro" id="z-splash-bg">
            <svg viewBox="0 0 1000 1000" role="img" aria-label="ZORA">
              <defs>
                <linearGradient id="zg" x1="0" x2="1">
                  <stop offset="0" stop-color="#fff" stop-opacity="0"/>
                  <stop offset=".5" stop-color="#fff" stop-opacity=".9"/>
                  <stop offset="1" stop-color="#fff" stop-opacity="0"/>
                </linearGradient>
                <clipPath id="ztc">
                  <text x="500" y="300" text-anchor="middle" font-size="150" font-weight="700" letter-spacing="15">ZORA</text>
                </clipPath>
              </defs>
              <g id="z-stars" fill="#ffe7a8"></g>
              <text x="500" y="300" text-anchor="middle" font-size="150" font-weight="700" fill="#fff4dc"
                style="opacity:0;animation:splashName 1.4s 3.6s ease-out forwards;filter:drop-shadow(0 4px 8px rgba(0,0,0,.45))">ZORA</text>
              <g clip-path="url(#ztc)">
                <rect id="z-sweep" x="0" y="160" width="160" height="160" fill="url(#zg)" transform="skewX(-20)"
                  style="animation:zSweep 1.3s 5s ease-in-out forwards;transform:translateX(-400px) skewX(-20)"/>
              </g>
            </svg>
          </div>
          <div class="zora-splash-tag">${Z.brand.motto}</div>
          <div class="zora-splash-bar"></div>
        </div>
      </div>
      <style>@keyframes zSweep{to{transform:translateX(1400px) skewX(-20)}}</style>`;
    /* stars along arc */
    const g = Z.$('#z-stars');
    const n = 21, cx = 500, cy = 440, rx = 400, ry = 380;
    const NS = 'http://www.w3.org/2000/svg';
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1 + i / (n - 1));
      const x = cx + rx * Math.cos(a);
      const y = cy + ry * Math.sin(a);
      let d = '';
      for (let k = 0; k < 10; k++) {
        const r = k % 2 ? 8 : 19;
        const t = Math.PI / 5 * k - Math.PI / 2;
        d += (k ? 'L' : 'M') + (x + r * Math.cos(t)).toFixed(1) + ' ' + (y + r * Math.sin(t)).toFixed(1);
      }
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d + 'Z');
      p.setAttribute('class', 'star-pop');
      p.style.animationDelay = (1.4 + i * 0.1) + 's';
      g.appendChild(p);
    }
    const finish = () => {
      const s = Z.$('#z-splash');
      if (!s) return;
      s.classList.add('out');
      setTimeout(() => { s.remove(); onDone && onDone(); }, 600);
    };
    el.addEventListener('click', finish, { once: true });
    setTimeout(finish, 6200);
  },

  empty(icon, title, sub, cta) {
    return `<div class="z-empty">
      <i class="bi ${icon || 'bi-inbox'}"></i>
      <h5>${title}</h5>
      <p class="mb-3">${sub || ''}</p>
      ${cta || ''}
    </div>`;
  }
};

/* expose for inline handlers */
window.Z = Z;
