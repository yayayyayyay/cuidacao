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

/* Ícones Vetoriais Minimalistas (Zero Emojis) */
const ICONS = {
  bell: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  phone: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mail: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  starFilled: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke-currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  starOutline: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  comment: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  thumbUp: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>`,
  reply: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>`,
  trash: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`
};

const palavrasProibidas = [
    "merda", "porra", "caralho", "boceta", "buceta", "carai", 
    "foda", "foder", "fodido", "puta", "puto", "cuzão", "cuzinho", "cu",
    "arrombado", "viado", "corno", "vadia", "piranha", "vagabundo",
    "desgraçado", "desgraça", "miserável"
];

function contemLinguagemInadequada(texto) {
    if(!texto) return false;
    // Substitui caracteres comuns usados para burlar (ex: 0->o, @->a, 1->i, 3->e)
    let t = texto.toLowerCase();
    t = t.replace(/@/g, 'a').replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/!/g, 'i');
    
    // Remove pontuação e espaços múltiplos
    t = t.replace(/[^\w\s]/gi, '').replace(/\s+/g, ' ');
    
    const palavras = t.split(' ');
    
    return palavras.some(palavra => palavrasProibidas.includes(palavra) || palavrasProibidas.some(p => palavra.includes(p) && p.length > 3));
}

function renderStarIcons(count) {
  const n = Math.max(1, Math.min(5, Number(count) || 5));
  return Array.from({ length: n }, () => ICONS.starFilled).join("");
}

/* ==========================================================================
2. AUTENTICAÇÃO E SESSÃO OBRIGATÓRIA DO USUÁRIO
   ========================================================================== */
let currentUser = null;
let csrfToken = "";
let guestAccess = false;

function continueAsGuest() {
  guestAccess = true;
  switchAuthTab("login");
  syncUserInterfaceWithSession();
  openAppScreen("inicio");
  showToast("Acesso de visitante. Algumas ações exigem uma conta.");
}

function requireAuthenticatedUser(message) {
  if (currentUser) return true;
  const overlay = document.getElementById("loginScreenOverlay");
  if (overlay) overlay.classList.remove("hidden");
  switchAuthTab("login");
  showToast(message || "Entre ou crie uma conta para continuar.");
  return false;
}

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
  input.type = input.type === "password" ? "text" : "password";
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
  await Promise.all([loadDenunciasHistory(), loadNotifications()]);
  if (toastMsg) showToast(toastMsg);
}

async function handleLogout() {
  if (!currentUser && guestAccess) {
    guestAccess = false;
    syncUserInterfaceWithSession();
    showToast("Você saiu do acesso de visitante.");
    return;
  }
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
  const overlay = document.getElementById("loginScreenOverlay");
  if (overlay) overlay.classList.remove("hidden");
  switchAuthTab("login");
  syncUserInterfaceWithSession();
  showToast("Sessão encerrada com segurança.");
}

function syncUserInterfaceWithSession() {
  const overlay = document.getElementById("loginScreenOverlay");
  if (!currentUser) {
    if (overlay) overlay.classList.toggle("hidden", guestAccess);
    const adminLink = document.getElementById("settingsAdminLink");
    if (adminLink) adminLink.hidden = true;
    const nameEl = document.getElementById("settingsUserName");
    const metaEl = document.getElementById("settingsUserMeta");
    const logoutButton = document.querySelector(".logout-btn");
    if (guestAccess) {
      if (nameEl) nameEl.textContent = "Visitante";
      if (metaEl) metaEl.textContent = "Acesso sem conta";
      if (logoutButton) logoutButton.textContent = "Sair do acesso de visitante";
    } else if (logoutButton) {
      logoutButton.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
          <polyline points="16 17 21 12 16 7"/>
          <line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
        <span>Encerrar sessão</span>
      `;
    }
    if (logoutButton) logoutButton.hidden = !guestAccess;
    return;
  }

  guestAccess = false;
  if (overlay) overlay.classList.add("hidden");

  const firstName = currentUser.nome.split(" ")[0];
  const welcomeEl = document.getElementById("welcomeHeaderTitle");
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
  const adminLink = document.getElementById("settingsAdminLink");
  const logoutButton = document.querySelector(".logout-btn");

  if (avatarEl) avatarEl.textContent = initials || "MC";
  if (nameEl) nameEl.textContent = currentUser.nome;
  if (metaEl) metaEl.textContent = [currentUser.bairro, currentUser.email].filter(Boolean).join(" • ");
  if (adminLink) adminLink.hidden = currentUser.role !== "admin";
  if (logoutButton) logoutButton.hidden = false;

  const postAutorInput = document.getElementById("postAutor");
  if (postAutorInput) {
    postAutorInput.value = currentUser.nome;
  }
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
    syncUserInterfaceWithSession();
  }
}

function toggleQuickThemeFromLogin() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  setAppTheme(next);
}

