/* ==========================================================================
1. ARMAZENAMENTO RESILIENTE E BIBLIOTECA DE ÍCONES SVG MINIMALISTAS
   ========================================================================== */
const localStoreMemory = {};

function getStorage(key, defaultValue) {
  try {
    const val = window.localStorage.getItem(key);
    return val !== null ? val : (localStoreMemory[key] ?? defaultValue);
  } catch (err) {
    return localStoreMemory[key] ?? defaultValue;
  }
}

function setStorage(key, val) {
  localStoreMemory[key] = String(val);
  try {
    window.localStorage.setItem(key, String(val));
  } catch (err) {
    // Fallback em memória caso o navegador restrinja localStorage
  }
}

function getJsonStorage(key, defaultObj) {
  try {
    const raw = getStorage(key, null);
    return raw ? JSON.parse(raw) : defaultObj;
  } catch (err) {
    return defaultObj;
  }
}

function setJsonStorage(key, obj) {
  try {
    setStorage(key, JSON.stringify(obj));
  } catch (err) {
    // Fallback silencioso
  }
}

/* Ícones Vetoriais Minimalistas */
const ICONS = {
  bell: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  phone: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mail: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  starFilled: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  starOutline: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  comment: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  thumbUp: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>`,
  reply: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>`,
  trash: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,
  eyeOpen: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
};

