// =============================================
// CreaNova / CreaAI — Shared Utilities & Data
// =============================================

// ---- SVG ICONS (clean, no emoji) ----
const ICONS = {
  dashboard:   `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
  workspace:   `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  business:    `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`,
  marketing:   `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  content:     `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
  planning:    `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  sales:       `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>`,
  analyst:     `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  profile:     `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  credit:      `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
  academy:     `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  settings:    `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  logout:      `<svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>`,
  bell:        `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>`,
  menu:        `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  check:       `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  send:        `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  copy:        `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>`,
  save:        `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  refresh:     `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>`,
  arrow_right: `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  plus:        `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  star:        `<svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
};

// ---- MOCK DATA ----
const MOCK = {
  user: {
    name: 'CreaNova User',
    email: 'user@creanova.id',
    avatar: 'CU',
    credits: 850,
    plan: 'Growth'
  },
  business: {
    name: 'Javier Garden',
    category: 'Tanaman Hias / Ornamental Plants',
    description: 'Javier Garden merupakan usaha tanaman hias yang memasarkan produk melalui berbagai kanal digital dan bekerja sama dengan penjual tanaman serta pemilik greenhouse.',
    products: [
      { name: 'Anthurium Jemanii', category: 'Anthurium', notes: 'Stok tersedia, kondisi daun bervariasi' },
      { name: 'Gelombang Cinta',   category: 'Anthurium', notes: 'Stok variatif, banyak diminati' },
      { name: 'Kuping Gajah',      category: 'Philodendron', notes: 'Stok tersedia' },
      { name: 'Philodendron',      category: 'Philodendron', notes: 'Berbagai varian tersedia' },
      { name: 'Aglaonema',         category: 'Aglaonema', notes: 'Beragam warna dan varian' },
      { name: 'Superboom',         category: 'Tanaman Hias', notes: 'Permintaan tinggi' }
    ],
    channels: ['Instagram', 'WhatsApp', 'YouTube', 'Marketplace', 'Facebook Groups']
  },
  stats: {
    totalTasks: 24,
    credits: 850,
    contentGenerated: 47,
    upcomingContent: 12
  },
  recentActivities: [
    { agent: 'Content Creation Agent', action: 'Caption Instagram — Anthurium Jemanii', time: '10 menit lalu', status: 'selesai' },
    { agent: 'Marketing Strategy Agent', action: 'Strategi Pemasaran — Gelombang Cinta', time: '1 jam lalu', status: 'selesai' },
    { agent: 'Business Understanding Agent', action: 'Analisis Profil — Javier Garden', time: '2 jam lalu', status: 'selesai' },
    { agent: 'Content Planning Agent', action: 'Kalender Konten November 2024', time: 'Kemarin', status: 'selesai' },
    { agent: 'Sales Agent', action: 'Draft Penawaran Wholesale', time: 'Kemarin', status: 'selesai' }
  ],
  contentCalendar: {
    '2024-11-04': [{ title: 'Instagram: Anthurium Jemanii', status: 'planned', platform: 'Instagram' }],
    '2024-11-06': [{ title: 'WhatsApp: Promo Gelombang Cinta', status: 'draft', platform: 'WhatsApp' }],
    '2024-11-08': [{ title: 'Instagram: Tips Merawat Philodendron', status: 'planned', platform: 'Instagram' }],
    '2024-11-11': [{ title: 'YouTube: Tur Greenhouse Javier Garden', status: 'draft', platform: 'YouTube' }],
    '2024-11-13': [{ title: 'Instagram: Koleksi Aglaonema Terbaru', status: 'planned', platform: 'Instagram' }],
    '2024-11-15': [{ title: 'Marketplace: Update Stok Superboom', status: 'planned', platform: 'Marketplace' }],
    '2024-11-18': [{ title: 'Instagram: Caption Kuping Gajah', status: 'draft', platform: 'Instagram' }],
    '2024-11-20': [{ title: 'WhatsApp: Broadcast Promo Mingguan', status: 'planned', platform: 'WhatsApp' }],
    '2024-11-22': [{ title: 'Instagram: Reels Perawatan Tanaman', status: 'draft', platform: 'Instagram' }],
    '2024-11-01': [{ title: 'Caption Anthurium — IG', status: 'published', platform: 'Instagram' }],
    '2024-11-02': [{ title: 'Promo Gelombang Cinta — WA', status: 'published', platform: 'WhatsApp' }],
  },
  creditHistory: [
    { date: '02 Nov 2024', action: 'Content Creation Agent', amount: -10, balance: 850 },
    { date: '02 Nov 2024', action: 'Marketing Strategy Agent', amount: -20, balance: 860 },
    { date: '01 Nov 2024', action: 'Business Understanding Agent', amount: -15, balance: 880 },
    { date: '01 Nov 2024', action: 'Content Planning Agent', amount: -15, balance: 895 },
    { date: '31 Okt 2024', action: 'Top Up Paket Growth', amount: +500, balance: 910 },
    { date: '30 Okt 2024', action: 'Sales Agent', amount: -20, balance: 410 },
    { date: '30 Okt 2024', action: 'Business Analyst Agent', amount: -25, balance: 430 },
  ],
  savedContents: []
};

// Load from localStorage
function loadData() {
  const saved = localStorage.getItem('creaai_data');
  if (saved) {
    try {
      const d = JSON.parse(saved);
      if (d.savedContents)   MOCK.savedContents = d.savedContents;
      if (d.credits !== undefined) MOCK.user.credits = d.credits;
      if (d.stats)           Object.assign(MOCK.stats, d.stats);
      if (d.contentCalendar) Object.assign(MOCK.contentCalendar, d.contentCalendar);
    } catch(e) {}
  }
}

function saveData() {
  localStorage.setItem('creaai_data', JSON.stringify({
    savedContents: MOCK.savedContents,
    credits: MOCK.user.credits,
    stats: MOCK.stats,
    contentCalendar: MOCK.contentCalendar
  }));
}

// ---- TOAST ----
function showToast(message, type = 'info', duration = 3000) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), duration);
}

// ---- MODAL ----
function showModal(title, bodyHTML, footerHTML = '') {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'activeModal';
  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3 style="font-size:1.05rem;font-weight:700;color:#0f172a;">${title}</h3>
        <button onclick="closeModal()" style="background:none;border:none;cursor:pointer;color:#94a3b8;font-size:1.4rem;line-height:1;width:28px;height:28px;">&times;</button>
      </div>
      <div class="modal-body">${bodyHTML}</div>
      ${footerHTML ? `<div class="modal-footer">${footerHTML}</div>` : ''}
    </div>`;
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.body.appendChild(overlay);
}