/* ==========================================================================
3. SISTEMA DE NOTIFICAÇÕES DE CHEGADA DE MEDICAMENTOS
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
  badge.style.display = unreadCount > 0 ? "block" : "none";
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
          Nenhuma notificação ${currentNotifFilter === "naolidas" ? "não lida" : ""} registrada.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(notif => {
    const isRead = Boolean(notif.read_at);
    const date = new Date(notif.created_at).toLocaleString("pt-BR");
    return `
      <div class="app-card notif-card ${isRead ? 'read' : 'unread'}">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
          <span class="badge-pill" style="margin:0;">${notif.kind === "report_status" ? "Atualização de denúncia" : "Denúncia recebida"}</span>
          <span style="font-size:calc(0.68rem * var(--font-scale)); font-weight:600; color:${isRead ? 'var(--text-muted)' : 'var(--brand-primary)'};">
            ${isRead ? 'Lida' : 'Nova'} • ${escapeHtml(date)}
          </span>
        </div>
        <p style="font-size:calc(0.75rem * var(--font-scale)); color:var(--text-secondary); margin-top:4px; line-height:1.4;">
          ${escapeHtml(notif.message)}
        </p>

        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:10px;">
          ${notif.report_id ? `
            <button type="button" class="pill-btn" onclick="closeNotificationsSheet(); openAppScreen('denuncias');">
              Ver protocolos
            </button>
          ` : ""}
          ${!isRead ? `
            <button
              type="button"
              class="pill-btn active"
              style="padding:4px 10px; font-size:calc(0.7rem * var(--font-scale));"
              onclick="markNotificationAsRead(${notif.id})"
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
    notificationsList = result.data;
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
    } catch (error) {
      showToast(error.message);
      return;
    }
    showToast("Notificação marcada como lida.");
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

function toggleMedArrivalAlert(medId) {
  showToast("Alertas de estoque ainda não estão disponíveis; confirme a disponibilidade com a unidade.");
}

function requestCustomMedNotification(medName) {
  showToast("Não há integração de estoque ou alertas de medicamentos no momento.");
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
        <span style="font-size:calc(0.74rem * var(--font-scale)); color:var(--text-muted); display:block; margin-bottom:12px;">
          Este catálogo não consulta disponibilidade. Confirme a informação com a unidade de saúde.
        </span>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(med => {
    return `
      <article class="med-card">
        <div class="med-header">
          <div>
            <h3 class="med-name">${med.nome}</h3>
            <span class="med-dose">${med.dosagem}</span>
          </div>
          <span class="badge-pill">Referência informativa</span>
        </div>

        <div class="med-meta-box">
          <div class="med-row">
            <strong>Receituário:</strong>
            <span>${med.receita}</span>
          </div>
          <div class="med-row">
            <strong>Documentos:</strong>
            <span>${med.docs}</span>
          </div>
          <div class="med-row">
            <strong>Referência de unidade:</strong>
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
    `;
  }).join("");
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
    renderFarmaciaPopularResults();
  } else {
    if (catView) catView.style.display = "block";
    if (popView) popView.style.display = "none";
    if (btnCat) btnCat.classList.add("active");
    if (btnPop) btnPop.classList.remove("active");
  }
}

/* ==========================================================================
5. BUSCA POR FARMÁCIA POPULAR (API VIACEP + REDE CREDENCIADA)
   ========================================================================== */
let currentFpQuery = "";

function renderFarmaciaPopularResults() {
  const container = document.getElementById("farmaciaPopularResultsContainer");
  const countLabel = document.getElementById("fpCountLabel");
  if (!container) return;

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

  leafletMapInstance.setView(location.coords, 15, { animate: true });
  const marker = leafletMarkersGroup.getLayers().find(layer => layer.mapLocationId === location.id);
  if (marker && typeof leafletMarkersGroup.zoomToShowLayer === "function") {
    leafletMarkersGroup.zoomToShowLayer(marker, () => marker.openPopup());
  } else if (marker) {
    marker.openPopup();
  }
  showToast(`Ponto do mapa: ${location.name}. Confirme a participação no programa com a unidade.`);
}

/* ==========================================================================
6. UPLOAD E PRÉVIA DE IMAGENS DA GALERIA
   ========================================================================== */
function handleImageFileSelect(inputEl, wrapId, imgId) {
  const file = inputEl.files && inputEl.files[0];
  const wrap = document.getElementById(wrapId);
  const img = document.getElementById(imgId);

  if (!file || !wrap || !img) return;

  const reader = new FileReader();
  reader.onload = function(evt) {
    img.src = evt.target.result;
    img.setAttribute("data-attached", evt.target.result);
    wrap.style.display = "block";
    showToast("Imagem carregada com sucesso.");
  };
  reader.readAsDataURL(file);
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
  }
  if (wrap) wrap.style.display = "none";
}