const MAP_PIN_ICONS = {
  clinic: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 4a1.5 1.5 0 0 0-1.5 1.5V9H5.5A1.5 1.5 0 0 0 4 10.5v3A1.5 1.5 0 0 0 5.5 15H9v3.5A1.5 1.5 0 0 0 10.5 20h3a1.5 1.5 0 0 0 1.5-1.5V15h3.5a1.5 1.5 0 0 0 1.5-1.5v-3A1.5 1.5 0 0 0 18.5 9H15V5.5A1.5 1.5 0 0 0 13.5 4h-3z"/></svg>`,
  hospital: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>`,
  pill: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>`,
  recycle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19H4.8a1.8 1.8 0 0 1-1.56-.88 1.8 1.8 0 0 1 0-1.78L7.2 9.5"/><path d="M11 19h8.2a1.8 1.8 0 0 0 1.58-.91 1.8 1.8 0 0 0 0-1.8L17 10"/><path d="m14 12 3-3 3 3"/><path d="M14.5 4.5 12 2 9.5 4.5"/><path d="M12 2v6.5a1.5 1.5 0 0 0 1.5 1.5H17"/><path d="m6 16 2 3-2 3"/></svg>`,
  tree: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4 14h3v6h10v-6h3L12 2zm0 3.8L15.5 9h-7L12 5.8z"/></svg>`,
  paw: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>`
};

const palavrasProibidas = [
  "merda", "porra", "caralho", "boceta", "buceta", "carai",
  "foda", "foder", "fodido", "puta", "puto", "cuzão", "cuzinho", "cu",
  "arrombado", "viado", "corno", "vadia", "piranha", "vagabundo",
  "desgraçado", "desgraça", "miserável"
];

function contemLinguagemInadequada(texto) {
  if (!texto) return false;
  let t = texto.toLowerCase();
  t = t.replace(/@/g, "a").replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/!/g, "i");
  t = t.replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  if (!t) return false;
  const palavras = t.split(" ");
  return palavras.some(
    palavra => palavrasProibidas.includes(palavra) || palavrasProibidas.some(p => p.length > 3 && palavra.includes(p))
  );
}

function renderStarIcons(count) {
  const n = Math.max(1, Math.min(5, Number(count) || 5));
  return Array.from({ length: n }, () => ICONS.starFilled).join("");
}

/* ==========================================================================
2. AUTENTICAÇÃO E SESSÃO DO USUÁRIO
   ========================================================================== */
let currentUser = null;
let csrfToken = "";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function readCsrfCookie() {
  const cookie = document.cookie.split("; ").find(item => item.startsWith("cuidacao_csrf="));
  return cookie ? decodeURIComponent(cookie.slice("cuidacao_csrf=".length)) : "";
}

async function apiRequest(path, options = {}) {
  const method = options.method || "GET";
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (!["GET", "HEAD", "OPTIONS"].includes(method.toUpperCase())) {
    csrfToken = csrfToken || readCsrfCookie();
    if (csrfToken) headers.set("X-CSRF-Token", csrfToken);
  }
  const response = await fetch(path, {
    ...options,
    method,
    headers,
    credentials: "same-origin"
  });
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error("O servidor retornou uma resposta inválida.");
  }
  if (!response.ok) {
    throw new Error(payload.message || `A solicitação falhou (HTTP ${response.status}).`);
  }
  return payload;
}

function setCurrentUser(user) {
  currentUser = user ? {
    id: user.id,
    nome: user.name,
    email: user.email,
    bairro: user.neighborhood,
    role: user.role
  } : null;
}

function switchAuthTab(mode) {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const tabLogin = document.getElementById("tabBtnLogin");
  const tabReg = document.getElementById("tabBtnRegister");

  if (mode === "register") {
    if (loginForm) loginForm.style.display = "none";
    if (registerForm) registerForm.style.display = "block";
    if (tabLogin) tabLogin.classList.remove("active");
    if (tabReg) tabReg.classList.add("active");
  } else {
    if (loginForm) loginForm.style.display = "block";
    if (registerForm) registerForm.style.display = "none";
    if (tabLogin) tabLogin.classList.add("active");
    if (tabReg) tabReg.classList.remove("active");
  }
}

function togglePasswordVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const showing = input.type === "password";
  input.type = showing ? "text" : "password";
  if (btnEl) {
    btnEl.innerHTML = showing ? ICONS.eyeOff : ICONS.eyeOpen;
    btnEl.setAttribute("aria-label", showing ? "Ocultar senha" : "Mostrar senha");
  }
}

function showLoginOverlay() {
  const overlay = document.getElementById("loginScreenOverlay");
  if (overlay) overlay.classList.remove("hidden");
  const guestBtn = document.getElementById("guestLoginHeaderBtn");
  if (guestBtn) guestBtn.hidden = true;
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById("loginIdentifier").value.trim();
  const password = document.getElementById("loginPassword").value;

  try {
    const result = await apiRequest("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
    csrfToken = result.csrfToken;
    setCurrentUser(result.user);
    await completeAuthentication(`Bem-vindo(a), ${currentUser.nome}.`);
  } catch (error) {
    showToast(error.message);
  }
}

async function handleRegisterSubmit(e) {
  e.preventDefault();
  const nome = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const bairro = document.getElementById("regBairro").value;
  const password = document.getElementById("regPassword").value;

  try {
    const result = await apiRequest("/api/v1/auth/register", {
      method: "POST",
      body: JSON.stringify({ name: nome, email, neighborhood: bairro, password })
    });
    csrfToken = result.csrfToken;
    setCurrentUser(result.user);
    await completeAuthentication(`Cadastro concluído. Bem-vindo(a), ${currentUser.nome}.`);
  } catch (error) {
    showToast(error.message);
  }
}

async function completeAuthentication(toastMsg) {
  const overlay = document.getElementById("loginScreenOverlay");
  if (overlay) overlay.classList.add("hidden");
  syncUserInterfaceWithSession();
  renderCommunityFeed();
  await Promise.all([loadDenunciasHistory(), loadNotifications()]);
  if (toastMsg) showToast(toastMsg);
}

async function handleLogout() {
  try {
    await apiRequest("/api/v1/auth/logout", { method: "POST" });
  } catch (error) {
    showToast(error.message);
    return;
  }
  csrfToken = "";
  setCurrentUser(null);
  notificationsList = [];
  denunciasHistory = [];
  updateNotificationBadge();
  renderNotificationsList();
  renderDenunciasHistory();
  renderCommunityFeed();

  const overlay = document.getElementById("loginScreenOverlay");
  if (overlay) overlay.classList.remove("hidden");
  switchAuthTab("login");
  syncUserInterfaceWithSession();
  showToast("Sessão encerrada com segurança.");
}

function syncUserInterfaceWithSession() {
  const overlay = document.getElementById("loginScreenOverlay");
  const guestBtn = document.getElementById("guestLoginHeaderBtn");
  const adminLink = document.getElementById("settingsAdminLink");
  const welcomeEl = document.getElementById("welcomeHeaderTitle");

  if (!currentUser) {
    if (adminLink) adminLink.hidden = true;
    if (welcomeEl) {
      welcomeEl.innerHTML = "Olá! Como podemos<br>cuidar de você hoje?";
    }
    const overlayHidden = overlay ? overlay.classList.contains("hidden") : false;
    if (guestBtn) guestBtn.hidden = !overlayHidden;
    return;
  }

  if (overlay) overlay.classList.add("hidden");
  if (guestBtn) guestBtn.hidden = true;

  const firstName = currentUser.nome.split(" ")[0];
  if (welcomeEl) {
    welcomeEl.innerHTML = `Olá, ${escapeHtml(firstName)}! Como podemos<br>cuidar de você hoje?`;
  }

  const initials = currentUser.nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map(p => p[0].toUpperCase())
    .join("");

  const avatarEl = document.getElementById("settingsUserAvatar");
  const nameEl = document.getElementById("settingsUserName");
  const metaEl = document.getElementById("settingsUserMeta");

  if (avatarEl) avatarEl.textContent = initials || "MC";
  if (nameEl) nameEl.textContent = currentUser.nome;
  if (metaEl) metaEl.textContent = [currentUser.bairro, currentUser.email].filter(Boolean).join(" • ");
  if (adminLink) adminLink.hidden = currentUser.role !== "admin";
}

async function initializeUserSession() {
  csrfToken = readCsrfCookie();
  try {
    const result = await apiRequest("/api/v1/auth/me");
    setCurrentUser(result.user);
    await completeAuthentication("");
    openAppScreen("inicio");
  } catch (error) {
    if (!error.message.includes("Sessão não encontrada") && !error.message.includes("Sessão expirada")) {
      showToast(error.message);
    }
    setCurrentUser(null);
    const overlay = document.getElementById("loginScreenOverlay");
    if (overlay) overlay.classList.remove("hidden");
    syncUserInterfaceWithSession();
  }
}

function toggleQuickThemeFromLogin() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  setAppTheme(next);
}

/* ==========================================================================
3. SISTEMA DE NOTIFICAÇÕES
   ========================================================================== */
let notificationsList = [];
let currentNotifFilter = "todas";

function saveNotificationsState() {
  updateNotificationBadge();
}

function updateNotificationBadge() {
  const badge = document.getElementById("notifBadge");
  if (!badge) return;
  const unreadCount = notificationsList.filter(notification => !notification.read_at).length;
  badge.style.display = unreadCount > 0 ? "inline-flex" : "none";
  badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
}

function renderNotificationsList() {
  const container = document.getElementById("notificationsListContainer");
  const summary = document.getElementById("notifSheetSummary");
  if (!container) return;

  const unreadCount = notificationsList.filter(notification => !notification.read_at).length;
  if (summary) {
    summary.textContent = unreadCount > 0
      ? `${unreadCount} notificação(ões) pendente(s) de leitura`
      : "Todas as notificações foram lidas";
  }

  const filtered = currentNotifFilter === "naolidas"
    ? notificationsList.filter(notification => !notification.read_at)
    : notificationsList;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:18px 12px;">
        <p style="font-size:calc(0.8rem * var(--font-scale)); font-weight:600; color:var(--text-secondary);">
          Nenhuma notificação ${currentNotifFilter === "naolidas" ? "não lida " : ""}registrada.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(notif => {
    const isRead = Boolean(notif.read_at);
    const date = new Date(notif.created_at).toLocaleString("pt-BR");
    return `
      <div class="app-card notif-card ${isRead ? "read" : "unread"}">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px; flex-wrap:wrap;">
          <span class="badge-pill" style="margin:0;">${notif.kind === "report_status" ? "Atualização de denúncia" : "Denúncia recebida"}</span>
          <span style="font-size:calc(0.68rem * var(--font-scale)); font-weight:600; color:${isRead ? "var(--text-muted)" : "var(--brand-primary)"};">
            ${isRead ? "Lida" : "Nova"} • ${escapeHtml(date)}
          </span>
        </div>
        <p style="font-size:calc(0.76rem * var(--font-scale)); color:var(--text-secondary); margin-top:4px; line-height:1.42;">
          ${escapeHtml(notif.message)}
        </p>

        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:10px; flex-wrap:wrap;">
          ${notif.report_id ? `
            <button type="button" class="pill-btn" onclick="closeNotificationsSheet(); openAppScreen('denuncias');">
              Ver protocolos
            </button>
          ` : "<span></span>"}
          ${!isRead ? `
            <button
              type="button"
              class="pill-btn active"
              style="padding:4px 10px; font-size:calc(0.7rem * var(--font-scale));"
              onclick="markNotificationAsRead(${Number(notif.id)})"
            >
              ${ICONS.check}
              <span>Marcar como lida</span>
            </button>
          ` : `
            <span style="font-size:calc(0.69rem * var(--font-scale)); color:var(--text-muted); font-weight:600;">Visualizada</span>
          `}
        </div>
      </div>
    `;
  }).join("");
}

async function loadNotifications() {
  if (!currentUser) {
    notificationsList = [];
    renderNotificationsList();
    updateNotificationBadge();
    return;
  }
  try {
    const result = await apiRequest("/api/v1/notifications");
    notificationsList = Array.isArray(result.data) ? result.data : [];
    renderNotificationsList();
    updateNotificationBadge();
  } catch (error) {
    showToast(error.message);
  }
}

function setNotifFilter(filter) {
  currentNotifFilter = filter;
  const btnAll = document.getElementById("notifFilterAll");
  const btnUnread = document.getElementById("notifFilterUnread");
  if (btnAll) btnAll.classList.toggle("active", filter === "todas");
  if (btnUnread) btnUnread.classList.toggle("active", filter === "naolidas");
  renderNotificationsList();
}

async function markNotificationAsRead(id) {
  const item = notificationsList.find(notification => notification.id === id);
  if (item && !item.read_at) {
    try {
      await apiRequest(`/api/v1/notifications/${id}/read`, { method: "POST" });
      item.read_at = new Date().toISOString();
      saveNotificationsState();
      renderNotificationsList();
      showToast("Notificação marcada como lida.");
    } catch (error) {
      showToast(error.message);
    }
  }
}

async function markAllNotificationsRead() {
  if (!notificationsList.some(notification => !notification.read_at)) {
    showToast("Não há notificações pendentes.");
    return;
  }
  try {
    await apiRequest("/api/v1/notifications/read-all", { method: "POST" });
    const timestamp = new Date().toISOString();
    notificationsList.forEach(notification => {
      if (!notification.read_at) notification.read_at = timestamp;
    });
    saveNotificationsState();
    renderNotificationsList();
    showToast("Todas as notificações foram marcadas como lidas.");
  } catch (error) {
    showToast(error.message);
  }
}

/* ==========================================================================
4. CATÁLOGO OFICIAL: GUIA DE MEDICAMENTOS (RENAME / REMUME)
   ========================================================================== */
const medicamentosData = [
  {
    id: 1,
    nome: "Losartana Potássica",
    dosagem: "50 mg (Comprimido)",
    categoria: "pressao",
    receita: "Receita Comum (1 via) — Validade: 180 dias para uso contínuo",
    docs: "Documento oficial com foto e Cartão Nacional de Saúde (SUS)",
    locais: "Farmácia Polo Vicente de Carvalho e UBS do município"
  },
  {
    id: 2,
    nome: "Cloridrato de Metformina",
    dosagem: "850 mg (Comprimido)",
    categoria: "diabetes",
    receita: "Receita Comum (1 via) — Validade: 180 dias para uso contínuo",
    docs: "Documento original com foto e Cartão SUS",
    locais: "Farmácia Polo Vicente de Carvalho e todas as UBS"
  },
  {
    id: 3,
    nome: "Amoxicilina",
    dosagem: "500 mg (Cápsula)",
    categoria: "antibiotico",
    receita: "Receita de Controle Especial em 2 vias (1 via retida) — Validade: 10 dias",
    docs: "RG/CNH do paciente e do responsável, e receita em 2 vias dentro do prazo",
    locais: "Farmácia Básica Vila Maia e Farmácia Polo Vicente de Carvalho"
  },
  {
    id: 4,
    nome: "Dipirona Monoidratada",
    dosagem: "500 mg (Comprimido ou Solução Oral)",
    categoria: "dor",
    receita: "Receita Comum (1 via) — Validade: 30 dias",
    docs: "Documento oficial com foto e Cartão SUS",
    locais: "Todas as UBSs e Unidades de Pronto Atendimento"
  },
  {
    id: 5,
    nome: "Omeprazol",
    dosagem: "20 mg (Cápsula)",
    categoria: "dor",
    receita: "Receita Comum (1 via) — Validade: 60 dias",
    docs: "Documento oficial com foto e Cartão SUS",
    locais: "Farmácia Básica Vila Maia e Farmácias das UBSs"
  },
  {
    id: 6,
    nome: "Glibenclamida",
    dosagem: "5 mg (Comprimido)",
    categoria: "diabetes",
    receita: "Receita Comum (1 via) — Validade: 180 dias para uso contínuo",
    docs: "Documento com foto, Cartão SUS e Receita Médica",
    locais: "UBS Vila Baiana e todas as UBS do município"
  },
  {
    id: 7,
    nome: "Cefalexina",
    dosagem: "500 mg (Cápsula)",
    categoria: "antibiotico",
    receita: "Receita de Controle Especial em 2 vias (1 via retida) — Validade: 10 dias",
    docs: "Documento do paciente e comprador, receita em 2 vias legível",
    locais: "Farmácia Polo Vicente de Carvalho e UBS Vila Maia"
  },
  {
    id: 8,
    nome: "Hidroclorotiazida",
    dosagem: "25 mg (Comprimido)",
    categoria: "pressao",
    receita: "Receita Comum (1 via) — Validade: 180 dias",
    docs: "Documento com foto e Cartão Nacional de Saúde (SUS)",
    locais: "Farmácia Central e Farmácias das UBSs"
  }
];

let currentMedCat = "todos";
let currentMedQuery = "";

function renderMedicamentosList() {
  const container = document.getElementById("medicamentosListContainer");
  if (!container) return;

  const filtered = medicamentosData.filter(m => {
    const catMatch = currentMedCat === "todos" || m.categoria === currentMedCat;
    const q = currentMedQuery.toLowerCase().trim();
    const queryMatch = !q || m.nome.toLowerCase().includes(q) || m.dosagem.toLowerCase().includes(q);
    return catMatch && queryMatch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:20px 14px;">
        <p style="font-size:calc(0.83rem * var(--font-scale)); font-weight:700; color:var(--text-secondary); margin-bottom:4px;">
          Nenhum item localizado para "${escapeHtml(currentMedQuery)}".
        </p>
        <span style="font-size:calc(0.74rem * var(--font-scale)); color:var(--text-muted); display:block;">
          Este catálogo não consulta disponibilidade. Confirme a informação com a unidade de saúde.
        </span>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(med => `
    <article class="med-card">
      <div class="med-header">
        <div>
          <h3 class="med-name">${escapeHtml(med.nome)}</h3>
          <span class="med-dose">${escapeHtml(med.dosagem)}</span>
        </div>
        <span class="badge-pill">Referência informativa</span>
      </div>

      <div class="med-meta-box">
        <div class="med-row">
          <strong>Receituário:</strong>
          <span>${escapeHtml(med.receita)}</span>
        </div>
        <div class="med-row">
          <strong>Documentos:</strong>
          <span>${escapeHtml(med.docs)}</span>
        </div>
        <div class="med-row">
          <strong>Referência:</strong>
          <span>${escapeHtml(med.locais)}</span>
        </div>
      </div>

      <div class="med-actions-bar">
        <span class="status-indicator">
          <span class="status-dot"></span>
          <span>Estoque não consultado</span>
        </span>
        <span class="med-dose">Consulte a unidade</span>
      </div>
    </article>
  `).join("");
}

function searchMedicamentos(query) {
  currentMedQuery = query;
  renderMedicamentosList();
}

function filterMedByCategory(cat, btnEl) {
  currentMedCat = cat;
  document.querySelectorAll("[data-medfilter]").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderMedicamentosList();
}

function switchSaudeSubTab(tab) {
  const catView = document.getElementById("saudeCatalogoView");
  const popView = document.getElementById("saudeFarmaciaPopularView");
  const btnCat = document.getElementById("subTabMedCatalogo");
  const btnPop = document.getElementById("subTabFarmaciaPop");

  if (tab === "popular") {
    if (catView) catView.style.display = "none";
    if (popView) popView.style.display = "block";
    if (btnCat) btnCat.classList.remove("active");
    if (btnPop) btnPop.classList.add("active");
    loadMapLocations();
    renderFarmaciaPopularResults();
  } else {
    if (catView) catView.style.display = "block";
    if (popView) popView.style.display = "none";
    if (btnCat) btnCat.classList.add("active");
    if (btnPop) btnPop.classList.remove("active");
  }
}

/* ==========================================================================
5. BUSCA POR FARMÁCIA POPULAR (API VIACEP + LOCAIS DO MAPA)
   ========================================================================== */
let currentFpQuery = "";

function renderFarmaciaPopularResults() {
  const container = document.getElementById("farmaciaPopularResultsContainer");
  const countLabel = document.getElementById("fpCountLabel");
  if (!container) return;

  if (!mapLocationsLoaded) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:18px 12px;">
        <p style="font-size:calc(0.8rem * var(--font-scale)); color:var(--text-secondary);">
          Carregando unidades cadastradas no mapa...
        </p>
      </div>
    `;
    return;
  }

  const q = currentFpQuery.toLocaleLowerCase("pt-BR").trim();
  const filtered = mapLocations.filter(location =>
    location.isPharmacy &&
    location.hasPopularPharmacy &&
    (!q || `${location.name} ${location.address} ${location.categoryName}`.toLocaleLowerCase("pt-BR").includes(q))
  );

  if (countLabel) {
    countLabel.textContent = `${filtered.length} unidade(s)`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:18px 12px;">
        <p style="font-size:calc(0.8rem * var(--font-scale)); font-weight:600; color:var(--text-secondary);">
          Nenhum local cadastrado no mapa corresponde a "${escapeHtml(currentFpQuery)}".
        </p>
        <span style="font-size:calc(0.72rem * var(--font-scale)); color:var(--text-muted);">
          A pesquisa não consulta nem confirma credenciamento oficial.
        </span>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(fp => `
    <div class="app-card">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
        <span class="badge-pill" style="margin:0;">Cadastro demonstrativo, não verificado</span>
      </div>
      <h3 style="font-size:calc(0.86rem * var(--font-scale)); font-weight:700; color:var(--text-primary); margin-top:4px;">
        ${escapeHtml(fp.name)}
      </h3>
      <div class="ong-meta-list">
        <div class="ong-meta-row">
          ${ICONS.pin}
          <span>${escapeHtml(fp.address || "Endereço não informado")}</span>
        </div>
      </div>
      <p style="font-size:calc(0.72rem * var(--font-scale)); color:var(--brand-primary); font-weight:600; margin-top:8px;">
        A informação sobre participação no programa precisa ser confirmada diretamente com a unidade.
      </p>
      <div style="display:flex; justify-content:flex-end; margin-top:10px;">
        <button
          type="button"
          class="pill-btn active"
          onclick="focusFarmaciaPopularOnMap('${escapeHtml(fp.id)}')"
        >
          ${ICONS.pin}
          <span>Visualizar no Mapa</span>
        </button>
      </div>
    </div>
  `).join("");
}