function closeModal() {
  const m = document.getElementById('activeModal');
  if (m) m.remove();
}

// ---- CLIPBOARD ----
function copyToClipboard(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn ? btn.innerHTML : '';
    if (btn) btn.innerHTML = `${ICONS.check} Disalin`;
    showToast('Konten berhasil disalin!', 'success');
    if (btn) setTimeout(() => { btn.innerHTML = orig; }, 2000);
  }).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
    showToast('Konten berhasil disalin!', 'success');
  });
}

// ---- SAVE CONTENT ----
function saveContent(content) {
  MOCK.savedContents.push({ id: Date.now(), content, savedAt: new Date().toLocaleString('id-ID') });
  MOCK.stats.contentGenerated++;
  saveData();
  showToast('Konten disimpan!', 'success');
}

// ---- DEDUCT CREDITS ----
function deductCredits(amount, action) {
  if (MOCK.user.credits < amount) {
    showToast('Kredit tidak mencukupi. Silakan top up.', 'error');
    return false;
  }
  MOCK.user.credits -= amount;
  MOCK.stats.totalTasks++;
  MOCK.creditHistory.unshift({
    date: new Date().toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' }),
    action, amount: -amount, balance: MOCK.user.credits
  });
  saveData();
  updateCreditDisplay();
  return true;
}

function updateCreditDisplay() {
  document.querySelectorAll('.credit-display').forEach(el => {
    el.textContent = MOCK.user.credits.toLocaleString('id-ID');
  });
}