/* ==========================================================================
7. NOTÍCIAS, COMUNIDADE, SISTEMA DE APOIO E FEEDBACKS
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

function saveCommunityState() {
  setJsonStorage("cuidacao_community_posts", communityData);
}

function renderNewsCards(searchQuery = "") {
  const container = document.getElementById("homeNewsList");
  if (!container) return;

  const filtered = newsData.filter(item => {
    if (!searchQuery) return true;
    return (item.title + " " + item.tag + " " + item.desc).toLowerCase().includes(searchQuery.toLowerCase());
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="app-card" style="text-align:center; color:var(--text-secondary); font-size:calc(0.76rem * var(--font-scale));">Nenhuma notícia correspondente encontrada.</div>`;
    return;
  }

  container.innerHTML = filtered.map(n => `
    <article class="focus-card" onclick="openNewsDetail(${n.id})">
      <img class="focus-img" src="${n.img}" alt="${n.title}" onerror="this.src='https://placehold.co/240x200/159947/ffffff?text=cuidACAO'" />
      <div class="focus-body">
        <span class="focus-tag">${n.tag}</span>
        <h3 class="focus-title">${n.title}</h3>
        <span class="focus-date">${n.date}</span>
      </div>
    </article>
  `).join("");
}

function openNewsDetail(id) {
  const n = newsData.find(item => item.id === id);
  if (!n) return;
  document.getElementById("detailNewsCat").textContent = n.tag;
  document.getElementById("detailNewsImg").src = n.img;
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

  // Ordenação automática decrescente por quantidade de apoios
  communityData.sort((a, b) => b.curtidas - a.curtidas);

  const defaultAuthorName = currentUser ? currentUser.nome : "";
  const userEmail = currentUser ? currentUser.email : "";

  const buildPostCard = (post, isPreview = false) => {
    // Garante que apoiadores seja um array
    if (!post.apoiadores) post.apoiadores = [];
    
    const isSupported = post.apoiadores.includes(userEmail);
    const feedbacks = Array.isArray(post.feedbacks) ? post.feedbacks : [];
    const isPanelOpen = !!openFeedbackPanels[post.id];
    const isAuthor = userEmail === post.autorEmail;

    const avgRating = feedbacks.length > 0
      ? (feedbacks.reduce((acc, f) => acc + (Number(f.nota) || 5), 0) / feedbacks.length).toFixed(1)
      : null;

    return `
      <div class="app-card" id="post-${post.id}">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
          <span class="badge-pill">${post.tema}</span>
          <div style="display:flex; gap: 8px; align-items: center;">
              ${avgRating ? `
                <span class="rating-badge">
                  <span style="color:var(--brand-primary); display:inline-flex;">${ICONS.starFilled}</span>
                  <span>${avgRating} (${feedbacks.length})</span>
                </span>
              ` : ""}
              ${isAuthor && !isPreview ? `
                <button type="button" class="btn-outline" style="padding: 2px 6px; width: auto; color: #dc2626; border-color: #fca5a5;" onclick="deletePost(${post.id})" title="Excluir publicação">
                    ${ICONS.trash}
                </button>
              ` : ""}
          </div>
        </div>

        <h3 style="font-size:calc(0.86rem * var(--font-scale)); font-weight:700; margin-bottom:4px;">${post.autor}</h3>
        <p style="font-size:calc(0.77rem * var(--font-scale)); color:var(--text-secondary); line-height:1.42;">${post.texto}</p>

        ${post.imagem ? `
          <img src="${post.imagem}" alt="Imagem anexada à publicação de ${post.autor}" class="attached-media-img" />
        ` : ""}

        <div class="post-actions-row">
          <button
            type="button"
            onclick="${isPreview ? "openAppScreen('comunidade')" : `toggleFeedbackSection(${post.id})`}"
            class="pill-btn ${isPanelOpen && !isPreview ? 'active' : ''}"
            style="padding:5px 11px;"
          >
            ${ICONS.comment}
            <span>Feedbacks (${feedbacks.length})</span>
          </button>

          <button
            type="button"
            onclick="toggleLikePost(${post.id})"
            class="pill-btn ${isSupported ? 'active' : ''}"
            style="padding:5px 11px;"
            title="${isSupported ? 'Remover apoio' : 'Apoiar publicação'}"
          >
            ${isSupported ? ICONS.starFilled : ICONS.starOutline}
            <span>${isSupported ? 'Apoiado' : 'Apoiar'} (${post.curtidas})</span>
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
                  <span class="feedback-author">${fb.autor}</span>
                  <div style="display:flex; gap: 8px; align-items:center;">
                      <span class="feedback-stars" aria-label="Nota ${fb.nota} de 5">${renderStarIcons(fb.nota)}</span>
                      ${fb.autorEmail === userEmail ? `
                        <button type="button" style="background: none; border: none; color: #dc2626; cursor: pointer;" onclick="deleteFeedback(${post.id}, ${fb.id})" title="Excluir comentário">
                            ${ICONS.trash}
                        </button>
                      ` : ''}
                  </div>
                </div>
                <p class="feedback-text">${fb.texto}</p>
                <div class="feedback-meta-actions">
                  <span style="font-size:calc(0.66rem * var(--font-scale)); color:var(--text-muted);">${fb.data || 'Hoje'}</span>
                  <button type="button" class="feedback-mini-btn" onclick="likeFeedbackComment(${post.id}, ${fb.id})">
                    ${ICONS.thumbUp}
                    <span>Útil (${fb.likes || 0})</span>
                  </button>
                  <button type="button" class="feedback-mini-btn" onclick="replyToFeedback(${post.id}, '${fb.autor.replace(/'/g, "\\'")}')">
                    ${ICONS.reply}
                    <span>Responder</span>
                  </button>
                </div>
              </div>
            `).join("")}

            <form class="feedback-form" onsubmit="handleFeedbackSubmit(event, ${post.id})">
              <div style="display:flex; gap:6px;">
                <input
                  type="text"
                  id="fbAutor-${post.id}"
                  class="form-input"
                  style="padding:7px 10px; font-size:calc(0.75rem * var(--font-scale));"
                  placeholder="Seu nome"
                  value="${defaultAuthorName.replace(/"/g, '&quot;')}"
                  required
                  disabled
                />
                <select
                  id="fbNota-${post.id}"
                  class="form-input"
                  style="width:125px; padding:7px 8px; font-size:calc(0.74rem * var(--font-scale));"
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
                  id="fbTexto-${post.id}"
                  class="form-input"
                  style="padding:7px 10px; font-size:calc(0.75rem * var(--font-scale));"
                  placeholder="Escreva seu comentário ou avaliação..."
                  required
                  maxlength="200"
                />
                <button type="submit" class="btn-main" style="width:auto; padding:0 12px; font-size:calc(0.75rem * var(--font-scale));">
                  Enviar
                </button>
              </div>
            </form>
          </div>
        ` : ""}
      </div>
    `;
  };

  if (homePreview && communityData.length > 0) {
    homePreview.innerHTML = buildPostCard(communityData[0], true);
  }
  if (fullList) {
    fullList.innerHTML = communityData.map(p => buildPostCard(p, false)).join("");
  }
}

function toggleLikePost(id) {
  if (!requireAuthenticatedUser("Entre ou crie uma conta para apoiar publicações.")) return;
  const p = communityData.find(item => item.id === id);
  if (!p) return;

  if (!p.apoiadores) p.apoiadores = [];

  const userEmail = currentUser.email;
  const index = p.apoiadores.indexOf(userEmail);

  if (index > -1) {
    // Remover apoio
    p.apoiadores.splice(index, 1);
    p.curtidas -= 1;
    showToast("Apoio removido.");
  } else {
    // Adicionar apoio
    p.apoiadores.push(userEmail);
    p.curtidas += 1;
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
    if (!requireAuthenticatedUser("Entre ou crie uma conta para gerenciar publicações.")) return;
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
    if (!requireAuthenticatedUser("Entre ou crie uma conta para gerenciar comentários.")) return;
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
  if (!requireAuthenticatedUser("Entre ou crie uma conta para comentar.")) return;

  const post = communityData.find(item => item.id === postId);
  if (!post) return;

  const notaInput = document.getElementById(`fbNota-${postId}`);
  const textoInput = document.getElementById(`fbTexto-${postId}`);

  const nota = notaInput ? parseInt(notaInput.value, 10) : 5;
  const texto = textoInput ? textoInput.value.trim() : "";

  if (!texto) return;

  if (contemLinguagemInadequada(texto)) {
      showToast("Ops! Linguagem inadequada detectada. Por favor, mantenha o respeito.");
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

function handlePostSubmit(e) {
  e.preventDefault();
  if (!requireAuthenticatedUser("Entre ou crie uma conta para publicar no mural.")) return;

  const tema = document.getElementById("postTema").value;
  const texto = document.getElementById("postTexto").value.trim();
  const imgPreview = document.getElementById("postImgPreview");
  const imagem = imgPreview ? (imgPreview.getAttribute("data-attached") || "") : "";

  if(!texto) return;

  if (contemLinguagemInadequada(texto)) {
      showToast("Ops! Linguagem inadequada detectada. Por favor, mantenha o respeito.");
      return;
  }

  const newPostId = Date.now();
  communityData.unshift({
    id: newPostId,
    autor: currentUser.nome,
    autorEmail: currentUser.email,
    tema,
    texto,
    imagem,
    curtidas: 0,
    apoiadores: [],
    feedbacks: []
  });

  saveCommunityState();
  renderCommunityFeed();
  e.target.reset();
  if (currentUser) {
    document.getElementById("postAutor").value = currentUser.nome;
  }
  clearSelectedImage("postImagemInput", "postImgPreviewWrap", "postImgPreview");
  updateMuralCounter(); // Reset do contador
  showToast("Comunicado publicado no mural comunitário.");
}

/* ==========================================================================
8. DENÚNCIAS AMBIENTAIS E DE PROTEÇÃO ANIMAL (COM ANEXO DE IMAGEM)
   ========================================================================== */