async function lookupCepViaApi(cepDigits) {
  const statusBox = document.getElementById("fpCepApiStatus");
  if (!statusBox) return;

  statusBox.style.display = "block";
  statusBox.textContent = "Consultando o endereço do CEP. Isso não verifica credenciamento.";

  try {
    const resp = await fetch(`https://viacep.com.br/ws/${cepDigits}/json/`);
    if (!resp.ok) throw new Error(`Consulta de CEP falhou (HTTP ${resp.status}).`);
    const data = await resp.json();

    if (data && !data.erro) {
      const locationText = [data.logradouro, data.bairro, data.localidade, data.uf].filter(Boolean).join(" — ");
      statusBox.textContent = `Endereço identificado: ${locationText || data.cep}. A lista abaixo mostra somente locais já cadastrados no mapa e não confirma participação no programa.`;
      currentFpQuery = data.bairro || data.localidade || "";
      renderFarmaciaPopularResults();
    } else {
      statusBox.textContent = "CEP não localizado na base nacional. Verifique os números informados.";
    }
  } catch (error) {
    statusBox.textContent = `${error.message} A consulta não confirma credenciamento.`;
  }
}

function searchFarmaciaPopularLive(val) {
  currentFpQuery = val;
  const statusBox = document.getElementById("fpCepApiStatus");
  const digits = val.replace(/\D/g, "");

  if (digits.length === 8) {
    lookupCepViaApi(digits);
  } else {
    if (statusBox) statusBox.style.display = "none";
    currentFpQuery = val;
    renderFarmaciaPopularResults();
  }
}

function handleFarmaciaPopularSearch(e) {
  e.preventDefault();
  const input = document.getElementById("fpSearchInput");
  if (!input) return;
  searchFarmaciaPopularLive(input.value);
}

function quickFilterFarmaciaPopular(term, btnEl) {
  currentFpQuery = term;
  const input = document.getElementById("fpSearchInput");
  if (input) input.value = term;
  const statusBox = document.getElementById("fpCepApiStatus");
  if (statusBox) statusBox.style.display = "none";

  document.querySelectorAll("[data-fpquick]").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderFarmaciaPopularResults();
}

async function focusFarmaciaPopularOnMap(id) {
  openAppScreen("mapa");
  mapCurrentRadius = 25000;
  const radiusSelect = document.getElementById("mapRadiusFilter");
  if (radiusSelect) radiusSelect.value = String(mapCurrentRadius);
  mapSearchQuery = "";
  const searchInput = document.getElementById("mapLocationSearch");
  if (searchInput) searchInput.value = "";
  filterMapPoints("popular");

  await new Promise(resolve => setTimeout(resolve, 180));
  if (mapLocationsLoadPromise) await mapLocationsLoadPromise;
  if (!leafletMapInstance || !mapLocationsLoaded) return;
  const location = mapLocations.find(item => item.id === id && item.isPharmacy && item.hasPopularPharmacy);
  if (!location) {
    showToast("Este local não está cadastrado como ponto Farmácia Popular no mapa.");
    return;
  }

  leafletMapInstance.setView(location.coords, 16, { animate: true });
  const marker = leafletMarkersGroup.getLayers().find(layer => layer.mapLocationId === location.id);
  if (marker && typeof leafletMarkersGroup.zoomToShowLayer === "function") {
    leafletMarkersGroup.zoomToShowLayer(marker, () => marker.openPopup());
  } else if (marker) {
    marker.openPopup();
  }
  showToast(`Ponto do mapa: ${location.name}. Confirme a participação no programa com a unidade.`);
}

/* ==========================================================================
6. UPLOAD E PRÉVIA DE IMAGENS DA GALERIA / EVIDÊNCIAS
   ========================================================================== */
const MAX_REPORT_PHOTO_BYTES = 5 * 1024 * 1024;
const ALLOWED_REPORT_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