// ---- SIDEBAR BUILDER (clean, SVG icons, no emoji) ----
const SIDEBAR_PAGES = [
  { id: 'dashboard',              label: 'Dashboard',               icon: ICONS.dashboard, href: 'dashboard.html', group: null },
  { id: 'agent-workspace',        label: 'AI Workspace',            icon: ICONS.workspace, href: 'agent-workspace.html', group: 'AI AGENT' },
  { id: 'business-understanding', label: 'Business Understanding',  icon: ICONS.business,  href: 'business-understanding.html' },
  { id: 'marketing-strategy',     label: 'Marketing Strategy',      icon: ICONS.marketing, href: 'marketing-strategy.html' },
  { id: 'content-creation',       label: 'Content Creation',        icon: ICONS.content,   href: 'content-creation.html' },
  { id: 'content-planning',       label: 'Content Planning',        icon: ICONS.planning,  href: 'content-planning.html' },
  { id: 'sales-agent',            label: 'Sales Assistant',         icon: ICONS.sales,     href: 'sales-agent.html' },
  { id: 'business-analyst',       label: 'Business Analyst',        icon: ICONS.analyst,   href: 'business-analyst.html' },
  { id: 'business-profile',       label: 'Profil Bisnis',           icon: ICONS.profile,   href: 'business-profile.html', group: 'PENGATURAN' },
  { id: 'credit-usage',           label: 'Kredit & Penggunaan',     icon: ICONS.credit,    href: 'credit-usage.html' },
  { id: 'academy',                label: 'CreaNova Academy',        icon: ICONS.academy,   href: 'academy.html' },
  { id: 'settings',               label: 'Pengaturan',              icon: ICONS.settings,  href: 'settings.html' }
];

function buildSidebar(activePage) {
  let html = `
    <div class="sidebar-logo">
      <a href="dashboard.html" style="text-decoration:none;display:flex;align-items:center;gap:11px;">
        <div style="width:38px;height:38px;border-radius:10px;background:rgba(255,255,255,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <svg width="22" height="22" viewBox="0 0 200 200" fill="none">
            <path d="M160 52 C140 22,68 14,42 52 C20 80,20 120,42 148 C68 186,140 178,160 148 L148 136 C130 158,76 164,58 140 C40 118,40 82,58 60 C76 36,130 42,148 64 Z" fill="white"/>
            <line x1="148" y1="68" x2="174" y2="50" stroke="white" stroke-width="10" stroke-linecap="round"/>
            <circle cx="180" cy="46" r="11" fill="white"/>
            <line x1="148" y1="132" x2="174" y2="150" stroke="white" stroke-width="10" stroke-linecap="round"/>
            <circle cx="180" cy="154" r="11" fill="white"/>
            <path d="M100 74 L106.5 93.5 L126 100 L106.5 106.5 L100 126 L93.5 106.5 L74 100 L93.5 93.5 Z" fill="white"/>
          </svg>
        </div>
        <div>
          <div style="font-weight:700;font-size:1rem;color:white;line-height:1.2;">CreaAI</div>
          <div style="font-size:0.68rem;color:rgba(196,176,244,0.55);font-weight:400;margin-top:1px;">by CreaNova</div>
        </div>
      </a>
    </div>
    <nav class="sidebar-nav">`;

  let lastGroup = null;
  SIDEBAR_PAGES.forEach(p => {
    if (p.group !== undefined && p.group !== null && p.group !== lastGroup) {
      html += `<div class="nav-group-label">${p.group}</div>`;
      lastGroup = p.group;
    }
    html += `<a href="${p.href}" class="nav-item${p.id === activePage ? ' active' : ''}">
      <span style="opacity:0.85;display:flex;align-items:center;flex-shrink:0;">${p.icon}</span>
      <span>${p.label}</span>
    </a>`;
  });

  html += `</nav>
    <div class="sidebar-footer">
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#3d2b8a,#7c3aed);display:flex;align-items:center;justify-content:center;flex-shrink:0;padding:7px;">
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;">
            <path d="M160 52 C140 22,68 14,42 52 C20 80,20 120,42 148 C68 186,140 178,160 148 L148 136 C130 158,76 164,58 140 C40 118,40 82,58 60 C76 36,130 42,148 64 Z" fill="white"/>
            <line x1="148" y1="68" x2="174" y2="50" stroke="white" stroke-width="9" stroke-linecap="round"/>
            <circle cx="180" cy="46" r="10" fill="white"/>
            <line x1="148" y1="132" x2="174" y2="150" stroke="white" stroke-width="9" stroke-linecap="round"/>
            <circle cx="180" cy="154" r="10" fill="white"/>
            <path d="M100 74 L106.5 93.5 L126 100 L106.5 106.5 L100 126 L93.5 106.5 L74 100 L93.5 93.5 Z" fill="white"/>
          </svg>
        </div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:0.84rem;font-weight:600;color:white;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${MOCK.user.name}</div>
          <div style="font-size:0.69rem;color:rgba(196,176,244,0.5);">${MOCK.user.plan} · <span class="credit-display">${MOCK.user.credits}</span> Kredit</div>
        </div>
        <a href="index.html" style="color:rgba(255,255,255,0.4);display:flex;align-items:center;" title="Kembali ke Website">${ICONS.logout}</a>
      </div>
    </div>`;
  return html;
}