const denunciaTypes = {
  ambiental: [
    "Descarte irregular de resíduos sólidos ou entulho",
    "Queimada urbana ou foco de incêndio em vegetação",
    "Lançamento de efluentes em rios, canais ou praias",
    "Supressão ou poda predatória de vegetação nativa"
  ],
  animal: [
    "Abandono de animal em via pública ou imóvel desocupado",
    "Maus-tratos físicos ou privação de água e alimento",
    "Animal ferido em via pública necessitando de resgate",
    "Confinamento inadequado ou insalubridade severa"
  ]
};

let denunciasHistory = [];

function goDenunciaStep(step) {
  if (step < 1 || step > 4) return;
  if (step === 2) {
    const nature = document.getElementById("denunciaSelectTipo");
    if (nature && !nature.value) return;
  }
  if (step === 3) {
    const location = document.getElementById("denunciaLocalInput");
    if (location && !location.value.trim()) {
      showToast("Informe o endereço ou ponto de referência.");
      location.focus();
      return;
    }
  }
  if (step === 4) {
    const description = document.getElementById("denunciaDescInput");
    if (description && !description.value.trim()) {
      showToast("Descreva a ocorrência antes da revisão.");
      goDenunciaStep(3);
      description.focus();
      return;
    }
    updateDenunciaReview();
  }
  document.querySelectorAll("[data-denuncia-step]").forEach(panel => {
    panel.classList.toggle("active", Number(panel.dataset.denunciaStep) === step);
  });
  document.querySelectorAll("[data-step-indicator]").forEach(indicator => {
    const indicatorStep = Number(indicator.dataset.stepIndicator);
    indicator.classList.toggle("active", indicatorStep === step);
    indicator.classList.toggle("complete", indicatorStep < step);
  });
}

function updateDenunciaReview() {
  const summary = document.getElementById("denunciaReviewSummary");
  if (!summary) return;
  const category = document.getElementById("denunciaCatInput")?.value;
  const nature = document.getElementById("denunciaSelectTipo")?.value;
  const location = document.getElementById("denunciaLocalInput")?.value.trim();
  const description = document.getElementById("denunciaDescInput")?.value.trim();
  summary.innerHTML = `
    <dl>
      <div><dt>Categoria</dt><dd>${escapeHtml(category === "animal" ? "Proteção animal" : "Ambiental")}</dd></div>
      <div><dt>Natureza</dt><dd>${escapeHtml(nature || "Não informada")}</dd></div>
      <div><dt>Local</dt><dd>${escapeHtml(location || "Não informado")}</dd></div>
      <div><dt>Descrição</dt><dd>${escapeHtml(description || "Não informada")}</dd></div>
    </dl>
  `;
}

async function copyDenunciaProtocol() {
  const protocol = document.getElementById("denunciaProtocolNumber")?.textContent;
  if (!protocol) return;
  try {
    await navigator.clipboard.writeText(protocol);
    showToast("Protocolo copiado.");
  } catch {
    showToast(`Protocolo: ${protocol}`);
  }
}