function handleImageFileSelect(inputEl, wrapId, imgId) {
  const file = inputEl.files && inputEl.files[0];
  const wrap = document.getElementById(wrapId);
  const img = document.getElementById(imgId);

  if (!file || !wrap || !img) return;
  if (file.size > MAX_REPORT_PHOTO_BYTES) {
    inputEl.value = "";
    showToast("Escolha uma imagem com até 5 MB.");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(evt) {
    img.src = evt.target.result;
    img.setAttribute("data-attached", evt.target.result);
    img.setAttribute("data-filename", file.name);
    wrap.style.display = "block";
    showToast("Imagem anexada com sucesso.");
  };
  reader.readAsDataURL(file);
}

function handleReportPhotoSelect(inputEl) {
  const file = inputEl.files && inputEl.files[0];
  const wrap = document.getElementById("denunciaImgPreviewWrap");
  const img = document.getElementById("denunciaImgPreview");
  if (!file || !wrap || !img) return;

  if (!ALLOWED_REPORT_PHOTO_TYPES.includes(file.type)) {
    inputEl.value = "";
    showToast("Formato não permitido. Envie uma imagem JPEG, PNG ou WebP.");
    return;
  }
  if (file.size > MAX_REPORT_PHOTO_BYTES) {
    inputEl.value = "";
    showToast("A fotografia deve ter no máximo 5 MB.");
    return;
  }

  if (img.dataset.previewUrl) {
    URL.revokeObjectURL(img.dataset.previewUrl);
  }
  const objectUrl = URL.createObjectURL(file);
  img.dataset.previewUrl = objectUrl;
  img.src = objectUrl;
  img.setAttribute("data-attached", file.name);
  wrap.style.display = "block";
  showToast("Evidência fotográfica anexada.");
}

function clearSelectedImage(inputId, wrapId, imgId) {
  const inputEl = document.getElementById(inputId);
  const wrap = document.getElementById(wrapId);
  const img = document.getElementById(imgId);

  if (inputEl) inputEl.value = "";
  if (img) {
    if (img.dataset.previewUrl) URL.revokeObjectURL(img.dataset.previewUrl);
    delete img.dataset.previewUrl;
    img.src = "";
    img.removeAttribute("data-attached");
    img.removeAttribute("data-filename");
  }
  if (wrap) wrap.style.display = "none";
}

/* ==========================================================================
7. BARRA DE PROGRESSO ESCOPADA (UTILITÁRIO COMPARTILHADO)
   ========================================================================== */
function updateScopedProgressBar(barSelector, activeStep) {
  const bar = document.querySelector(barSelector);
  if (!bar) return;

  const steps = bar.querySelectorAll(".progress-step");
  const dividers = bar.querySelectorAll(".progress-divider");

  steps.forEach(stepEl => {
    const num = parseInt(stepEl.dataset.step, 10);
    stepEl.classList.toggle("completed", num < activeStep);
    stepEl.classList.toggle("active", num === activeStep);
    stepEl.setAttribute("aria-current", num === activeStep ? "step" : "false");
  });

  dividers.forEach((dividerEl, idx) => {
    dividerEl.classList.toggle("completed", idx + 1 < activeStep);
  });
}

/* ==========================================================================
8. NOTÍCIAS, COMUNIDADE, SISTEMA DE APOIO E FEEDBACKS
   ========================================================================== */
const newsData = [
  {
    id: 1,
    tag: "Campanha de Vacinação",
    title: "Mutirão de atualização vacinal nas UBS do município",
    date: "27 Out 2026",
    desc: "Horários ampliados para imunização contra gripe e vacinas de rotina em todas as unidades.",
    img: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=420&q=80",
    fullText: "A Secretaria de Saúde ampliou o atendimento das salas de vacina em todas as UBS do município. O comparecimento pode ser feito com caderneta de vacinação e Cartão SUS para atualização das doses contra a gripe, hepatite e reforço contra a dengue."
  },
  {
    id: 2,
    tag: "Prevenção de Endemias",
    title: "Combate integrado a focos do mosquito Aedes aegypti",
    date: "25 Out 2026",
    desc: "Vistoria nos bairros e orientação sobre descarte seguro de recipientes.",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=420&q=80",
    fullText: "Ações conjuntas entre agentes ambientais e de saúde percorrem os bairros para eliminação de criadouros. A população pode acionar as ONGs parceiras e os pontos de coleta municipais para descarte adequado de materiais recicláveis."
  },
  {
    id: 3,
    tag: "Proteção Animal",
    title: "Feira de adoção responsável e agendamento de castração",
    date: "23 Out 2026",
    desc: "ONGs parceiras e rede municipal oferecem atendimento e orientações de guarda responsável.",
    img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=420&q=80",
    fullText: "Animais acolhidos e reabilitados por ONGs de proteção animal estarão disponíveis para adoção consciente neste sábado, com cadastro para mutirão gratuito de castração e microchipagem."
  }
];

const defaultCommunityData = [
  {
    id: 102,
    autor: "Rede Proteção Animal Litoral",
    autorEmail: "rede@animal.org",
    tema: "Proteção Animal",
    assunto: "Mutirão de castração gratuita e guarda responsável",
    texto: "Mutirão de castração gratuita com inscrições abertas para tutores cadastrados. Confira a documentação necessária e apoie a divulgação no bairro.",
    imagem: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80",
    curtidas: 68,
    apoiadores: ["morador@cuidacao.org.br"],
    feedbacks: [
      {
        id: 9001,
        autor: "Mariana Santos",
        autorEmail: "mariana@teste.com",
        nota: 5,
        texto: "Realizei o procedimento na semana passada, equipe veterinária extremamente atenciosa e organizada.",
        data: "Há 2h",
        likes: 4,
        liked: false
      }
    ]
  },
  {
    id: 101,
    autor: "Associação de Moradores Vila Maia",
    autorEmail: "vila@maia.org",
    tema: "Preservação Ambiental",
    assunto: "Plantio coletivo de mudas nativas na praça central",
    texto: "Neste sábado às 08h realizaremos o plantio coletivo de 40 mudas nativas da Mata Atlântica e limpeza da praça central.",
    imagem: "",
    curtidas: 42,
    apoiadores: [],
    feedbacks: [
      {
        id: 9002,
        autor: "Carlos Eduardo",
        autorEmail: "carlos@teste.com",
        nota: 5,
        texto: "Excelente iniciativa para o bairro. Levarei sacos de coleta seletiva e luvas extras.",
        data: "Há 5h",
        likes: 2,
        liked: false
      }
    ]
  }
];

let communityData = getJsonStorage("cuidacao_community_posts", defaultCommunityData);
let openFeedbackPanels = {};
let currentComunidadeStep = 1;

function saveCommunityState() {
  setJsonStorage("cuidacao_community_posts", communityData);
}

function renderNewsCards(searchQuery = "") {
  const container = document.getElementById("homeNewsList");
  if (!container) return;

  const filtered = newsData.filter(item => {
    if (!searchQuery) return true;
    return `${item.title} ${item.tag} ${item.desc}`.toLowerCase().includes(searchQuery.toLowerCase());
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="app-card" style="text-align:center; color:var(--text-secondary); font-size:calc(0.76rem * var(--font-scale));">Nenhuma notícia correspondente encontrada.</div>`;
    return;
  }

  container.innerHTML = filtered.map(n => `
    <article class="focus-card" onclick="openNewsDetail(${n.id})">
      <img class="focus-img" src="${escapeHtml(n.img)}" alt="${escapeHtml(n.title)}" onerror="this.src='https://placehold.co/240x200/159947/ffffff?text=cuidACAO'" />
      <div class="focus-body">
        <span class="focus-tag">${escapeHtml(n.tag)}</span>
        <h3 class="focus-title">${escapeHtml(n.title)}</h3>
        <span class="focus-date">${escapeHtml(n.date)}</span>
      </div>
    </article>
  `).join("");
}

function openNewsDetail(id) {
  const n = newsData.find(item => item.id === id);
  if (!n) return;
  document.getElementById("detailNewsCat").textContent = n.tag;
  const imgEl = document.getElementById("detailNewsImg");
  imgEl.src = n.img;
  imgEl.alt = n.title;
  document.getElementById("detailNewsTitle").textContent = n.title;
  document.getElementById("detailNewsDate").textContent = n.date;
  document.getElementById("detailNewsText").textContent = n.fullText;
  document.getElementById("newsDetailSheet").classList.add("open");
}

function closeNewsDetailSheet() {
  document.getElementById("newsDetailSheet").classList.remove("open");
}

function renderCommunityFeed() {
  const homePreview = document.getElementById("homeCommunityPreview");
  const fullList = document.getElementById("communityFeedList");

  communityData.sort((a, b) => (b.curtidas || 0) - (a.curtidas || 0));

  const defaultAuthorName = currentUser ? currentUser.nome : "";
  const userEmail = currentUser ? currentUser.email : "";

  const buildPostCard = (post, isPreview = false) => {
    if (!Array.isArray(post.apoiadores)) post.apoiadores = [];

    const isSupported = Boolean(userEmail && post.apoiadores.includes(userEmail));
    const feedbacks = Array.isArray(post.feedbacks) ? post.feedbacks : [];
    const isPanelOpen = Boolean(openFeedbackPanels[post.id]);
    const isAuthor = Boolean(userEmail && userEmail === post.autorEmail);

    const avgRating = feedbacks.length > 0
      ? (feedbacks.reduce((acc, f) => acc + (Number(f.nota) || 5), 0) / feedbacks.length).toFixed(1)
      : null;

    const headline = post.assunto || post.autor;
    const showAuthorSubline = Boolean(post.assunto);

    return `
      <div class="app-card" id="post-${Number(post.id)}">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
          <span class="badge-pill" style="margin:0;">${escapeHtml(post.tema)}</span>
          <div style="display:flex; gap:8px; align-items:center;">
            ${avgRating ? `
              <span class="rating-badge">
                <span style="color:var(--brand-primary); display:inline-flex;">${ICONS.starFilled}</span>
                <span>${avgRating} (${feedbacks.length})</span>
              </span>
            ` : ""}
            ${isAuthor && !isPreview ? `
              <button type="button" class="btn-outline" style="padding:3px 7px; width:auto; color:#dc2626; border-color:#fca5a5;" onclick="deletePost(${Number(post.id)})" title="Excluir publicação" aria-label="Excluir publicação">
                ${ICONS.trash}
              </button>
            ` : ""}
          </div>
        </div>

        <h3 style="font-size:calc(0.88rem * var(--font-scale)); font-weight:700; margin-top:4px; margin-bottom:2px; color:var(--text-primary);">
          ${escapeHtml(headline)}
        </h3>
        ${showAuthorSubline ? `
          <p style="font-size:calc(0.71rem * var(--font-scale)); color:var(--text-muted); font-weight:600; margin-bottom:6px;">
            Publicado por ${escapeHtml(post.autor)}
          </p>
        ` : ""}
        <p style="font-size:calc(0.78rem * var(--font-scale)); color:var(--text-secondary); line-height:1.45;">
          ${escapeHtml(post.texto)}
        </p>

        ${post.imagem ? `
          <img src="${escapeHtml(post.imagem)}" alt="Imagem anexada à publicação de ${escapeHtml(post.autor)}" class="attached-media-img" />
        ` : ""}

        <div class="post-actions-row">
          <button
            type="button"
            onclick="${isPreview ? "openAppScreen('comunidade')" : `toggleFeedbackSection(${Number(post.id)})`}"
            class="pill-btn ${isPanelOpen && !isPreview ? "active" : ""}"
            style="padding:5px 11px;"
          >
            ${ICONS.comment}
            <span>Feedbacks (${feedbacks.length})</span>
          </button>

          <button
            type="button"
            onclick="toggleLikePost(${Number(post.id)})"
            class="pill-btn ${isSupported ? "active" : ""}"
            style="padding:5px 11px;"
            title="${isSupported ? "Remover apoio" : "Apoiar publicação"}"
          >
            ${isSupported ? ICONS.starFilled : ICONS.starOutline}
            <span>${isSupported ? "Apoiado" : "Apoiar"} (${Number(post.curtidas) || 0})</span>
          </button>
        </div>

        ${!isPreview && isPanelOpen ? `
          <div class="feedback-section">
            <h4 style="font-size:calc(0.76rem * var(--font-scale)); font-weight:700; margin-bottom:8px;">
              Avaliações e Comentários
            </h4>

            ${feedbacks.length === 0 ? `
              <p style="font-size:calc(0.73rem * var(--font-scale)); color:var(--text-muted); margin-bottom:8px;">
                Nenhum comentário registrado. Envie o primeiro feedback abaixo.
              </p>
            ` : feedbacks.map(fb => `
              <div class="feedback-item">
                <div class="feedback-item-header">
                  <span class="feedback-author">${escapeHtml(fb.autor)}</span>
                  <div style="display:flex; gap:8px; align-items:center;">
                    <span class="feedback-stars" aria-label="Nota ${Number(fb.nota) || 5} de 5">${renderStarIcons(fb.nota)}</span>
                    ${userEmail && fb.autorEmail === userEmail ? `
                      <button type="button" style="background:none; border:none; color:#dc2626; cursor:pointer;" onclick="deleteFeedback(${Number(post.id)}, ${Number(fb.id)})" title="Excluir comentário" aria-label="Excluir comentário">
                        ${ICONS.trash}
                      </button>
                    ` : ""}
                  </div>
                </div>
                <p class="feedback-text">${escapeHtml(fb.texto)}</p>
                <div class="feedback-meta-actions">
                  <span style="font-size:calc(0.66rem * var(--font-scale)); color:var(--text-muted);">${escapeHtml(fb.data || "Hoje")}</span>
                  <button type="button" class="feedback-mini-btn" onclick="likeFeedbackComment(${Number(post.id)}, ${Number(fb.id)})">
                    ${ICONS.thumbUp}
                    <span>Útil (${Number(fb.likes) || 0})</span>
                  </button>
                  <button type="button" class="feedback-mini-btn" onclick="replyToFeedback(${Number(post.id)}, decodeURIComponent('${encodeURIComponent(fb.autor || "")}'))">
                    ${ICONS.reply}
                    <span>Responder</span>
                  </button>
                </div>
              </div>
            `).join("")}

            <form class="feedback-form" onsubmit="handleFeedbackSubmit(event, ${Number(post.id)})">
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <input
                  type="text"
                  id="fbAutor-${Number(post.id)}"
                  class="form-input"
                  style="flex:1; min-width:140px; padding:7px 10px; font-size:calc(0.75rem * var(--font-scale));"
                  placeholder="Seu nome"
                  value="${escapeHtml(defaultAuthorName)}"
                  required
                  disabled
                />
                <select
                  id="fbNota-${Number(post.id)}"
                  class="form-input"
                  style="width:145px; padding:7px 8px; font-size:calc(0.74rem * var(--font-scale));"
                  aria-label="Avaliação"
                >
                  <option value="5">Nota 5 — Excelente</option>
                  <option value="4">Nota 4 — Muito bom</option>
                  <option value="3">Nota 3 — Regular</option>
                  <option value="2">Nota 2 — Baixa</option>
                  <option value="1">Nota 1 — Crítica</option>
                </select>
              </div>
              <div style="display:flex; gap:6px;">
                <input
                  type="text"
                  id="fbTexto-${Number(post.id)}"
                  class="form-input"
                  style="padding:7px 10px; font-size:calc(0.75rem * var(--font-scale));"
                  placeholder="Escreva seu comentário ou avaliação..."
                  required
                  maxlength="200"
                />
                <button type="submit" class="btn-main" style="width:auto; padding:0 14px; font-size:calc(0.75rem * var(--font-scale));">
                  Enviar
                </button>
              </div>
            </form>
          </div>
        ` : ""}
      </div>
    `;
  };

  if (homePreview) {
    homePreview.innerHTML = communityData.length > 0
      ? buildPostCard(communityData[0], true)
      : `<div class="app-card" style="text-align:center; color:var(--text-secondary);">Nenhuma iniciativa publicada ainda.</div>`;
  }
  if (fullList) {
    fullList.innerHTML = communityData.length > 0
      ? communityData.map(p => buildPostCard(p, false)).join("")
      : `<div class="app-card" style="text-align:center; color:var(--text-secondary);">Nenhuma publicação registrada no mural.</div>`;
  }
}

function toggleLikePost(id) {
  if (!currentUser) {
    showToast("Faça login para apoiar.");
    return;
  }
  const p = communityData.find(item => item.id === id);
  if (!p) return;

  if (!Array.isArray(p.apoiadores)) p.apoiadores = [];

  const userEmail = currentUser.email;
  const index = p.apoiadores.indexOf(userEmail);

  if (index > -1) {
    p.apoiadores.splice(index, 1);
    p.curtidas = Math.max(0, (p.curtidas || 0) - 1);
    showToast("Apoio removido.");
  } else {
    p.apoiadores.push(userEmail);
    p.curtidas = (p.curtidas || 0) + 1;
    showToast("Apoio contabilizado.");
  }

  saveCommunityState();
  renderCommunityFeed();
}

function toggleFeedbackSection(postId) {
  openFeedbackPanels[postId] = !openFeedbackPanels[postId];
  renderCommunityFeed();
}

function deletePost(postId) {
  if (!currentUser) return;
  const postIndex = communityData.findIndex(item => item.id === postId);
  if (postIndex === -1) return;

  if (communityData[postIndex].autorEmail !== currentUser.email) {
    showToast("Você não tem permissão para excluir esta publicação.");
    return;
  }

  if (confirm("Tem certeza que deseja excluir esta publicação? Essa ação não pode ser desfeita.")) {
    communityData.splice(postIndex, 1);
    saveCommunityState();
    renderCommunityFeed();
    showToast("Publicação excluída com sucesso.");
  }
}

function deleteFeedback(postId, fbId) {
  if (!currentUser) return;
  const post = communityData.find(item => item.id === postId);
  if (!post || !Array.isArray(post.feedbacks)) return;

  const fbIndex = post.feedbacks.findIndex(f => f.id === fbId);
  if (fbIndex === -1) return;

  if (post.feedbacks[fbIndex].autorEmail !== currentUser.email) {
    showToast("Você não tem permissão para excluir este comentário.");
    return;
  }

  if (confirm("Tem certeza que deseja excluir seu comentário?")) {
    post.feedbacks.splice(fbIndex, 1);
    saveCommunityState();
    renderCommunityFeed();
    showToast("Comentário excluído.");
  }
}

function handleFeedbackSubmit(e, postId) {
  e.preventDefault();
  if (!currentUser) {
    showToast("Faça login para comentar.");
    return;
  }

  const post = communityData.find(item => item.id === postId);
  if (!post) return;

  const notaInput = document.getElementById(`fbNota-${postId}`);
  const textoInput = document.getElementById(`fbTexto-${postId}`);

  const nota = notaInput ? parseInt(notaInput.value, 10) : 5;
  const texto = textoInput ? textoInput.value.trim() : "";

  if (!texto) return;

  if (contemLinguagemInadequada(texto)) {
    showToast("Linguagem inadequada detectada. Por favor, mantenha o respeito.");
    return;
  }

  if (!Array.isArray(post.feedbacks)) {
    post.feedbacks = [];
  }

  post.feedbacks.push({
    id: Date.now(),
    autor: currentUser.nome,
    autorEmail: currentUser.email,
    nota,
    texto,
    data: "Agora mesmo",
    likes: 0,
    liked: false
  });

  openFeedbackPanels[postId] = true;
  saveCommunityState();
  renderCommunityFeed();
  showToast("Feedback registrado na publicação.");
}

function likeFeedbackComment(postId, fbId) {
  const post = communityData.find(item => item.id === postId);
  if (!post || !Array.isArray(post.feedbacks)) return;

  const fb = post.feedbacks.find(f => f.id === fbId);
  if (!fb) return;

  if (fb.liked) {
    showToast("Avaliação de comentário já registrada.");
    return;
  }

  fb.liked = true;
  fb.likes = (fb.likes || 0) + 1;
  saveCommunityState();
  renderCommunityFeed();
}

function replyToFeedback(postId, authorName) {
  openFeedbackPanels[postId] = true;
  renderCommunityFeed();
  setTimeout(() => {
    const input = document.getElementById(`fbTexto-${postId}`);
    if (input) {
      input.value = `@${authorName} `;
      input.focus();
    }
  }, 50);
}

/* Fluxo em 4 etapas do Mural Comunitário */
function validateComunidadeStep(upToStep) {
  if (upToStep >= 2) {
    const assuntoInput = document.getElementById("postAssunto");
    const assunto = assuntoInput ? assuntoInput.value.trim() : "";
    if (assunto.length < 3) {
      showToast("Informe um assunto com pelo menos 3 caracteres.");
      if (assuntoInput) assuntoInput.focus();
      return false;
    }
    if (contemLinguagemInadequada(assunto)) {
      showToast("Linguagem inadequada detectada no assunto.");
      if (assuntoInput) assuntoInput.focus();
      return false;
    }
  }

  if (upToStep >= 3) {
    const textoInput = document.getElementById("postTexto");
    const texto = textoInput ? textoInput.value.trim() : "";
    if (texto.length < 5) {
      showToast("Escreva o conteúdo da publicação (mínimo de 5 caracteres).");
      if (textoInput) textoInput.focus();
      return false;
    }
    if (contemLinguagemInadequada(texto)) {
      showToast("Linguagem inadequada detectada. Por favor, mantenha o respeito.");
      if (textoInput) textoInput.focus();
      return false;
    }
  }

  return true;
}

function showComunidadeStep(stepNum) {
  currentComunidadeStep = stepNum;
  document.querySelectorAll(".comunidade-step").forEach(step => step.classList.remove("active"));

  const stepContainer = document.getElementById(`comunidade-step-${stepNum}`);
  if (stepContainer) stepContainer.classList.add("active");

  updateScopedProgressBar(".comunidade-progress-bar", stepNum);

  const assunto = document.getElementById("postAssunto")?.value.trim() || "—";
  const step2Assunto = document.getElementById("comunidade-step2-assunto");
  if (step2Assunto) step2Assunto.textContent = assunto;

  if (stepNum === 4) {
    const tema = document.getElementById("postTema")?.value || "—";
    const texto = document.getElementById("postTexto")?.value.trim() || "—";
    const imgPreview = document.getElementById("postImgPreview");
    const imgAttached = imgPreview ? (imgPreview.getAttribute("data-attached") || "") : "";
    const fileName = imgPreview ? (imgPreview.getAttribute("data-filename") || "Fotografia anexada") : "";

    document.getElementById("comunidade-step4-tipo").textContent = tema;
    document.getElementById("comunidade-step4-assunto").textContent = assunto;
    document.getElementById("comunidade-step4-texto").textContent = texto;
    document.getElementById("comunidade-step4-img").textContent = imgAttached ? fileName : "Nenhuma imagem anexada";
  }
}

function nextComunidadeStep(targetStep) {
  if (!validateComunidadeStep(targetStep)) return;
  showComunidadeStep(targetStep);
}

function goToComunidadeStep(targetStep) {
  if (targetStep <= currentComunidadeStep) {
    showComunidadeStep(targetStep);
    return;
  }
  nextComunidadeStep(targetStep);
}

function handlePostSubmit(e) {
  e.preventDefault();
  if (!currentUser) {
    showToast("Faça login para publicar no mural comunitário.");
    return false;
  }

  if (currentComunidadeStep < 4) {
    nextComunidadeStep(currentComunidadeStep + 1);
    return false;
  }

  if (!validateComunidadeStep(4)) return false;

  const tema = document.getElementById("postTema")?.value || "Ação Comunitária";
  const assunto = document.getElementById("postAssunto")?.value.trim() || "";
  const texto = document.getElementById("postTexto")?.value.trim() || "";
  const imgPreview = document.getElementById("postImgPreview");
  const imgAttached = imgPreview ? (imgPreview.getAttribute("data-attached") || "") : "";

  const newPost = {
    id: Date.now(),
    autor: currentUser.nome,
    autorEmail: currentUser.email,
    tema,
    assunto,
    texto,
    imagem: imgAttached,
    curtidas: 0,
    apoiadores: [],
    feedbacks: []
  };

  communityData.unshift(newPost);
  saveCommunityState();
  renderCommunityFeed();

  const form = document.getElementById("postForm");
  if (form) form.reset();
  const counterEl = document.getElementById("contadorCaracteresMural");
  if (counterEl) counterEl.textContent = "0 / 400";
  clearSelectedImage("postImagemInput", "postImgPreviewWrap", "postImgPreview");
  showComunidadeStep(1);

  showToast("Comunicado publicado no mural comunitário.");
  return false;
}

/* ==========================================================================
9. CENTRAL DE FISCALIZAÇÃO E DENÚNCIAS (ETAPAS, GPS E HISTÓRICO)
   ========================================================================== */
const DENUNCIA_TIPOS = {
  ambiental: [
    "Foco de dengue, água parada ou criadouro do mosquito",
    "Descarte irregular de resíduos sólidos ou entulho",
    "Queimada urbana ou foco de incêndio em vegetação",
    "Lançamento de efluentes em rios, canais ou praias",
    "Supressão ou poda predatória de vegetação nativa",
    "Terreno baldio com vegetação densa ou lixo",
    "Vazamento ou esgoto a céu aberto"
  ],
  animal: [
    "Abandono de animal em via pública ou imóvel desocupado",
    "Maus-tratos físicos ou privação de água e alimento",
    "Animal ferido em via pública necessitando de resgate",
    "Confinamento inadequado ou insalubridade severa"
  ]
};

const GUARUJA_NEIGHBORHOODS_REF = [
  { name: "Perequê", lat: -23.9368, lng: -46.1825 },
  { name: "Praia de Pernambuco", lat: -23.9682, lng: -46.1912 },
  { name: "Enseada", lat: -23.9865, lng: -46.2291 },
  { name: "Morrinhos", lat: -23.9685, lng: -46.2510 },
  { name: "Vila Maia", lat: -23.9906, lng: -46.2532 },
  { name: "Pitangueiras / Centro", lat: -23.9935, lng: -46.2595 },
  { name: "Astúrias", lat: -24.0018, lng: -46.2647 },
  { name: "Tombo", lat: -24.0142, lng: -46.2725 },
  { name: "Guaiúba", lat: -24.0185, lng: -46.2912 },
  { name: "Vila Santa Rosa", lat: -23.9943, lng: -46.2862 },
  { name: "Vicente de Carvalho", lat: -23.9410, lng: -46.2895 },
  { name: "Paecara", lat: -23.9488, lng: -46.2922 },
  { name: "Jardim Boa Esperança", lat: -23.9565, lng: -46.2830 },
  { name: "Santa Cruz dos Navegantes", lat: -23.9875, lng: -46.3085 }
];

let denunciasHistory = [];
let currentDenunciaStep = 1;

function selectDenunciaType(type) {
  const normalized = type === "animal" ? "animal" : "ambiental";
  const catInput = document.getElementById("denunciaCatInput");
  const selectEl = document.getElementById("denunciaSelectTipo");
  const pillAmb = document.getElementById("pillDenAmbiental");
  const pillAni = document.getElementById("pillDenAnimal");

  if (catInput) catInput.value = normalized;
  if (pillAmb) pillAmb.classList.toggle("active", normalized === "ambiental");
  if (pillAni) pillAni.classList.toggle("active", normalized === "animal");

  if (selectEl) {
    const options = DENUNCIA_TIPOS[normalized] || DENUNCIA_TIPOS.ambiental;
    selectEl.innerHTML = options
      .map(opt => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
      .join("");
  }

  if (currentDenunciaStep === 4) {
    populateDenunciaReviewSummary();
  }
}

function openDenunciaCategory(type) {
  selectDenunciaType(type);
  showDenunciaStep(1);
  openAppScreen("denuncias");
}

function clearManualDenunciaCoords() {
  const latEl = document.getElementById("denunciaLatInput");
  const lngEl = document.getElementById("denunciaLngInput");
  const hintEl = document.getElementById("denunciaGpsHint");
  if (latEl) latEl.value = "";
  if (lngEl) lngEl.value = "";
  if (hintEl) hintEl.hidden = true;
}

function resolveNearestGuarujaArea(lat, lng) {
  let closest = null;
  let minMeters = Infinity;
  for (const nb of GUARUJA_NEIGHBORHOODS_REF) {
    const d = haversineDistanceMeters([lat, lng], [nb.lat, nb.lng]);
    if (d < minMeters) {
      minMeters = d;
      closest = nb;
    }
  }
  if (closest && minMeters <= 6000) {
    return `Próximo a ${closest.name}, Guarujá/SP (${lat.toFixed(5)}, ${lng.toFixed(5)})`;
  }
  return `Coordenadas GPS (${lat.toFixed(5)}, ${lng.toFixed(5)})`;
}

function useGpsLocation() {
  if (!navigator.geolocation) {
    showToast("Geolocalização não suportada neste navegador.");
    return;
  }

  showToast("Obtendo localização via GPS...");
  navigator.geolocation.getCurrentPosition(
    pos => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const localInput = document.getElementById("denunciaLocalInput");
      const latInput = document.getElementById("denunciaLatInput");
      const lngInput = document.getElementById("denunciaLngInput");
      const hintEl = document.getElementById("denunciaGpsHint");

      if (localInput) localInput.value = resolveNearestGuarujaArea(lat, lng);
      if (latInput) latInput.value = String(lat);
      if (lngInput) lngInput.value = String(lng);
      if (hintEl) hintEl.hidden = false;
      showToast("Localização GPS preenchida com sucesso.");
    },
    () => {
      showToast("Não foi possível acessar o GPS. Informe o endereço manualmente.");
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function updateDenunciaCounter() {
  const descInput = document.getElementById("denunciaDescInput");
  const counterEl = document.getElementById("contadorCaracteresDenuncia");
  if (descInput && counterEl) {
    counterEl.textContent = `${descInput.value.length} / 1000`;
  }
}

function setupCharacterCounters() {
  const denunciaDesc = document.getElementById("denunciaDescInput");
  if (denunciaDesc) {
    denunciaDesc.addEventListener("input", updateDenunciaCounter);
    updateDenunciaCounter();
  }

  const muralTexto = document.getElementById("postTexto");
  const muralCounter = document.getElementById("contadorCaracteresMural");
  if (muralTexto && muralCounter) {
    const updateMural = () => {
      muralCounter.textContent = `${muralTexto.value.length} / 400`;
    };
    muralTexto.addEventListener("input", updateMural);
    updateMural();
  }
}

function validateDenunciaStep(upToStep) {
  if (upToStep >= 2) {
    const tipo = document.getElementById("denunciaSelectTipo")?.value || "";
    if (!tipo) {
      showToast("Selecione a natureza da ocorrência.");
      return false;
    }
  }

  if (upToStep >= 3) {
    const localInput = document.getElementById("denunciaLocalInput");
    const localVal = localInput ? localInput.value.trim() : "";
    if (localVal.length < 3) {
      showToast("Informe o endereço ou ponto de referência (mínimo de 3 caracteres).");
      if (localInput) localInput.focus();
      return false;
    }
    if (contemLinguagemInadequada(localVal)) {
      showToast("Linguagem inadequada detectada no campo de endereço.");
      if (localInput) localInput.focus();
      return false;
    }
  }

  if (upToStep >= 4) {
    const descInput = document.getElementById("denunciaDescInput");
    const descVal = descInput ? descInput.value.trim() : "";
    if (descVal.length < 10) {
      showToast("A descrição do relato deve ter no mínimo 10 caracteres.");
      if (descInput) descInput.focus();
      return false;
    }
    if (contemLinguagemInadequada(descVal)) {
      showToast("Linguagem inadequada detectada. Seja objetivo e respeitoso no relato.");
      if (descInput) descInput.focus();
      return false;
    }
  }

  return true;
}

function populateDenunciaReviewSummary() {
  const cat = document.getElementById("denunciaCatInput")?.value || "ambiental";
  const tipo = document.getElementById("denunciaSelectTipo")?.value || "—";
  const local = document.getElementById("denunciaLocalInput")?.value.trim() || "—";
  const desc = document.getElementById("denunciaDescInput")?.value.trim() || "—";
  const photoInput = document.getElementById("denunciaImagemInput");
  const photoFile = photoInput && photoInput.files && photoInput.files[0] ? photoInput.files[0] : null;

  document.getElementById("denuncia-step4-category").textContent =
    cat === "animal" ? "Proteção e Bem-Estar Animal" : "Ocorrência Ambiental";
  document.getElementById("denuncia-step4-tipo").textContent = tipo;
  document.getElementById("denuncia-step4-local").textContent = local;
  document.getElementById("denuncia-step4-desc").textContent = desc;
  document.getElementById("denuncia-step4-img").textContent = photoFile
    ? `Imagem anexada (${photoFile.name})`
    : "Sem fotografia anexada";
}

function showDenunciaStep(stepNum) {
  currentDenunciaStep = stepNum;
  document.querySelectorAll(".denuncia-step").forEach(step => step.classList.remove("active"));

  const stepContainer = document.getElementById(`denuncia-step-${stepNum}`);
  if (stepContainer) stepContainer.classList.add("active");

  updateScopedProgressBar(".denuncia-progress-bar", stepNum);

  if (stepNum === 4) {
    populateDenunciaReviewSummary();
  }
}

function nextDenunciaStep(targetStep) {
  if (!validateDenunciaStep(targetStep)) return;
  showDenunciaStep(targetStep);
}

function goToDenunciaStep(targetStep) {
  if (targetStep <= currentDenunciaStep) {
    showDenunciaStep(targetStep);
    return;
  }
  nextDenunciaStep(targetStep);
}

async function handleDenunciaSubmit(e) {
  e.preventDefault();
  if (!currentUser) {
    showToast("Faça login para registrar uma ocorrência.");
    return false;
  }

  if (currentDenunciaStep < 4) {
    nextDenunciaStep(currentDenunciaStep + 1);
    return false;
  }

  if (!validateDenunciaStep(4)) return false;

  const catInput = document.getElementById("denunciaCatInput");
  const tipoSelect = document.getElementById("denunciaSelectTipo");
  const localInput = document.getElementById("denunciaLocalInput");
  const descInput = document.getElementById("denunciaDescInput");
  const latInput = document.getElementById("denunciaLatInput");
  const lngInput = document.getElementById("denunciaLngInput");
  const photoInput = document.getElementById("denunciaImagemInput");
  const submitBtn = document.getElementById("denunciaSubmitBtn");

  const formData = new FormData();
  formData.append("category", catInput ? catInput.value : "ambiental");
  formData.append("incident_type", tipoSelect ? tipoSelect.value : "");
  formData.append("location", localInput ? localInput.value.trim() : "");
  formData.append("description", descInput ? descInput.value.trim() : "");

  const latVal = latInput ? latInput.value.trim() : "";
  const lngVal = lngInput ? lngInput.value.trim() : "";
  if (latVal && lngVal) {
    formData.append("latitude", latVal);
    formData.append("longitude", lngVal);
  }

  const photo = photoInput && photoInput.files ? photoInput.files[0] : null;
  if (photo) {
    formData.append("photo", photo);
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Registrando protocolo...";
  }

  try {
    const result = await apiRequest("/api/v1/reports", {
      method: "POST",
      body: formData
    });

    const currentCat = catInput ? catInput.value : "ambiental";
    const form = document.getElementById("denunciaForm");
    if (form) form.reset();
    selectDenunciaType(currentCat);
    clearManualDenunciaCoords();
    clearSelectedImage("denunciaImagemInput", "denunciaImgPreviewWrap", "denunciaImgPreview");
    updateDenunciaCounter();
    showDenunciaStep(1);

    await Promise.all([loadDenunciasHistory(), loadNotifications()]);
    showToast(`Ocorrência registrada sob o protocolo ${result.data.protocol}.`);
  } catch (error) {
    showToast(error.message);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Confirmar e Enviar Denúncia";
    }
  }

  return false;
}

async function loadDenunciasHistory() {
  if (!currentUser) {
    denunciasHistory = [];
    renderDenunciasHistory();
    return;
  }
  try {
    const result = await apiRequest("/api/v1/reports");
    denunciasHistory = Array.isArray(result.data) ? result.data : [];
    renderDenunciasHistory();
  } catch (error) {
    showToast(error.message);
  }
}

async function refreshCitizenReports() {
  if (!currentUser) {
    showToast("Faça login para consultar seus protocolos.");
    return;
  }
  await Promise.all([loadDenunciasHistory(), loadNotifications()]);
  showToast("Lista de protocolos atualizada.");
}

function renderDenunciasHistory() {
  const container = document.getElementById("denunciasHistoryList");
  if (!container) return;

  if (!currentUser || denunciasHistory.length === 0) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:18px 14px;">
        <p style="font-size:calc(0.8rem * var(--font-scale)); font-weight:600; color:var(--text-secondary);">
          Nenhum protocolo registrado nesta conta até o momento.
        </p>
        <span style="font-size:calc(0.72rem * var(--font-scale)); color:var(--text-muted);">
          Suas ocorrências ambientais e de proteção animal aparecerão aqui com acompanhamento de status.
        </span>
      </div>
    `;
    return;
  }

  container.innerHTML = denunciasHistory.map(report => {
    const createdDate = new Date(report.created_at).toLocaleString("pt-BR");
    const catLabel = report.category === "animal" ? "Proteção Animal" : "Ambiental";
    const statusLabel = report.status_label || report.status;
    const photos = Array.isArray(report.photos) ? report.photos : [];
    const history = Array.isArray(report.history) ? report.history : [];

    return `
      <article class="app-card">
        <div class="protocol-header-row">
          <div>
            <span class="badge-pill" style="margin:0 6px 0 0;">${escapeHtml(catLabel)}</span>
            <span class="protocol-code">${escapeHtml(report.protocol)}</span>
          </div>
          <span class="status-chip status-${escapeHtml(report.status)}">${escapeHtml(statusLabel)}</span>
        </div>

        <h3 style="font-size:calc(0.84rem * var(--font-scale)); font-weight:700; color:var(--text-primary); margin-bottom:4px;">
          ${escapeHtml(report.incident_type)}
        </h3>
        <p style="font-size:calc(0.76rem * var(--font-scale)); color:var(--text-secondary); line-height:1.42; margin-bottom:6px;">
          ${escapeHtml(report.description)}
        </p>

        <div class="ong-meta-list">
          <div class="ong-meta-row">
            ${ICONS.pin}
            <span>${escapeHtml(report.location)}</span>
          </div>
          <div class="ong-meta-row">
            ${ICONS.clock}
            <span>Registrada em ${escapeHtml(createdDate)}</span>
          </div>
        </div>

        ${photos.length > 0 ? photos.map(photo => `
          <a href="${escapeHtml(photo.url)}" target="_blank" rel="noopener noreferrer">
            <img src="${escapeHtml(photo.url)}" alt="Evidência do protocolo ${escapeHtml(report.protocol)}" class="report-photo-thumb" loading="lazy" />
          </a>
        `).join("") : ""}

        ${history.length > 0 ? `
          <ul class="report-history">
            ${history.map(item => `
              <li>
                <strong>${escapeHtml(item.new_status_label || item.new_status)}</strong>
                — ${escapeHtml(new Date(item.changed_at).toLocaleString("pt-BR"))}
              </li>
            `).join("")}
          </ul>
        ` : ""}
      </article>
    `;
  }).join("");
}

/* ==========================================================================
10. MAPA DE SERVIÇOS (LEAFLET + AGRUPAMENTO + PAINEL DE 3 ESTADOS)
   ========================================================================== */
const DEFAULT_MAP_CENTER = [-23.9685, -46.2450];
let mapLocations = [];
let mapLocationsLoaded = false;
let mapLocationsLoadPromise = null;
let leafletMapInstance = null;
let leafletMarkersGroup = null;
let mapUserMarker = null;
let mapReferenceCoords = [...DEFAULT_MAP_CENTER];

let mapCurrentDomain = "all";
let mapCurrentCategory = "all";
let mapOnlyPopularPharmacy = false;
let mapPharmaciesVisible = true;
let mapOnlyOpenNow = false;
let mapCurrentRadius = 25000;
let mapSearchQuery = "";
let mapSearchTimer = null;
let mapStyle = "satellite";
let mapPanelState = "expanded";

function escapeMapHtml(value) {
  return escapeHtml(value);
}

function haversineDistanceMeters(coordsA, coordsB) {
  const [lat1, lon1] = coordsA;
  const [lat2, lon2] = coordsB;
  const R = 6371000;
  const toRad = deg => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function getMapDistanceMeters(coords) {
  if (!Array.isArray(coords) || coords.length < 2) return 0;
  return haversineDistanceMeters(mapReferenceCoords, coords);
}

function formatMapDistance(meters) {
  if (!Number.isFinite(meters)) return "";
  return meters >= 1000
    ? `${(meters / 1000).toFixed(1).replace(".", ",")} km`
    : `${Math.round(meters)} m`;
}

function getMapLocationStatus(openingHours) {
  if (!openingHours || typeof openingHours !== "object") {
    return { open: false, text: "Horário sob consulta" };
  }
  const now = new Date();
  const sched = openingHours[String(now.getDay())];
  if (!sched || !sched.open || !sched.close) {
    return { open: false, text: "Fechado hoje" };
  }
  if (sched.open === "00:00" && sched.close === "23:59") {
    return { open: true, text: "Aberto 24 horas" };
  }
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const current = `${hh}:${mm}`;
  if (current >= sched.open && current <= sched.close) {
    return { open: true, text: `Aberto agora • Fecha às ${sched.close}` };
  }
  return { open: false, text: `Fechado • Abre às ${sched.open}` };
}

function setMapLocationsMessage(message) {
  const container = document.getElementById("mapLocationsContainer");
  if (!container) return;
  container.innerHTML = `<p class="map-locations-status">${escapeMapHtml(message)}</p>`;
}

function createMapLocationIcon(location) {
  const shortName = String(location.name || "")
    .split("(")[0]
    .split("–")[0]
    .trim();
  const pinSvg = MAP_PIN_ICONS[location.iconType] || MAP_PIN_ICONS.clinic;
  const fpBadge = location.hasPopularPharmacy
    ? `<span class="map-pin-fp" title="Marca demonstrativa Farmácia Popular">FP</span>`
    : "";

  const html = `
    <div class="map-pin-wrapper" style="--pin-color: ${escapeMapHtml(location.color || "#159947")};">
      <span class="map-pin-label">${escapeMapHtml(shortName)}</span>
      <div class="map-pin-head">
        ${fpBadge}
        ${pinSvg}
      </div>
      <span class="map-pin-tip"></span>
    </div>
  `;

  return L.divIcon({
    className: "",
    html,
    iconSize: [44, 48],
    iconAnchor: [22, 48],
    popupAnchor: [0, -46]
  });
}

function createMapLocationPopup(location) {
  const status = getMapLocationStatus(location.openingHours);
  const servicesList = (location.services || [])
    .slice(0, 4)
    .map(svc => `<li>${escapeMapHtml(svc)}</li>`)
    .join("");
  const fpNote = location.hasPopularPharmacy
    ? `<p class="map-popup-fp">Programa Farmácia Popular (cadastro demonstrativo — confirme com a unidade)</p>`
    : "";
  const distanceStr = formatMapDistance(location.distanceMeters ?? getMapDistanceMeters(location.coords));
  const ratingBlock = location.totalReviews > 0
    ? `
      <p class="map-popup-rating">Média demonstrativa: <strong>${location.score.toFixed(1)} / 5</strong> (${location.totalReviews} aval.)</p>
      <div class="map-rating-breakdown">
        <span>Tempo de espera <strong>${location.avgWaitTime.toFixed(1)}</strong></span>
        <span>Acessibilidade <strong>${location.avgAccessibility.toFixed(1)}</strong></span>
        <span>Atendimento humanizado <strong>${location.avgHumanizedCare.toFixed(1)}</strong></span>
      </div>
    `
    : `<p class="map-popup-rating">Sem avaliações demonstrativas registradas</p>`;

  const [lat, lng] = location.coords;
  const [origLat, origLng] = mapReferenceCoords;
  const routeUrl = `https://www.google.com/maps/dir/?api=1&origin=${origLat},${origLng}&destination=${lat},${lng}`;

  return `
    <div class="map-popup">
      <span class="map-popup-category" style="background:${escapeMapHtml(location.color || "#159947")};">
        ${escapeMapHtml(location.categoryName)}
      </span>
      <h4 class="map-popup-title">${escapeMapHtml(location.name)}</h4>
      <p class="map-popup-status ${status.open ? "is-open" : "is-closed"}">${escapeMapHtml(status.text)}</p>
      <p>${escapeMapHtml(location.address)}</p>
      ${fpNote}
      <p class="map-popup-distance">Distância aproximada: ${escapeMapHtml(distanceStr)}</p>
      ${servicesList ? `<ul class="map-popup-services">${servicesList}</ul>` : ""}
      ${ratingBlock}
      <a class="map-popup-route" href="${escapeMapHtml(routeUrl)}" target="_blank" rel="noopener noreferrer">
        Traçar rota no Google Maps →
      </a>
    </div>
  `;
}

function updateMapPharmacyToggleButton() {
  const btn = document.getElementById("pharmacyLayerToggle");
  if (!btn) return;
  btn.classList.toggle("active", mapPharmaciesVisible);
  btn.setAttribute("aria-pressed", String(mapPharmaciesVisible));
  btn.textContent = mapPharmaciesVisible ? "Farmácias visíveis" : "Farmácias ocultas";
}

function updateMapFilterButtons() {
  document.querySelectorAll("[data-mapfilter]").forEach(btn => {
    const val = btn.getAttribute("data-mapfilter");
    btn.classList.toggle("active", !mapOnlyPopularPharmacy && mapCurrentCategory === "all" && val === mapCurrentDomain);
  });

  const activeCategoryKey = mapOnlyPopularPharmacy ? "farmacia_popular" : mapCurrentCategory;
  document.querySelectorAll("[data-map-category]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-map-category") === activeCategoryKey);
  });

  const openNowBtn = document.getElementById("mapOpenNowFilter");
  if (openNowBtn) {
    openNowBtn.classList.toggle("active", mapOnlyOpenNow);
    openNowBtn.setAttribute("aria-pressed", String(mapOnlyOpenNow));
  }

  updateMapPharmacyToggleButton();
}