// ---- TOPBAR BUILDER ----
function buildTopbar(title) {
  return `
    <button onclick="toggleSidebar()" style="background:none;border:none;cursor:pointer;padding:8px;border-radius:8px;color:#334155;display:none;" id="sidebarToggle" class="sb-toggle">${ICONS.menu}</button>
    <div style="font-weight:700;font-size:1rem;color:#0f172a;flex:1;">${title}</div>
    <div style="display:flex;align-items:center;gap:8px;">
      <div style="display:flex;align-items:center;gap:6px;background:#f8f5ff;padding:6px 14px;border-radius:8px;border:1px solid #ede9ff;">
        <svg width="13" height="13" fill="none" stroke="#5b3fd4" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
        <span style="font-size:0.82rem;font-weight:700;color:#5b3fd4;" class="credit-display">${MOCK.user.credits}</span>
        <span style="font-size:0.72rem;color:#9d7ee8;font-weight:500;">Kredit</span>
      </div>
      <button onclick="showNotif()" style="width:36px;height:36px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#475569;">${ICONS.bell}</button>
      <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#3d2b8a,#7c3aed);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:7px;flex-shrink:0;" title="${MOCK.user.name}">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;">
          <path d="M160 52 C140 22,68 14,42 52 C20 80,20 120,42 148 C68 186,140 178,160 148 L148 136 C130 158,76 164,58 140 C40 118,40 82,58 60 C76 36,130 42,148 64 Z" fill="white"/>
          <line x1="148" y1="68" x2="174" y2="50" stroke="white" stroke-width="9" stroke-linecap="round"/>
          <circle cx="180" cy="46" r="10" fill="white"/>
          <line x1="148" y1="132" x2="174" y2="150" stroke="white" stroke-width="9" stroke-linecap="round"/>
          <circle cx="180" cy="154" r="10" fill="white"/>
          <path d="M100 74 L106.5 93.5 L126 100 L106.5 106.5 L100 126 L93.5 106.5 L74 100 L93.5 93.5 Z" fill="white"/>
        </svg>
      </div>
    </div>`;
}

// ---- MOBILE SIDEBAR ----
function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const ov = document.getElementById('sidebarOverlay');
  if (!sb) return;
  sb.classList.toggle('open');
  if (ov) {
    ov.style.display = sb.classList.contains('open') ? 'block' : 'none';
    ov.onclick = () => { sb.classList.remove('open'); ov.style.display = 'none'; };
  }
}

function showNotif() { showToast('Tidak ada notifikasi baru.', 'info'); }