function focusDenunciaHistory() {
  document.getElementById("denunciaSuccess").style.display = "none";
  document.querySelector(".denuncia-form-card form").style.display = "block";
  goDenunciaStep(1);
  document.getElementById("denunciasHistoryList")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function selectDenunciaType(type) {
  openAppScreen("denuncias");
  const catInput = document.getElementById("denunciaCatInput");
  const select = document.getElementById("denunciaSelectTipo");
  const pillAmb = document.getElementById("pillDenAmbiental");
  const pillAni = document.getElementById("pillDenAnimal");

  if (type === "animal") {
    catInput.value = "animal";
    pillAni.classList.add("active");
    pillAmb.classList.remove("active");
    select.innerHTML = denunciaTypes.animal.map(opt => `<option value="${opt}">${opt}</option>`).join("");
  } else {
    catInput.value = "ambiental";
    pillAmb.classList.add("active");
    pillAni.classList.remove("active");
    select.innerHTML = denunciaTypes.ambiental.map(opt => `<option value="${opt}">${opt}</option>`).join("");
  }
}

function handleReportPhotoSelect(input) {
  const file = input.files && input.files[0];
  const wrap = document.getElementById("denunciaImgPreviewWrap");
  const img = document.getElementById("denunciaImgPreview");
  if (!file || !wrap || !img) return;
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    input.value = "";
    showToast("Use uma imagem JPEG, PNG ou WebP.");
    return;
  }
  if (img.dataset.previewUrl) URL.revokeObjectURL(img.dataset.previewUrl);
  img.dataset.previewUrl = URL.createObjectURL(file);
  img.src = img.dataset.previewUrl;
  wrap.style.display = "block";
}

function useGpsLocation() {
  const locInput = document.getElementById("denunciaLocalInput");
  if (locInput) {
    if (navigator.geolocation) {
        showToast("Obtendo localização...");
        navigator.geolocation.getCurrentPosition((position) => {
            const lat = position.coords.latitude.toFixed(5);
            const lng = position.coords.longitude.toFixed(5);
            locInput.value = `Lat: ${lat}, Lng: ${lng} (GPS)`;
            showToast("Localização capturada com sucesso.");
        }, (error) => {
            locInput.value = "Localização GPS não disponível";
            showToast("Erro ao obter GPS. Digite manualmente.");
        });
    } else {
        locInput.value = "Localização via navegador não suportada";
    }
  }
}

function renderDenunciasHistory(reports = denunciasHistory) {
  const container = document.getElementById("denunciasHistoryList");
  if (!container) return;
  if (!reports.length) {
    container.innerHTML = '<div class="app-card"><p>Nenhum protocolo registrado nesta conta.</p></div>';
    return;
  }
  container.innerHTML = reports.map(d => `
    <div class="app-card">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
        <span class="badge-pill" style="margin:0;">Protocolo ${escapeHtml(d.protocol)}</span>
        <span style="font-size:calc(0.68rem * var(--font-scale)); font-weight:600; color:var(--text-muted);">${d.category === "animal" ? "Proteção animal" : "Ambiental"}</span>
      </div>
      <h3 style="font-size:calc(0.84rem * var(--font-scale)); font-weight:700;">${escapeHtml(d.incident_type)}</h3>
      <div class="ong-meta-row" style="margin-top:4px; font-size:calc(0.75rem * var(--font-scale)); color:var(--text-secondary);">
        ${ICONS.pin}
        <span>${escapeHtml(d.location)}</span>
      </div>
      ${d.description ? `<p style="font-size:calc(0.74rem * var(--font-scale)); color:var(--text-secondary); margin-top:5px; line-height:1.38;">${escapeHtml(d.description)}</p>` : ""}
      ${d.photos.map(photo => `<img src="${escapeHtml(photo.url)}" alt="Foto privada anexada ao protocolo ${escapeHtml(d.protocol)}" class="attached-media-img" loading="lazy" />`).join("")}
      <div style="margin-top:8px; padding-top:6px; border-top:1px solid var(--border-color); display:flex; align-items:center; justify-content:space-between;">
        <span class="status-indicator">
          <span class="status-dot"></span>
          <span>Status: ${escapeHtml(d.status_label)}</span>
        </span>
      </div>
      <ol class="report-history">
        ${d.history.map(entry => `<li><strong>${escapeHtml(entry.new_status_label)}</strong> — ${escapeHtml(new Date(entry.changed_at).toLocaleString("pt-BR"))}</li>`).join("")}
      </ol>
    </div>
  `).join("");
}

async function loadDenunciasHistory() {
  if (!currentUser) {
    denunciasHistory = [];
    renderDenunciasHistory();
    return;
  }
  try {
    const result = await apiRequest("/api/v1/reports");
    denunciasHistory = result.data;
    renderDenunciasHistory();
  } catch (error) {
    showToast(error.message);
  }
}