function initMobileLeaflet() {
  if (leafletMapInstance) return;
  const mapEl = document.getElementById("mobile-map");
  if (!mapEl) return;

  if (typeof L === "undefined") {
    mapEl.innerHTML = `<p class="map-locations-status">Biblioteca de mapa indisponível sem conexão externa. Consulte a lista lateral de serviços.</p>`;
    return;
  }

  leafletMapInstance = L.map("mobile-map", {
    zoomControl: true,
    scrollWheelZoom: true
  }).setView(DEFAULT_MAP_CENTER, 12);

  leafletMapInstance.streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
  });

  leafletMapInstance.satelliteLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Tiles &copy; Esri",
      maxZoom: 19
    }
  );

  leafletMapInstance.satelliteRoadsLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      opacity: 0.85
    }
  );

  leafletMapInstance.satelliteLabelsLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19
    }
  );

  if (mapStyle === "satellite") {
    leafletMapInstance.satelliteLayer.addTo(leafletMapInstance);
    leafletMapInstance.satelliteRoadsLayer.addTo(leafletMapInstance);
    leafletMapInstance.satelliteLabelsLayer.addTo(leafletMapInstance);
    mapEl.classList.add("satellite-mode");
  } else {
    leafletMapInstance.streetLayer.addTo(leafletMapInstance);
    mapEl.classList.remove("satellite-mode");
  }

  if (typeof L.markerClusterGroup === "function") {
    leafletMarkersGroup = L.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 42,
      spiderfyOnMaxZoom: true,
      iconCreateFunction: cluster => L.divIcon({
        className: "cuidacao-cluster-icon",
        html: `<div class="cuidacao-cluster-badge">${cluster.getChildCount()}</div>`,
        iconSize: [40, 40]
      })
    });
  } else {
    leafletMarkersGroup = L.layerGroup();
  }

  leafletMarkersGroup.addTo(leafletMapInstance);

  window.addEventListener("resize", () => {
    if (leafletMapInstance) leafletMapInstance.invalidateSize();
  });

  renderMapPoints();
}