// ---- AI SIMULATION ----
async function simulateAISteps(containerId, steps, delay = 650) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = steps.map((s, i) =>
    `<div class="ai-step ${i === 0 ? 'active' : 'pending'}" id="aistep_${containerId}_${i}">${s}</div>`
  ).join('');

  for (let i = 0; i < steps.length; i++) {
    await new Promise(r => setTimeout(r, delay));
    const cur = document.getElementById(`aistep_${containerId}_${i}`);
    const prev = i > 0 ? document.getElementById(`aistep_${containerId}_${i-1}`) : null;
    if (prev) prev.className = 'ai-step done';
    if (cur) {
      cur.className = 'ai-step active';
      cur.innerHTML = `<span class="animate-spin" style="width:13px;height:13px;border:2px solid #5b3fd4;border-top-color:transparent;border-radius:50%;display:inline-block;flex-shrink:0;"></span> ${steps[i]}`;
    }
  }
  await new Promise(r => setTimeout(r, 400));
  const last = document.getElementById(`aistep_${containerId}_${steps.length-1}`);
  if (last) last.className = 'ai-step done';
}

// ---- MOCK AI RESPONSES ----
const AI_RESPONSES = {
  marketingStrategy: (product, business) => `Strategi Pemasaran: ${product}
Bisnis: ${business}

TARGET PASAR
Pecinta tanaman hias usia 25-45 tahun, ibu rumah tangga, kolektor tanaman, penghobi berkebun, pemilik kafe atau restoran yang mendekorasi ruangan, serta reseller tanaman.

PERSONA PELANGGAN
• Dewi, 32 tahun — ibu rumah tangga yang gemar mendekorasi rumah dengan tanaman hias
• Arif, 40 tahun — kolektor tanaman hias yang aktif di komunitas online
• Pemilik kafe yang mencari tanaman dekoratif unik dan berkualitas

POSITIONING PRODUK
"Tanaman hias berkualitas langsung dari greenhouse terpercaya, dengan kondisi terawat dan informasi harga yang transparan."

STRATEGI PEMASARAN
1. Instagram Marketing — foto estetik produk dan Reels cara perawatan tanaman
2. WhatsApp Business — broadcast katalog terbaru kepada daftar calon pembeli
3. YouTube — konten edukatif merawat tanaman hias untuk membangun audiens
4. Marketplace — optimasi listing dengan foto dan deskripsi produk yang lengkap
5. Facebook Groups — aktif berpartisipasi di komunitas tanaman hias

IDE PROMOSI
• Flash sale akhir pekan dengan batas waktu
• Paket bundel: beli dua tanaman, gratis pot kecil
• Konten edukasi cara merawat tanaman untuk meningkatkan engagement
• Testimoni pelanggan dan video unboxing pengiriman

LANGKAH BERIKUTNYA
1. Buat jadwal konten Instagram tiga hingga empat kali per minggu
2. Perbarui stok dan harga secara rutin di marketplace
3. Kirim broadcast WhatsApp setiap Jumat sore
4. Upload satu video YouTube per minggu tentang perawatan tanaman

Catatan: Strategi ini merupakan rekomendasi yang perlu disesuaikan dengan kondisi aktual bisnis Anda.`,

  captionInstagram: (product) => `${product} hadir dengan tampilan yang memukau dan siap mempercantik rumah Anda.

Dengan daun yang sehat dan eksotis, ${product} adalah pilihan sempurna untuk:
— Dekorasi ruang tamu dan ruang kerja
— Hadiah spesial bagi orang tersayang
— Menambah koleksi tanaman hias Anda

Siap kirim ke seluruh Indonesia.
Hubungi kami untuk informasi stok dan harga terkini.

#TanamanHias #${product.replace(/\s/g,'')} #JavierGarden #TanamanHiasIndonesia #PecintaTanaman #IndoorPlants #TanamanCantik #GreenAesthetic #KoleksiTanaman`,

  productDescription: (product) => `${product} Premium — Javier Garden

${product} merupakan salah satu tanaman hias yang paling diminati karena keindahan daunnya yang unik dan eksotis. Tanaman ini cocok sebagai dekorasi interior ruangan, ruang kerja, maupun taman dalam rumah.

Keunggulan:
— Dipelihara langsung di greenhouse Javier Garden
— Kondisi tanaman terawat dan sehat
— Daun hijau mengkilap dan bersih
— Cocok untuk pemula maupun kolektor berpengalaman
— Dikemas secara aman untuk pengiriman

Informasi Produk:
Nama: ${product}
Kategori: Tanaman Hias
Kondisi: Sehat, terawat
Ketersediaan: Hubungi kami untuk informasi stok terkini

Catatan: Harga dan ketersediaan stok dapat berubah. Silakan hubungi Javier Garden untuk informasi terbaru sebelum melakukan pemesanan.`,

  videoScript: (product) => `NASKAH VIDEO: ${product} — Javier Garden

OPENING (0:00 - 0:15)
Visual: Close-up daun ${product} yang indah
Narasi: "Halo teman-teman! Hari ini kita akan membahas ${product}, salah satu tanaman hias favorit di Javier Garden."

ISI (0:15 - 1:30)
Visual: Menampilkan tanaman dari berbagai sudut
Narasi: "Mengapa ${product} menjadi favorit? Pertama, daunnya yang unik dan cantik menjadi dekorasi sempurna untuk ruangan Anda."
Visual: Demonstrasi cara merawat tanaman
Narasi: "Untuk perawatan, ${product} cukup disiram dua hingga tiga kali per minggu. Hindari paparan sinar matahari langsung yang terlalu terik."

PENUTUP (1:30 - 2:00)
Visual: Tampilkan informasi kontak dan cara memesan
Narasi: "Ingin memiliki ${product} ini? Hubungi Javier Garden melalui link di bio. Stok terbatas, jangan sampai kehabisan!"
Teks overlay: "Hubungi Javier Garden | Link di Bio"`,

  salesOffer: (product) => `PENAWARAN: ${product}

Halo,

Saya dari Javier Garden ingin menginformasikan koleksi ${product} kami yang saat ini tersedia.

${product} — Kondisi Prima
— Dipelihara di greenhouse dengan standar kualitas tinggi
— Daun sehat, bersih, dan terawat
— Siap dikirim ke seluruh Indonesia

Untuk informasi stok terkini dan harga, silakan hubungi kami langsung. Kami dengan senang hati membantu.

Balas pesan ini untuk mendapatkan foto kondisi terkini dan informasi lengkap.

Terima kasih atas perhatian Anda.

Salam,
Javier Garden`,

  businessAnalysis: () => `ANALISIS BISNIS — Javier Garden
(Contoh Data Demo — Bukan Data Aktual)

RINGKASAN PERFORMA
Bisnis Javier Garden menunjukkan pertumbuhan yang konsisten dalam penjualan tanaman hias melalui berbagai kanal pemasaran digital. Keberagaman produk dan jaringan distribusi menjadi kekuatan utama bisnis ini.

KEKUATAN BISNIS
— Portofolio produk beragam dengan enam varian tanaman populer
— Strategi pemasaran multi-kanal yang aktif
— Jaringan distribusi dengan penjual dan mitra greenhouse
— Brand awareness yang terus berkembang di komunitas tanaman hias

AREA PENGEMBANGAN
— Konsistensi jadwal konten marketing perlu ditingkatkan
— Sistem pencatatan stok dan pembaruan harga perlu lebih terstruktur
— Potensi ekspansi ke kanal marketplace yang lebih banyak

REKOMENDASI STRATEGIS
1. Tingkatkan frekuensi posting Instagram menjadi empat hingga lima kali per minggu
2. Buat sistem pencatatan stok yang diperbarui secara rutin
3. Kembangkan program loyalitas untuk pembeli yang berulang
4. Pertimbangkan kolaborasi dengan kreator konten di bidang tanaman hias

Catatan: Seluruh data dan analisis di atas merupakan contoh ilustrasi berdasarkan informasi yang diinputkan. Bukan hasil analisis data aktual bisnis.`
};

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  const sidebarEl = document.getElementById('sidebar');
  const topbarEl  = document.getElementById('topbar');
  const pageId    = document.body.dataset.page  || 'dashboard';
  const pageTitle = document.body.dataset.title || 'CreaAI';
  if (sidebarEl) sidebarEl.innerHTML = buildSidebar(pageId);
  if (topbarEl)  topbarEl.innerHTML  = buildTopbar(pageTitle);
  // Show mobile toggle on small screens
  const toggle = document.getElementById('sidebarToggle');
  if (toggle) toggle.style.display = window.innerWidth < 1024 ? 'flex' : 'none';
});