async function handleDenunciaSubmit(e) {
  e.preventDefault();
  if (!requireAuthenticatedUser("Entre ou crie uma conta para registrar uma ocorrência.")) return;
  const form = e.currentTarget;
  const description = document.getElementById("denunciaDescInput").value.trim();

  if (contemLinguagemInadequada(description)) {
      showToast("Ops! Linguagem inadequada detectada. Por favor, seja objetivo e respeitoso no relato.");
      return;
  }

  const formData = new FormData();
  formData.append("category", document.getElementById("denunciaCatInput").value);
  formData.append("incident_type", document.getElementById("denunciaSelectTipo").value);
  formData.append("location", document.getElementById("denunciaLocalInput").value.trim());
  formData.append("description", description);
  const photo = document.getElementById("denunciaImagemInput").files[0];
  if (photo) formData.append("photo", photo);
  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;
  try {
    const result = await apiRequest("/api/v1/reports", { method: "POST", body: formData });
    document.getElementById("denunciaLocalInput").value = "";
    document.getElementById("denunciaDescInput").value = "";
    clearSelectedImage("denunciaImagemInput", "denunciaImgPreviewWrap", "denunciaImgPreview");
    updateDenunciaCounter();
    await Promise.all([loadDenunciasHistory(), loadNotifications()]);
    form.style.display = "none";
    const success = document.getElementById("denunciaSuccess");
    const protocolNumber = document.getElementById("denunciaProtocolNumber");
    if (protocolNumber) protocolNumber.textContent = result.data.protocol;
    if (success) success.style.display = "flex";
    success?.scrollIntoView({ behavior: "smooth", block: "center" });
    showToast(`Ocorrência registrada sob o protocolo ${result.data.protocol}.`);
  } catch (error) {
    showToast(error.message);
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}

// Contadores de Caracteres
function setupCharacterCounters() {
    const textDenuncia = document.getElementById('denunciaDescInput');
    const countDenuncia = document.getElementById('contadorCaracteresDenuncia');
    
    if (textDenuncia && countDenuncia) {
        textDenuncia.addEventListener('input', () => {
            countDenuncia.textContent = `${textDenuncia.value.length} / 300`;
        });
    }

    const textMural = document.getElementById('postTexto');
    const countMural = document.getElementById('contadorCaracteresMural');
    
    if (textMural && countMural) {
        textMural.addEventListener('input', () => {
            countMural.textContent = `${textMural.value.length} / 400`;
        });
    }
}

function updateDenunciaCounter() {
    const count = document.getElementById('contadorCaracteresDenuncia');
    if (count) count.textContent = `0 / 300`;
}

function updateMuralCounter() {
    const count = document.getElementById('contadorCaracteresMural');
    if (count) count.textContent = `0 / 400`;
}


/* ==========================================================================
9. MAPA INTERATIVO DE APOIO E SERVIÇOS
   ========================================================================== */
let mapLocations = [];

let leafletMapInstance = null;
let leafletMarkersGroup = null;
let mapUserMarker = null;
let mapLocationsLoaded = false;
let mapLocationsLoadPromise = null;
let mapStyle = "streets";
let mapPharmaciesVisible = true;
let mapCurrentDomain = "all";
let mapCurrentCategory = "all";
let mapOnlyPopularPharmacy = false;
let mapOnlyOpenNow = false;
let mapSearchQuery = "";
let mapSearchTimer = null;
let mapReferenceCoords = [-23.93680, -46.18250];
let mapCurrentRadius = 25000;

const MAP_MARKER_ICONS = {
  clinic: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10.5 4a1.5 1.5 0 0 0-1.5 1.5V9H5.5A1.5 1.5 0 0 0 4 10.5v3A1.5 1.5 0 0 0 5.5 15H9v3.5a1.5 1.5 0 0 0 1.5 1.5h3a1.5 1.5 0 0 0 1.5-1.5V15h3.5a1.5 1.5 0 0 0 1.5-1.5v-3A1.5 1.5 0 0 0 18.5 9H15V5.5A1.5 1.5 0 0 0 13.5 4z"/></svg>',
  hospital: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4z"/></svg>',
  pill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10.5 20.5 10-10a4.95 4.95 0 0 0-7-7l-10 10a4.95 4.95 0 0 0 7 7z"/><path d="m8.5 8.5 7 7"/></svg>',
  recycle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 19H4.8a1.8 1.8 0 0 1-1.56-.88 1.8 1.8 0 0 1 0-1.78L7.2 9.5"/><path d="M11 19h8.2a1.8 1.8 0 0 0 1.58-.91 1.8 1.8 0 0 0 0-1.8L17 10"/><path d="m14 12 3-3 3 3"/><path d="m14.5 4.5-2.5-2.5-2.5 2.5"/><path d="M12 2v6.5a1.5 1.5 0 0 0 1.5 1.5H17"/><path d="m6 16 2 3-2 3"/></svg>',
  tree: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2-8 12h3v6h10v-6h3L12 2zm0 3.8L15.5 9h-7z"/></svg>',
  paw: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="6.5" cy="9.5" r="2"/><circle cx="10" cy="6.5" r="2"/><circle cx="14.5" cy="6.5" r="2"/><circle cx="17.8" cy="9.5" r="2"/><path d="M12 11.5c-3.1 0-5.8 2.4-5.8 5.2 0 1.6 1.2 2.8 2.8 2.8 1.1 0 2-.5 3-.5s1.9.5 3 .5c1.6 0 2.8-1.2 2.8-2.8 0-2.8-2.7-5.2-5.8-5.2z"/></svg>'
};

function escapeMapHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function getMapLocationStatus(hours) {
  if (!hours || typeof hours !== "object") return { open: false, text: "Horário sob consulta" };
  const schedule = hours[String(new Date().getDay())];
  if (!schedule) return { open: false, text: "Fechado hoje" };
  if (schedule.open === "00:00" && schedule.close === "23:59") {
    return { open: true, text: "Aberto 24 horas" };
  }
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  if (currentTime >= schedule.open && currentTime <= schedule.close) {
    return { open: true, text: `Aberto agora · Fecha às ${schedule.close}` };
  }
  return { open: false, text: `Fechado · Abre às ${schedule.open}` };
}

function getMapDistanceMeters(coords) {
  const radians = value => value * Math.PI / 180;
  const [lat1, lng1] = mapReferenceCoords.map(radians);
  const [lat2, lng2] = coords.map(radians);
  const deltaLat = lat2 - lat1;
  const deltaLng = lng2 - lng1;
  const a = Math.sin(deltaLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLng / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatMapDistance(meters) {
  return meters >= 1000
    ? `${(meters / 1000).toFixed(1).replace(".", ",")} km`
    : `${Math.round(meters)} m`;
}

function setMapLocationsMessage(message) {
  const container = document.getElementById("mapLocationsContainer");
  if (!container) return;
  container.innerHTML = "";
  const status = document.createElement("div");
  status.className = "app-card map-locations-status";
  status.textContent = message;
  container.appendChild(status);
}

async function loadMapLocations() {
  if (mapLocationsLoadPromise) return mapLocationsLoadPromise;

  mapLocationsLoadPromise = fetch("/api/v1/locations")
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then(payload => {
      if (payload.status !== "success" || !Array.isArray(payload.data)) {
        throw new Error("Resposta inválida da API de locais.");
      }

      mapLocations = payload.data.map(loc => ({
        id: loc.id,
        name: loc.name,
        categoryId: loc.category_id,
        categoryName: loc.category_name,
        domain: loc.domain,
        color: loc.color,
        iconType: loc.icon_type,
        coords: [Number(loc.lat), Number(loc.lng)],
        services: Array.isArray(loc.services) ? loc.services : [],
        openingHours: loc.opening_hours,
        hasPopularPharmacy: loc.has_popular_pharmacy,
        score: Number(loc.overall_score) || 0,
        totalReviews: Number(loc.total_reviews) || 0,
        avgWaitTime: Number(loc.avg_wait_time) || 0,
        avgAccessibility: Number(loc.avg_accessibility) || 0,
        avgHumanizedCare: Number(loc.avg_humanized_care) || 0,
        address: loc.address,
        isPharmacy: loc.category_id === "cat-3"
      })).filter(loc =>
        loc.name &&
        ["health", "environment", "animal"].includes(loc.domain) &&
        loc.coords.every(Number.isFinite) &&
        Math.abs(loc.coords[0]) <= 90 &&
        Math.abs(loc.coords[1]) <= 180
      );

      mapLocationsLoaded = true;
      renderMapPoints();
      renderFarmaciaPopularResults();
    })
    .catch(error => {
      console.error("Não foi possível carregar os locais do mapa:", error);
      setMapLocationsMessage("Não foi possível carregar os locais. Inicie o servidor do site e tente novamente.");
      showToast("Falha ao carregar os pontos do mapa.");
      mapLocationsLoadPromise = null;
    });

  return mapLocationsLoadPromise;
}

function initMobileLeaflet() {
  if (leafletMapInstance || typeof L === "undefined") return;
  const mapContainer = document.getElementById("mobile-map");
  if (!mapContainer) return;

  leafletMapInstance = L.map("mobile-map").setView([-23.93680, -46.18250], 12);
  leafletMapInstance.streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
  }).addTo(leafletMapInstance);
  leafletMapInstance.satelliteLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics, USDA, USGS, AeroGRID, IGN",
      maxZoom: 19
    }
  );
  leafletMapInstance.satelliteRoadsLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Transportation &copy; Esri, HERE, Garmin, FAO, NOAA, USGS",
      maxZoom: 19,
      opacity: 0.9
    }
  );
  leafletMapInstance.satelliteLabelsLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Labels &copy; Esri", maxZoom: 19 }
  );

  leafletMarkersGroup = typeof L.markerClusterGroup === "function"
    ? L.markerClusterGroup({
        showCoverageOnHover: false,
        maxClusterRadius: 42,
        spiderfyOnMaxZoom: true,
        disableClusteringAtZoom: 17,
        iconCreateFunction: cluster => L.divIcon({
          html: `<div class="cuidacao-cluster-badge">${cluster.getChildCount()}</div>`,
          className: "cuidacao-cluster-icon",
          iconSize: L.point(40, 40)
        })
      })
    : L.layerGroup();
  leafletMarkersGroup.addTo(leafletMapInstance);
  loadMapLocations();
}