async function loadMapLocations() {
  if (mapLocationsLoaded) return mapLocations;
  if (mapLocationsLoadPromise) return mapLocationsLoadPromise;

  mapLocationsLoadPromise = (async () => {
    try {
      const result = await apiRequest("/api/v1/locations");
      const rawList = Array.isArray(result.data) ? result.data : [];
      mapLocations = rawList.map(item => ({
        id: item.id,
        name: item.name,
        address: item.address || "",
        contact: item.contact || "",
        color: item.color || "#159947",
        domain: item.domain || "health",
        categoryId: item.category_id || "",
        categoryName: item.category_name || item.badge || "Serviço",
        iconType: item.icon_type || "clinic",
        coords: [Number(item.lat), Number(item.lng)],
        isPharmacy: item.category_id === "cat-3",
        hasPopularPharmacy: Boolean(item.has_popular_pharmacy),
        openingHours: item.opening_hours || {},
        services: Array.isArray(item.services) ? item.services : [],
        score: Number(item.overall_score) || 0,
        totalReviews: Number(item.total_reviews) || 0,
        avgWaitTime: Number(item.avg_wait_time) || 0,
        avgAccessibility: Number(item.avg_accessibility) || 0,
        avgHumanizedCare: Number(item.avg_humanized_care) || 0
      }));
      mapLocationsLoaded = true;
      renderMapPoints();
      renderFarmaciaPopularResults();
      return mapLocations;
    } catch (error) {
      setMapLocationsMessage(error.message || "Não foi possível carregar os locais do mapa.");
      return [];
    } finally {
      mapLocationsLoadPromise = null;
    }
  })();

  return mapLocationsLoadPromise;
}