function createMapLocationIcon(location) {
  const color = /^#[0-9a-f]{6}$/i.test(location.color) ? location.color : "#159947";
  const icon = MAP_MARKER_ICONS[location.iconType] || MAP_MARKER_ICONS.clinic;
  const label = location.name
    .split("(")[0]
    .replace("Centro Municipal de Saúde", "CMS")
    .replace("Hospital", "Hosp.")
    .trim();
  const pharmacyBadge = location.isPharmacy && location.hasPopularPharmacy
    ? '<span class="map-pin-fp" title="Farmácia Popular">FP</span>'
    : "";
  const html = `
    <div class="map-pin-wrapper" style="--pin-color:${color}">
      <span class="map-pin-label">${escapeMapHtml(label)}</span>
      <div class="map-pin-head">${icon}${pharmacyBadge}</div>
      <span class="map-pin-tip"></span>
    </div>
  `;
  return L.divIcon({
    className: "",
    html,
    iconSize: [44, 48],
    iconAnchor: [22, 48],
    popupAnchor: [0, -48]
  });
}

function createMapLocationPopup(location) {
  const status = getMapLocationStatus(location.openingHours);
  const serviceItems = location.services.slice(0, 4)
    .map(service => `<li>${escapeMapHtml(service)}</li>`)
    .join("");
  const pharmacyBadge = location.isPharmacy && location.hasPopularPharmacy
    ? '<p class="map-popup-fp">✔ Participa do Programa Farmácia Popular</p>'
    : "";
  const score = location.totalReviews > 0
    ? `<p class="map-popup-rating">⭐ Nota geral: <strong>${location.score.toFixed(1)}/5</strong> · ${location.totalReviews} avaliações</p>
      <div class="map-rating-breakdown" aria-label="Notas médias da comunidade">
        <span>Tempo de espera <strong>${location.avgWaitTime.toFixed(1)}/5</strong></span>
        <span>Acessibilidade <strong>${location.avgAccessibility.toFixed(1)}/5</strong></span>
        <span>Atendimento humanizado <strong>${location.avgHumanizedCare.toFixed(1)}/5</strong></span>
      </div>`
    : "<span>Sem avaliações</span>";
  const routeUrl = `https://www.google.com/maps/dir/?api=1&destination=${location.coords[0]},${location.coords[1]}`;

  return `
    <div class="map-popup">
      <span class="map-popup-category" style="background-color:${/^#[0-9a-f]{6}$/i.test(location.color) ? location.color : "#159947"}">${escapeMapHtml(location.categoryName)}</span>
      <h3 class="map-popup-title">${escapeMapHtml(location.name)}</h3>
      ${pharmacyBadge}
      <p class="map-popup-status ${status.open ? "is-open" : "is-closed"}">${escapeMapHtml(status.text)}</p>
      <p>${escapeMapHtml(location.address)}</p>
      <p class="map-popup-distance">A ${formatMapDistance(location.distanceMeters)} da busca</p>
      ${serviceItems ? `<ul class="map-popup-services">${serviceItems}</ul>` : ""}
      ${score}
      <a class="map-popup-route" href="${routeUrl}" target="_blank" rel="noopener noreferrer">Traçar rota</a>
    </div>
  `;
}

function updateMapFilterButtons() {
  document.querySelectorAll("[data-mapfilter]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.mapfilter === mapCurrentDomain &&
        mapCurrentCategory === "all" &&
        !mapOnlyPopularPharmacy
    );
  });
  const activeCategory = mapOnlyPopularPharmacy ? "farmacia_popular" : mapCurrentCategory;
  document.querySelectorAll("[data-map-category]").forEach(button => {
    button.classList.toggle("active", button.dataset.mapCategory === activeCategory);
  });
  const openNowButton = document.getElementById("mapOpenNowFilter");
  if (openNowButton) {
    openNowButton.classList.toggle("active", mapOnlyOpenNow);
    openNowButton.setAttribute("aria-pressed", String(mapOnlyOpenNow));
  }
  updateMapPharmacyToggleButton();
}

function updateMapPharmacyToggleButton() {
  const button = document.getElementById("pharmacyLayerToggle");
  if (!button) return;
  button.classList.toggle("active", mapPharmaciesVisible);
  button.setAttribute("aria-pressed", String(mapPharmaciesVisible));
  button.textContent = mapPharmaciesVisible ? "Farmácias visíveis" : "Farmácias ocultas";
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

  let filtered = mapLocations.map(location => ({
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
    count.textContent = `${filtered.length} de ${mapLocations.length} locais`;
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
      ? `<span class="map-card-rating">⭐ ${location.score.toFixed(1)} (${location.totalReviews})</span>`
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
        leafletMapInstance.setView(location.coords, 15, { animate: true });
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

function filterMapPoints(type, btnEl) {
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
  if (selectedCategory === categoryId) {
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
    mapCurrentDomain = ["cat-1", "cat-2"].includes(categoryId)
      ? "health"
      : categoryId === "cat-6"
        ? "animal"
        : "environment";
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
      if (mapUserMarker) mapUserMarker.setLatLng(mapReferenceCoords);
      else {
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
10. NAVEGAÇÃO ENTRE TELAS DO APLICATIVO
   ========================================================================== */
function openAppScreen(screenId) {
  if (!currentUser && !guestAccess) {
    const overlay = document.getElementById("loginScreenOverlay");
    if (overlay) overlay.classList.remove("hidden");
    showToast("Realize o login para acessar os recursos da plataforma.");
    return;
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
    }, 120);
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
    const text = (card.innerText + " " + (card.getAttribute("data-keywords") || "")).toLowerCase();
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
11. MODO CLARO, MODO ESCURO E MODO AUTOMÁTICO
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
  const label = mode === "light" ? "Modo Claro ativado." : mode === "dark" ? "Modo Escuro ativado." : "Tema Automático ativado.";
  showToast(label);
}

osDarkModeMatcher.addEventListener("change", () => {
  const saved = getStorage("cuidacao_theme", "light");
  if (saved === "auto") applyAppTheme("auto");
});

/* ==========================================================================
12. ACESSIBILIDADE: ESCALA TIPOGRÁFICA
   ========================================================================== */
const fontLevels = ["small", "default", "large"];
const fontNames = ["Compacto", "Padrão", "Ampliado"];

function applyFontScaleByIndex(indexValue) {
  const idx = Math.max(0, Math.min(2, parseInt(indexValue, 10)));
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
  const next = Math.max(0, Math.min(2, cur + delta));
  applyFontScaleByIndex(next);
  showToast("Escala tipográfica: " + fontNames[next]);
}

/* ==========================================================================
13. NOTIFICAÇÕES E TOAST FEEDBACK
   ========================================================================== */
function openNotificationsSheet() {
  if (!requireAuthenticatedUser("Entre com sua conta para consultar notificações pessoais.")) return;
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
  }, 3000);
}

/* ==========================================================================
14. INICIALIZAÇÃO
   ========================================================================== */
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = getStorage("cuidacao_theme", "light");
  applyAppTheme(savedTheme);

  const savedFont = getStorage("cuidacao_font_idx", "1");
  applyFontScaleByIndex(savedFont);

  syncUserInterfaceWithSession();
  updateNotificationBadge();
  renderNotificationsList();
  renderMedicamentosList();
  renderFarmaciaPopularResults();
  renderNewsCards();
  selectDenunciaType("ambiental");
  renderDenunciasHistory();
  renderCommunityFeed();
  renderMapPoints();
  loadMapLocations();
  setupCharacterCounters();
  initializeUserSession();
});