function setMapPanelState(nextState) {
  const validStates = ["expanded", "reduced", "collapsed"];
  mapPanelState = validStates.includes(nextState) ? nextState : "expanded";

  const wrapper = document.getElementById("mapPanelWrapper");
  const sidePanel = document.getElementById("mapSidePanel");
  const toggleBtn = document.getElementById("mapPanelToggle");
  const stateLabel = document.getElementById("mapPanelStateLabel");

  const labels = {
    expanded: "Painel de locais: Expandido",
    reduced: "Painel de locais: Reduzido",
    collapsed: "Painel de locais: Oculto"
  };

  if (wrapper) {
    wrapper.classList.remove("expanded", "reduced", "collapsed");
    wrapper.classList.add(mapPanelState);
  }
  if (sidePanel) {
    sidePanel.classList.remove("expanded", "reduced", "collapsed");
    sidePanel.classList.add(mapPanelState);
  }
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-expanded", String(mapPanelState !== "collapsed"));
  }
  if (stateLabel) {
    stateLabel.textContent = labels[mapPanelState];
  }

  document.querySelectorAll("[data-panel-state]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-panel-state") === mapPanelState);
  });

  setStorage("cuidacao_map_panel_state", mapPanelState);

  if (leafletMapInstance) {
    leafletMapInstance.invalidateSize();
    setTimeout(() => {
      if (leafletMapInstance) leafletMapInstance.invalidateSize();
    }, 310);
  }
}

function initMapPanel() {
  const toggleBtn = document.getElementById("mapPanelToggle");
  const savedState = getStorage("cuidacao_map_panel_state", "expanded");
  setMapPanelState(savedState);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const order = ["expanded", "reduced", "collapsed"];
      const nextIdx = (order.indexOf(mapPanelState) + 1) % order.length;
      setMapPanelState(order[nextIdx]);
    });
  }
}

function renderMapPoints() {
  const container = document.getElementById("mapLocationsContainer");
  if (!container) return;
  container.innerHTML = "";

  if (leafletMarkersGroup) leafletMarkersGroup.clearLayers();
  if (!mapLocationsLoaded) {
    setMapLocationsMessage("Carregando locais do mapa...");
    return;
  }

  const filtered = mapLocations.map(location => ({
    ...location,
    distanceMeters: getMapDistanceMeters(location.coords)
  })).filter(location => {
    if (mapCurrentDomain !== "all" && location.domain !== mapCurrentDomain) return false;
    if (mapCurrentCategory !== "all" && location.categoryId !== mapCurrentCategory) return false;
    if (mapOnlyPopularPharmacy && !location.hasPopularPharmacy) return false;
    if (!mapPharmaciesVisible && location.isPharmacy && mapCurrentCategory !== "cat-3") return false;
    if (mapOnlyOpenNow && !getMapLocationStatus(location.openingHours).open) return false;
    if (location.distanceMeters > mapCurrentRadius) return false;
    if (mapSearchQuery) {
      const searchable = [
        location.name,
        location.categoryName,
        location.address,
        ...location.services
      ].join(" ").toLocaleLowerCase("pt-BR");
      if (!searchable.includes(mapSearchQuery)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => a.distanceMeters - b.distanceMeters);
  const count = document.getElementById("mapLocationCount");
  if (count) {
    count.textContent = `(${filtered.length} de ${mapLocations.length})`;
  }

  if (!filtered.length) {
    setMapLocationsMessage("Nenhum local encontrado com esses filtros.");
    return;
  }

  filtered.forEach(location => {
    if (leafletMarkersGroup && typeof L !== "undefined") {
      const marker = L.marker(location.coords, {
        icon: createMapLocationIcon(location),
        title: location.name,
        alt: location.categoryName,
        keyboard: true,
        riseOnHover: true
      });
      marker.mapLocationId = location.id;
      marker.bindPopup(createMapLocationPopup(location), { maxWidth: 290 });
      leafletMarkersGroup.addLayer(marker);
    }

    const card = document.createElement("div");
    card.className = "app-card";
    card.style.cursor = "pointer";
    card.dataset.mapLocationId = location.id;
    const status = getMapLocationStatus(location.openingHours);
    const serviceSummary = location.services.slice(0, 3).map(escapeMapHtml).join(" · ");
    const score = location.totalReviews > 0
      ? `<span class="map-card-rating"><span style="color:var(--brand-primary); display:inline-flex;">${ICONS.starFilled}</span> ${location.score.toFixed(1)} (${location.totalReviews})</span>`
      : "";
    card.innerHTML = `
      <div class="map-card-heading">
        <span class="badge-pill">${escapeMapHtml(location.categoryName)}</span>
        <span class="map-card-status ${status.open ? "is-open" : "is-closed"}">${escapeMapHtml(status.open ? "Aberto" : "Fechado")}</span>
      </div>
      <h3 class="map-card-title">${escapeMapHtml(location.name)}</h3>
      <div class="ong-meta-list">
        <div class="ong-meta-row">
          ${ICONS.pin}
          <span>${escapeMapHtml(location.address)}</span>
        </div>
        <div class="ong-meta-row">
          ${ICONS.clock}
          <span>${escapeMapHtml(status.text)}</span>
        </div>
      </div>
      <p class="map-card-services">${serviceSummary}</p>
      <div class="map-card-footer">${score}<span class="map-card-distance">${formatMapDistance(location.distanceMeters)}</span><span>Ver no mapa →</span></div>
    `;
    card.onclick = () => {
      if (leafletMapInstance) {
        leafletMapInstance.setView(location.coords, 16, { animate: true });
        const marker = leafletMarkersGroup.getLayers().find(layer => layer.mapLocationId === location.id);
        if (marker) {
          if (typeof leafletMarkersGroup.zoomToShowLayer === "function") {
            leafletMarkersGroup.zoomToShowLayer(marker, () => marker.openPopup());
          } else {
            marker.openPopup();
          }
        }
      }
      showToast(`Mapa centralizado em: ${location.name}`);
    };
    container.appendChild(card);
  });
}

function filterMapPoints(type) {
  if (type === "popular") {
    mapCurrentDomain = "health";
    mapCurrentCategory = "cat-3";
    mapOnlyPopularPharmacy = true;
    mapPharmaciesVisible = true;
  } else {
    mapCurrentDomain = ["health", "animal", "environment"].includes(type) ? type : "all";
    mapCurrentCategory = "all";
    mapOnlyPopularPharmacy = false;
  }
  updateMapFilterButtons();
  renderMapPoints();
}

function setMapRadius(value) {
  const radius = Number(value);
  if (!Number.isFinite(radius) || radius <= 0) return;
  mapCurrentRadius = radius;
  renderMapPoints();
}

function setMapCategoryFilter(categoryId) {
  const selectedCategory = mapOnlyPopularPharmacy ? "farmacia_popular" : mapCurrentCategory;
  if (selectedCategory === categoryId && categoryId !== "all") {
    mapCurrentCategory = "all";
    mapCurrentDomain = "all";
    mapOnlyPopularPharmacy = false;
  } else if (categoryId === "all") {
    mapCurrentCategory = "all";
    mapCurrentDomain = "all";
    mapOnlyPopularPharmacy = false;
  } else if (categoryId === "farmacia_popular") {
    mapCurrentDomain = "health";
    mapCurrentCategory = "cat-3";
    mapOnlyPopularPharmacy = true;
    mapPharmaciesVisible = true;
  } else {
    mapCurrentCategory = categoryId;
    mapOnlyPopularPharmacy = false;
    if (["cat-1", "cat-2", "cat-3"].includes(categoryId)) {
      mapCurrentDomain = "health";
      if (categoryId === "cat-3") mapPharmaciesVisible = true;
    } else if (categoryId === "cat-6") {
      mapCurrentDomain = "animal";
    } else {
      mapCurrentDomain = "environment";
    }
  }
  updateMapFilterButtons();
  renderMapPoints();
}

function toggleMapOpenNowFilter() {
  mapOnlyOpenNow = !mapOnlyOpenNow;
  updateMapFilterButtons();
  renderMapPoints();
}

function searchMapLocations(value) {
  clearTimeout(mapSearchTimer);
  mapSearchTimer = setTimeout(() => {
    mapSearchQuery = String(value || "").trim().toLocaleLowerCase("pt-BR");
    renderMapPoints();
  }, 180);
}

function toggleMapStyle() {
  if (!leafletMapInstance) return;
  const button = document.getElementById("mapStyleToggle");
  if (mapStyle === "streets") {
    leafletMapInstance.removeLayer(leafletMapInstance.streetLayer);
    leafletMapInstance.satelliteLayer.addTo(leafletMapInstance);
    leafletMapInstance.satelliteRoadsLayer.addTo(leafletMapInstance);
    leafletMapInstance.satelliteLabelsLayer.addTo(leafletMapInstance);
    mapStyle = "satellite";
    leafletMapInstance.getContainer().classList.add("satellite-mode");
    if (button) button.textContent = "Ver mapa de ruas";
  } else {
    leafletMapInstance.removeLayer(leafletMapInstance.satelliteLayer);
    leafletMapInstance.removeLayer(leafletMapInstance.satelliteRoadsLayer);
    leafletMapInstance.removeLayer(leafletMapInstance.satelliteLabelsLayer);
    leafletMapInstance.streetLayer.addTo(leafletMapInstance);
    mapStyle = "streets";
    leafletMapInstance.getContainer().classList.remove("satellite-mode");
    if (button) button.textContent = "Ver satélite";
  }
}

function togglePharmacyLayer() {
  mapPharmaciesVisible = !mapPharmaciesVisible;
  updateMapPharmacyToggleButton();
  renderMapPoints();
}

function centerMapOnMyLocation() {
  if (!leafletMapInstance) return;
  if (!navigator.geolocation) {
    showToast("Este navegador não oferece localização.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    position => {
      mapReferenceCoords = [position.coords.latitude, position.coords.longitude];
      leafletMapInstance.setView(mapReferenceCoords, 15, { animate: true });
      if (mapUserMarker) {
        mapUserMarker.setLatLng(mapReferenceCoords);
      } else {
        mapUserMarker = L.marker(mapReferenceCoords, {
          icon: L.divIcon({
            className: "",
            html: '<div class="map-user-pulse-pin"></div>',
            iconSize: [23, 23],
            iconAnchor: [11, 11]
          }),
          title: "Sua localização",
          keyboard: false,
          zIndexOffset: 1000
        }).addTo(leafletMapInstance);
      }
      renderMapPoints();
      showToast("Busca e mapa centralizados na sua localização.");
    },
    () => showToast("Não foi possível obter sua localização. Verifique a permissão do navegador."),
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

/* ==========================================================================
11. NAVEGAÇÃO ENTRE TELAS DO APLICATIVO
   ========================================================================== */
function openAppScreen(screenId) {
  if (!currentUser && screenId !== "mapa") {
    showLoginOverlay();
    showToast("Realize o login para acessar os recursos da plataforma.");
    return;
  }

  if (!currentUser && screenId === "mapa") {
    const overlay = document.getElementById("loginScreenOverlay");
    if (overlay) overlay.classList.add("hidden");
    const guestBtn = document.getElementById("guestLoginHeaderBtn");
    if (guestBtn) guestBtn.hidden = false;
  }

  document.querySelectorAll(".app-screen").forEach(s => s.classList.remove("active"));
  const target = document.getElementById("screen-" + screenId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-tab").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-tab") === screenId);
  });

  const scrollBox = document.getElementById("mainScrollArea");
  if (scrollBox) scrollBox.scrollTo({ top: 0, behavior: "smooth" });

  if (screenId === "mapa") {
    setTimeout(() => {
      initMobileLeaflet();
      loadMapLocations();
      if (leafletMapInstance) leafletMapInstance.invalidateSize();
    }, 100);
  }
}

function scrollToHomeNews() {
  openAppScreen("inicio");
  setTimeout(() => {
    const header = document.getElementById("homeNewsHeader");
    if (header) header.scrollIntoView({ behavior: "smooth" });
  }, 60);
}

function filterHomeContent(query) {
  const q = query.toLowerCase().trim();
  const clearBtn = document.getElementById("clearSearchBtn");
  if (clearBtn) clearBtn.style.display = q.length > 0 ? "inline-flex" : "none";

  document.querySelectorAll("#homeServicesGrid .service-card").forEach(card => {
    const text = `${card.innerText} ${card.getAttribute("data-keywords") || ""}`.toLowerCase();
    card.style.display = (!q || text.includes(q)) ? "" : "none";
  });

  renderNewsCards(q);
}

function clearHomeSearch() {
  const input = document.getElementById("homeSearchInput");
  if (input) input.value = "";
  filterHomeContent("");
}

/* ==========================================================================
12. MODO CLARO, MODO ESCURO E MODO AUTOMÁTICO
   ========================================================================== */
const osDarkModeMatcher = window.matchMedia("(prefers-color-scheme: dark)");

function applyAppTheme(mode) {
  const effective = mode === "auto" ? (osDarkModeMatcher.matches ? "dark" : "light") : mode;
  document.documentElement.setAttribute("data-theme", effective);

  ["light", "dark", "auto"].forEach(m => {
    const btn = document.getElementById("themeBtn-" + m);
    if (btn) btn.classList.toggle("active", mode === m);
  });
}

function setAppTheme(mode) {
  setStorage("cuidacao_theme", mode);
  applyAppTheme(mode);
  const label = mode === "light"
    ? "Modo Claro ativado."
    : mode === "dark"
      ? "Modo Escuro ativado."
      : "Tema Automático ativado.";
  showToast(label);
}

osDarkModeMatcher.addEventListener("change", () => {
  const saved = getStorage("cuidacao_theme", "light");
  if (saved === "auto") applyAppTheme("auto");
});

/* ==========================================================================
13. ACESSIBILIDADE: ESCALA TIPOGRÁFICA
   ========================================================================== */
const fontLevels = ["small", "default", "large"];
const fontNames = ["Compacto", "Padrão", "Ampliado"];

function applyFontScaleByIndex(indexValue) {
  const idx = Math.max(0, Math.min(2, parseInt(indexValue, 10) || 0));
  document.documentElement.setAttribute("data-font", fontLevels[idx]);

  const slider = document.getElementById("fontSlider");
  if (slider) slider.value = String(idx);

  [0, 1, 2].forEach(i => {
    const lbl = document.getElementById("fontLbl-" + i);
    if (lbl) lbl.classList.toggle("active-label", i === idx);
  });

  setStorage("cuidacao_font_idx", String(idx));
}

function stepFontSize(delta) {
  const cur = parseInt(getStorage("cuidacao_font_idx", "1"), 10);
  const next = Math.max(0, Math.min(2, (Number.isNaN(cur) ? 1 : cur) + delta));
  applyFontScaleByIndex(next);
  showToast("Escala tipográfica: " + fontNames[next]);
}

/* ==========================================================================
14. MODAL DE NOTIFICAÇÕES E TOAST FEEDBACK
   ========================================================================== */
function openNotificationsSheet() {
  if (!currentUser) {
    showLoginOverlay();
    showToast("Entre na sua conta para consultar suas notificações.");
    return;
  }
  renderNotificationsList();
  document.getElementById("notificationsSheet").classList.add("open");
}

function closeNotificationsSheet() {
  document.getElementById("notificationsSheet").classList.remove("open");
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("appToast");
  const msgSpan = document.getElementById("appToastMsg");
  if (!toast || !msgSpan) return;
  msgSpan.textContent = message;
  toast.style.display = "flex";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.display = "none";
  }, 3200);
}

/* ==========================================================================
15. INICIALIZAÇÃO DO APLICATIVO
   ========================================================================== */
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = getStorage("cuidacao_theme", "light");
  applyAppTheme(savedTheme);

  const savedFont = getStorage("cuidacao_font_idx", "1");
  applyFontScaleByIndex(savedFont);

  initMapPanel();
  syncUserInterfaceWithSession();
  updateNotificationBadge();
  renderNotificationsList();
  renderMedicamentosList();
  renderNewsCards();
  selectDenunciaType("ambiental");
  showDenunciaStep(1);
  showComunidadeStep(1);
  renderDenunciasHistory();
  renderCommunityFeed();
  setupCharacterCounters();
  loadMapLocations();
  initializeUserSession();
});
