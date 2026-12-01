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
  eyeOff: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  chevronDown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`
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
let currentActiveScreen = "inicio";
let pendingPostAuthScreen = null;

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
  if (!user) {
    currentUser = null;
    return;
  }

  // O login e o endpoint /auth/me usam o mesmo contrato, mas contas antigas
  // podem ainda devolver alguns campos opcionais ausentes. Normalize aqui para
  // que a atualização da interface nunca interrompa a saída da tela de login.
  currentUser = {
    id: user.id,
    nome: String(user.name ?? user.nome ?? "Usuário").trim() || "Usuário",
    email: String(user.email ?? "").trim(),
    bairro: String(user.neighborhood ?? user.bairro ?? "").trim(),
    role: user.role || "citizen",
    avatarUrl: user.avatarUrl || ""
  };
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

function syncBodyScrollLock() {
  if (!document.body) return;
  const notifSheet = document.getElementById("notificationsSheet");
  const newsSheet = document.getElementById("newsDetailSheet");

  const notifOpen = Boolean(notifSheet && notifSheet.classList.contains("open"));
  const newsOpen = Boolean(newsSheet && newsSheet.classList.contains("open"));

  document.body.classList.toggle("overlay-open", notifOpen || newsOpen);
}

function switchUserProfileSection(section = "todos") {
  const validSections = ["todos", "conta", "acessibilidade", "preferencias"];
  const active = validSections.includes(section) ? section : "todos";

  document.querySelectorAll("[data-profile-filter]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-profile-filter") === active);
  });

  const grid = document.getElementById("userProfileGrid");
  if (grid) {
    grid.classList.toggle("single-section-mode", active !== "todos");
  }

  document.querySelectorAll("[data-profile-block]").forEach(block => {
    const blockName = block.getAttribute("data-profile-block");
    block.hidden = active !== "todos" && blockName !== active;
  });

}

function openUserProfileTab(section = "todos", options = {}) {
  if (!currentUser) {
    showLoginOverlay();
    if (options.focusLogin) {
      switchAuthTab("login");
    }
    return;
  }
  openAppScreen("configuracoes");
  switchUserProfileSection(section);
}

function requestUserAuthentication(message, returnScreen = null) {
  pendingPostAuthScreen = returnScreen || (currentActiveScreen !== "configuracoes" ? currentActiveScreen : null);
  openUserProfileTab("conta", { focusLogin: true });
  if (message) showToast(message);
}

function showLoginOverlay() {
  const overlay = document.getElementById("loginScreenOverlay");
  if (overlay) overlay.classList.remove("hidden");
  switchAuthTab("login");
  setTimeout(() => {
    const emailInput = document.getElementById("loginIdentifier");
    if (emailInput) emailInput.focus();
  }, 60);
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
    const passInput = document.getElementById("loginPassword");
    if (passInput) passInput.value = "";
    await completeAuthentication(`Bem-vindo(a), ${currentUser.nome}.`, { afterFormAuth: true });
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
    const regForm = document.getElementById("registerForm");
    if (regForm) regForm.reset();
    await completeAuthentication(`Cadastro concluído. Bem-vindo(a), ${currentUser.nome}.`, { afterFormAuth: true });
  } catch (error) {
    showToast(error.message);
  }
}

async function handleProfileUpdateSubmit(e) {
  e.preventDefault();
  if (!currentUser) {
    requestUserAuthentication("Entre na sua conta para editar o perfil.");
    return;
  }

  const nameInput = document.getElementById("profileEditName");
  const bairroSelect = document.getElementById("profileEditBairro");
  const currentPassInput = document.getElementById("profileCurrentPassword");
  const newPassInput = document.getElementById("profileNewPassword");
  const saveBtn = document.getElementById("profileSaveBtn");

  const name = nameInput ? nameInput.value.trim() : "";
  const neighborhood = bairroSelect ? bairroSelect.value.trim() : "";
  const currentPassword = currentPassInput ? currentPassInput.value : "";
  const newPassword = newPassInput ? newPassInput.value : "";

  if (name.length < 2) {
    showToast("Informe um nome com pelo menos 2 caracteres.");
    if (nameInput) nameInput.focus();
    return;
  }

  const payload = { name, neighborhood };
  if (currentPassword || newPassword) {
    if (!currentPassword) {
      showToast("Informe sua senha atual para alterar a senha.");
      if (currentPassInput) currentPassInput.focus();
      return;
    }
    if (newPassword.length < 8) {
      showToast("A nova senha deve ter pelo menos 8 caracteres.");
      if (newPassInput) newPassInput.focus();
      return;
    }
    payload.current_password = currentPassword;
    payload.new_password = newPassword;
  }

  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.textContent = "Salvando...";
  }

  try {
    const result = await apiRequest("/api/v1/auth/me", {
      method: "PATCH",
      body: JSON.stringify(payload)
    });
    setCurrentUser(result.user);
    syncUserInterfaceWithSession();
    renderCommunityFeed();
    if (currentPassInput) currentPassInput.value = "";
    if (newPassInput) newPassInput.value = "";
    const details = document.getElementById("profilePasswordDetails");
    if (details) details.open = false;
    showToast("Configurações do perfil atualizadas com sucesso.");
  } catch (error) {
    showToast(error.message);
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.textContent = "Salvar Configurações do Perfil";
    }
  }
}

async function completeAuthentication(toastMsg, { afterFormAuth = false } = {}) {
  // A sessão já foi aceita pelo servidor neste ponto. Feche a tela bloqueadora
  // imediatamente; consultas de histórico/notificações são complementares.
  syncUserInterfaceWithSession();
  renderCommunityFeed();
  await Promise.allSettled([loadDenunciasHistory(), loadNotifications()]);
  if (afterFormAuth) {
    switchUserProfileSection("todos");
    if (pendingPostAuthScreen) {
      const targetScreen = pendingPostAuthScreen;
      pendingPostAuthScreen = null;
      openAppScreen(targetScreen);
    }
  }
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
  pendingPostAuthScreen = null;
  setCurrentUser(null);
  notificationsList = [];
  denunciasHistory = [];
  updateNotificationBadge();
  renderNotificationsList();
  renderDenunciasHistory();
  renderCommunityFeed();
  showDenunciaStep(1);
  showComunidadeStep(1);
  closeDenunciaWizard({ scroll: false });
  closeComunidadeWizard({ scroll: false });

  switchAuthTab("login");
  syncUserInterfaceWithSession();
  openUserProfileTab("todos");
  showToast("Sessão encerrada com segurança.");
}

function syncProfileNeighborhoodSelect(neighborhood) {
  const select = document.getElementById("profileEditBairro");
  if (!select) return;
  const normalized = String(neighborhood ?? "").trim();
  const customOptId = "profileCustomBairroOpt";
  let customOpt = document.getElementById(customOptId);

  const hasBuiltIn = Array.from(select.options).some(
    opt => opt.id !== customOptId && opt.value === normalized
  );

  if (hasBuiltIn) {
    if (customOpt) customOpt.remove();
    select.value = normalized;
  } else if (normalized) {
    if (!customOpt) {
      customOpt = document.createElement("option");
      customOpt.id = customOptId;
      select.prepend(customOpt);
    }
    customOpt.value = normalized;
    customOpt.textContent = normalized;
    select.value = normalized;
  } else {
    if (customOpt) customOpt.remove();
    select.value = "Outro";
  }
}

function syncUserInterfaceWithSession() {
  const headerProfileBtn = document.getElementById("headerProfileBtn");
  const headerAvatarEl = document.getElementById("headerUserAvatar");
  const headerLabelEl = document.getElementById("headerUserLabel");
  const guestAuthWrap = document.getElementById("userGuestAuthWrap");
  const connectedProfileWrap = document.getElementById("userConnectedProfileWrap");
  const adminLink = document.getElementById("settingsAdminLink");
  const welcomeEl = document.getElementById("welcomeHeaderTitle");
  const loginOverlay = document.getElementById("loginScreenOverlay");

  if (!currentUser) {
    if (loginOverlay) loginOverlay.classList.remove("hidden");
    if (headerProfileBtn) headerProfileBtn.hidden = true;
    if (guestAuthWrap) guestAuthWrap.hidden = false;
    if (connectedProfileWrap) connectedProfileWrap.hidden = true;
    if (adminLink) adminLink.hidden = true;
    if (welcomeEl) {
      welcomeEl.innerHTML = "Olá! Como podemos<br>cuidar de você hoje?";
    }
    syncBodyScrollLock();
    return;
  }

  if (loginOverlay) loginOverlay.classList.add("hidden");
  if (headerProfileBtn) headerProfileBtn.hidden = false;
  if (guestAuthWrap) guestAuthWrap.hidden = true;
  if (connectedProfileWrap) connectedProfileWrap.hidden = false;
  syncBodyScrollLock();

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

  if (headerAvatarEl) headerAvatarEl.textContent = initials || "MC";
  if (headerLabelEl) headerLabelEl.textContent = firstName || "Perfil";
  const avatarEl = document.getElementById("settingsUserAvatar");
  const nameEl = document.getElementById("settingsUserName");
  const roleBadgeEl = document.getElementById("settingsUserRoleBadge");
  const metaEl = document.getElementById("settingsUserMeta");
  const editNameEl = document.getElementById("profileEditName");
  const editEmailEl = document.getElementById("profileEditEmail");

  if (avatarEl) avatarEl.textContent = initials || "MC";
  if (nameEl) nameEl.textContent = currentUser.nome;
  if (roleBadgeEl) {
    roleBadgeEl.textContent = currentUser.role === "admin" ? "Administrador" : "Cidadão";
  }
  if (metaEl) {
    metaEl.textContent = [currentUser.bairro, currentUser.email].filter(Boolean).join(" • ");
  }
  if (editNameEl) editNameEl.value = currentUser.nome;
  if (editEmailEl) editEmailEl.value = currentUser.email;
  syncProfileNeighborhoodSelect(currentUser.bairro);
  if (adminLink) adminLink.hidden = currentUser.role !== "admin";

  // A foto precisa ser aplicada depois dos textos/estado da sessão para que o
  // avatar exibido logo após o login seja o do usuário recém-autenticado.
  if (currentUser.avatarUrl) {
    const separator = currentUser.avatarUrl.includes("?") ? "&" : "?";
    applyProfilePhoto(`${currentUser.avatarUrl}${separator}t=${Date.now()}`);
  }
}

async function initializeUserSession() {
  csrfToken = readCsrfCookie();
  try {
    const result = await apiRequest("/api/v1/auth/me");
    setCurrentUser(result.user);
    await completeAuthentication("");
  } catch (error) {
    if (!error.message.includes("Sessão não encontrada") && !error.message.includes("Sessão expirada")) {
      showToast(error.message);
    }
    setCurrentUser(null);
    syncUserInterfaceWithSession();
    renderDenunciasHistory();
  }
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
let medicamentosData = [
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

const MED_CATEGORY_LABELS = {
  pressao: "Hipertensão",
  diabetes: "Diabetes",
  antibiotico: "Antibiótico",
  dor: "Dor e Febre"
};

let currentMedCat = "todos";
let currentMedQuery = "";
const MED_WINDOW_SIZE = 30;
const MED_LOAD_SIZE = 15;
let currentMedLimit = MED_WINDOW_SIZE;
let subscribedMedAlerts = getJsonStorage("cuidacao_med_alerts", []);
const expandedMedIds = new Set();
let medScrollLoading = false;

function toggleMedArrivalAlert(medId) {
  const med = medicamentosData.find(item => Number(item.id) === Number(medId));
  if (!med) return;
  const id = Number(med.id);
  const index = subscribedMedAlerts.indexOf(id);
  if (index === -1) {
    subscribedMedAlerts.push(id);
    showToast(`Alerta ativado para ${med.nome}.`);
  } else {
    subscribedMedAlerts.splice(index, 1);
    showToast(`Alerta desativado para ${med.nome}.`);
  }
  setJsonStorage("cuidacao_med_alerts", subscribedMedAlerts);
  renderMedicamentosList();
}

function toggleMedCard(id) {
  const numericId = Number(id);
  const isExpanding = !expandedMedIds.has(numericId);
  if (isExpanding) {
    expandedMedIds.add(numericId);
  } else {
    expandedMedIds.delete(numericId);
  }

  const card = document.querySelector(`[data-med-card-id="${numericId}"]`);
  if (card) {
    card.classList.toggle("expanded", isExpanding);
    const trigger = card.querySelector(".expand-card-trigger");
    if (trigger) trigger.setAttribute("aria-expanded", String(isExpanding));
  } else {
    renderMedicamentosList();
  }
}

function openHealthUnitsOnMap() {
  openAppScreen("mapa");
  filterMapPoints("health");
}

function renderMedicamentosList() {
  const container = document.getElementById("medicamentosListContainer");
  if (!container) return;

  const filtered = medicamentosData.filter(m => {
    const catMatch = currentMedCat === "todos" || m.categoria === currentMedCat;
    const q = currentMedQuery.toLowerCase().trim();
    const queryMatch = !q || m.nome.toLowerCase().includes(q) || m.dosagem.toLowerCase().includes(q);
    return catMatch && queryMatch;
  });
  const visibleMedicines = filtered.slice(0, currentMedLimit);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="app-card empty-state-card" style="text-align:center; padding:20px 14px;">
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

  container.innerHTML = visibleMedicines.map(med => {
    const isExpanded = expandedMedIds.has(med.id);
    const catLabel = MED_CATEGORY_LABELS[med.categoria] || "Uso geral";
    return `
      <article class="med-card expandable-card ${isExpanded ? "expanded" : ""}" data-med-card-id="${med.id}">
        <button
          type="button"
          class="expand-card-trigger"
          aria-expanded="${isExpanded}"
          aria-controls="med-details-${med.id}"
          onclick="toggleMedCard(${med.id})"
        >
          <div class="expand-card-summary">
            <div class="expand-card-title-row">
              <h3 class="med-name">${escapeHtml(med.nome)}</h3>
              <span class="med-cat-tag">${escapeHtml(catLabel)}</span>
            </div>
            <span class="med-dose">${escapeHtml(med.dosagem)}</span>
          </div>
          <span class="expand-chevron" aria-hidden="true">${ICONS.chevronDown}</span>
        </button>

        <div id="med-details-${med.id}" class="expand-card-panel">
          <div class="expand-card-inner">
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
                <strong>Onde retirar:</strong>
                <span>${escapeHtml(med.locais)}</span>
              </div>
            </div>

            <div class="med-actions-bar">
              <span class="status-indicator">
                <span class="status-dot"></span>
                <span>Sem consulta de estoque</span>
              </span>
              <button type="button" class="pill-btn ${subscribedMedAlerts.includes(Number(med.id)) ? "active" : ""}" onclick="event.stopPropagation(); toggleMedArrivalAlert(${Number(med.id)})">
                ${subscribedMedAlerts.includes(Number(med.id)) ? ICONS.check : ICONS.bell}
                <span>${subscribedMedAlerts.includes(Number(med.id)) ? "Alerta ativo" : "Receber alerta"}</span>
              </button>
              <button type="button" class="pill-btn" onclick="openHealthUnitsOnMap()">
                ${ICONS.pin}
                <span>Ver unidades no mapa</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("") + (visibleMedicines.length < filtered.length ? `
    <div class="med-list-load-status" aria-live="polite">Continue rolando para ver mais medicamentos</div>
  ` : "");
}

function loadMoreMedicamentos() {
  if (medScrollLoading) return;
  const filtered = medicamentosData.filter(m => {
    const catMatch = currentMedCat === "todos" || m.categoria === currentMedCat;
    const q = currentMedQuery.toLowerCase().trim();
    const queryMatch = !q || m.nome.toLowerCase().includes(q) || m.dosagem.toLowerCase().includes(q);
    return catMatch && queryMatch;
  });
  if (currentMedLimit >= filtered.length) return;

  medScrollLoading = true;
  currentMedLimit = Math.min(currentMedLimit + MED_LOAD_SIZE, filtered.length);
  renderMedicamentosList();
  window.setTimeout(() => { medScrollLoading = false; }, 100);
}

function handleMedicamentosScroll() {
  const container = document.getElementById("medicamentosListContainer");
  const screen = document.getElementById("screen-saude");
  if (!container || !screen || !screen.classList.contains("active")) return;
  if (container.getBoundingClientRect().bottom <= window.innerHeight + 350) {
    loadMoreMedicamentos();
  }
}

function searchMedicamentos(query) {
  currentMedQuery = query;
  currentMedLimit = MED_WINDOW_SIZE;
  renderMedicamentosList();
}

function filterMedByCategory(cat, btnEl) {
  currentMedCat = cat;
  currentMedLimit = MED_WINDOW_SIZE;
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
let farmaciaPopularData = [];
const expandedFpIds = new Set();

function toggleFpCard(id) {
  const strId = String(id);
  const isExpanding = !expandedFpIds.has(strId);
  if (isExpanding) {
    expandedFpIds.add(strId);
  } else {
    expandedFpIds.delete(strId);
  }

  const card = document.querySelector(`[data-fp-card-id="${CSS.escape(strId)}"]`);
  if (card) {
    card.classList.toggle("expanded", isExpanding);
    const trigger = card.querySelector(".expand-card-trigger");
    if (trigger) trigger.setAttribute("aria-expanded", String(isExpanding));
  } else {
    renderFarmaciaPopularResults();
  }
}

function summarizePharmacyAddress(address) {
  if (!address) return "Endereço sob consulta";
  return String(address).replace(/,\s*Guarujá\s*-\s*SP\s*$/i, "").trim();
}

function renderFarmaciaPopularResults() {
  const container = document.getElementById("farmaciaPopularResultsContainer");
  const countLabel = document.getElementById("fpCountLabel");
  if (!container) return;

  if (!farmaciaPopularData.length) {
    container.innerHTML = `
      <div class="app-card empty-state-card" style="text-align:center; padding:18px 12px;">
        <p style="font-size:calc(0.8rem * var(--font-scale)); color:var(--text-secondary);">
          Carregando unidades da Farmácia Popular...
        </p>
      </div>
    `;
    return;
  }

  const q = currentFpQuery.toLocaleLowerCase("pt-BR").trim();
  const filtered = farmaciaPopularData.filter(location =>
    !q || `${location.name} ${location.address} ${location.neighborhood} ${location.city} ${location.cep}`.toLocaleLowerCase("pt-BR").includes(q)
  );

  if (countLabel) {
    countLabel.textContent = `${filtered.length} unidade(s)`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="app-card empty-state-card" style="text-align:center; padding:18px 12px;">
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

  container.innerHTML = filtered.map(fp => {
    const isExpanded = expandedFpIds.has(String(fp.id));
    const shortAddr = `${fp.address} — ${fp.neighborhood}`;
    const safeId = escapeHtml(fp.id);

    return `
      <article class="med-card expandable-card ${isExpanded ? "expanded" : ""}" data-fp-card-id="${safeId}">
        <button
          type="button"
          class="expand-card-trigger"
          aria-expanded="${isExpanded}"
          aria-controls="fp-details-${safeId}"
          onclick="toggleFpCard('${safeId}')"
        >
          <div class="expand-card-summary">
            <div class="expand-card-title-row">
              <h3 class="med-name">${escapeHtml(fp.name)}</h3>
            </div>
            <span class="med-dose fp-short-addr">${escapeHtml(shortAddr)}</span>
          </div>
          <span class="expand-chevron" aria-hidden="true">${ICONS.chevronDown}</span>
        </button>

        <div id="fp-details-${safeId}" class="expand-card-panel">
          <div class="expand-card-inner">
            <div class="med-meta-box">
              <div class="med-row">
                <strong>Endereço:</strong>
                <span>${escapeHtml(`${fp.address} — ${fp.neighborhood}, ${fp.city}/${fp.state} · CEP ${fp.cep}`)}</span>
              </div>
              <div class="med-row"><strong>Horário:</strong><span>${escapeHtml(fp.hours)}</span></div>
              <div class="med-row"><strong>Telefone:</strong><span>${escapeHtml(fp.phone)}</span></div>
              <div class="med-row"><strong>Benefícios:</strong><span>${escapeHtml(fp.benefits)}</span></div>
            </div>

            <div class="med-actions-bar">
              <span class="fp-demo-note">Confirme credenciamento e disponibilidade com a unidade</span>
              <button
                type="button"
                class="pill-btn active"
                onclick="focusFarmaciaPopularOnMap('${safeId}')"
              >
                ${ICONS.pin}
                <span>Ver no Mapa</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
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
  mapSearchQuery = "";
  const searchInput = document.getElementById("mapLocationSearch");
  if (searchInput) searchInput.value = "";
  filterMapPoints("health");

  await new Promise(resolve => setTimeout(resolve, 180));
  if (mapLocationsLoadPromise) await mapLocationsLoadPromise;
  if (!leafletMapInstance || !mapLocationsLoaded) return;
  const pharmacy = farmaciaPopularData.find(item => String(item.id) === String(id));
  if (!pharmacy) {
    showToast("Farmácia não encontrada no banco de dados.");
    return;
  }

  const location = mapLocations.find(item =>
    item.isPharmacy && item.name.toLocaleLowerCase("pt-BR").includes(pharmacy.name.split(" — ")[0].toLocaleLowerCase("pt-BR"))
  );
  if (!location) {
    if (leafletMapInstance) leafletMapInstance.setView([pharmacy.latitude, pharmacy.longitude], 16, { animate: true });
    showToast(`Localização destacada: ${pharmacy.name}`);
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
let newsData = [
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
      <img class="focus-img zoomable-image" src="${escapeHtml(n.img)}" alt="${escapeHtml(n.title)}" title="Clique para ampliar a imagem" onerror="this.src='https://placehold.co/240x200/159947/ffffff?text=cuidACAO'" />
      <div class="focus-body">
        <span class="focus-tag">${escapeHtml(n.tag)}</span>
        <h3 class="focus-title">${escapeHtml(n.title)}</h3>
        <span class="focus-date">${escapeHtml(n.date)}</span>
      </div>
    </article>
  `).join("");
}

// Implementação trazida da referência /home/igor/Projetos/cuidacao-main:
// notícias de saúde atualizadas a partir do RSS, com cache local e fallback.
const NEWS_CACHE_KEY = "cuidacao_health_news_cache_v1";
const LIVE_HEALTH_FEEDS = [
  { source: "Metrópoles Saúde", url: "https://www.metropoles.com/feed/saude" },
  { source: "Agência Brasil Saúde", url: "https://agenciabrasil.ebc.com.br/rss/saude/feed.xml" }
];
let liveNewsLoading = false;

function stripNewsHtml(value) {
  const div = document.createElement("div");
  div.innerHTML = String(value || "");
  return (div.textContent || div.innerText || "").replace(/\s+/g, " ").trim();
}

function formatHealthNewsDate(value) {
  const date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) return "Atualizado recentemente";
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}

async function fetchHealthNewsFeed() {
  for (const feed of LIVE_HEALTH_FEEDS) {
    try {
      const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}`;
      const response = await fetch(endpoint);
      if (!response.ok) continue;
      const payload = await response.json();
      if (!payload || payload.status !== "ok" || !Array.isArray(payload.items)) continue;
      const items = payload.items.slice(0, 10).map((item, index) => {
        const description = stripNewsHtml(item.description || item.content || "");
        return {
          id: 5000 + index,
          tag: feed.source,
          title: stripNewsHtml(item.title || "Notícia de Saúde"),
          date: formatHealthNewsDate(item.pubDate),
          desc: description.slice(0, 180),
          img: item.thumbnail || item.enclosure?.link || "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=420&q=80",
          fullText: description || "Leia a notícia completa na fonte.",
          link: item.link || ""
        };
      });
      if (items.length) return items;
    } catch (_) {
      // Tenta a próxima fonte e mantém o cache se estiver offline.
    }
  }
  return null;
}

async function loadLiveHealthNews(showFeedback = false) {
  if (liveNewsLoading) return;
  liveNewsLoading = true;
  if (!showFeedback) {
    const cached = getJsonStorage(NEWS_CACHE_KEY, null);
    if (Array.isArray(cached) && cached.length) {
      newsData = cached;
      renderNewsCards();
    }
  }
  try {
    const fresh = await fetchHealthNewsFeed();
    if (fresh && fresh.length) {
      newsData = fresh;
      setJsonStorage(NEWS_CACHE_KEY, fresh);
      renderNewsCards();
      if (showFeedback) showToast("Principais notícias de saúde atualizadas.");
    } else if (showFeedback) {
      showToast("Não foi possível atualizar agora. Exibindo as notícias salvas.");
    }
  } finally {
    liveNewsLoading = false;
  }
}

async function loadHealthContent() {
  try {
    const [medicineResponse, newsResponse, pharmacyResponse] = await Promise.all([
      apiRequest("/api/v1/health/medicines"),
      apiRequest("/api/v1/health/news"),
      apiRequest("/api/v1/health/pharmacies")
    ]);
    if (Array.isArray(medicineResponse.data) && medicineResponse.data.length) {
      medicamentosData = medicineResponse.data.map(item => ({
        id: item.id,
        nome: item.name,
        dosagem: item.dosage,
        categoria: item.category,
        receita: item.prescription,
        docs: item.documents,
        locais: item.pickup_locations
      }));
      renderMedicamentosList();
    }
    if (Array.isArray(newsResponse.data) && newsResponse.data.length) {
      newsData = newsResponse.data.map(item => ({
        id: item.id,
        tag: item.tag,
        title: item.title,
        date: new Date(`${item.published_at}T12:00:00`).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }),
        desc: item.summary,
        img: item.image_url,
        fullText: item.body
      }));
      renderNewsCards();
    }
    if (Array.isArray(pharmacyResponse.data)) {
      farmaciaPopularData = pharmacyResponse.data;
      renderFarmaciaPopularResults();
    }
  } catch (error) {
    // O conteúdo inicial continua visível como fallback, mas o banco é a fonte oficial.
    console.warn("Não foi possível carregar o conteúdo de saúde do banco:", error.message);
  }
}

function openNewsDetail(id) {
  const n = newsData.find(item => item.id === id);
  if (!n) return;
  document.getElementById("detailNewsCat").textContent = n.tag;
  const imgEl = document.getElementById("detailNewsImg");
  imgEl.src = n.img;
  imgEl.alt = n.title;
  imgEl.classList.add("zoomable-image");
  imgEl.title = "Clique para ampliar a imagem";
  document.getElementById("detailNewsTitle").textContent = n.title;
  document.getElementById("detailNewsDate").textContent = n.date;
  document.getElementById("detailNewsText").textContent = n.fullText;
  document.getElementById("newsDetailSheet").classList.add("open");
  syncBodyScrollLock();
}

function closeNewsDetailSheet() {
  document.getElementById("newsDetailSheet").classList.remove("open");
  syncBodyScrollLock();
}

function openImageLightbox(image) {
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const caption = document.getElementById("lightboxCaption");
  if (!lightbox || !lightboxImage || !image) return;

  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt || "Imagem ampliada";
  if (caption) caption.textContent = image.alt || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("overlay-open");
}

function closeImageLightbox(event) {
  if (event) event.stopPropagation();
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  if (lightboxImage) lightboxImage.src = "";
  syncBodyScrollLock();
}

document.addEventListener("click", event => {
  const image = event.target.closest("img.zoomable-image");
  if (!image) return;
  event.stopPropagation();
  openImageLightbox(image);
});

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
          <img src="${escapeHtml(post.imagem)}" alt="Imagem anexada à publicação de ${escapeHtml(post.autor)}" class="attached-media-img zoomable-image" title="Clique para ampliar a imagem" />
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

function openComunidadeWizard() {
  if (!currentUser) {
    showLoginOverlay();
    showToast("Faça login para publicar no mural comunitário.");
    return;
  }
  const overview = document.getElementById("comunidadeOverview");
  const wizardView = document.getElementById("comunidadeWizardView");
  if (overview) {
    overview.hidden = true;
    overview.setAttribute("aria-hidden", "true");
  }
  if (wizardView) {
    wizardView.hidden = false;
    wizardView.setAttribute("aria-hidden", "false");
  }
  showComunidadeStep(currentComunidadeStep || 1);
  scrollAppToTop();
}

function closeComunidadeWizard({ scroll = true } = {}) {
  const overview = document.getElementById("comunidadeOverview");
  const wizardView = document.getElementById("comunidadeWizardView");
  if (wizardView) {
    wizardView.hidden = true;
    wizardView.setAttribute("aria-hidden", "true");
  }
  if (overview) {
    overview.hidden = false;
    overview.setAttribute("aria-hidden", "false");
  }
  if (scroll) scrollAppToTop();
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
  closeComunidadeWizard();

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

function openDenunciaWizard(category) {
  if (!currentUser) {
    showLoginOverlay();
    showToast("Faça login para registrar uma ocorrência.");
    return;
  }
  if (category) {
    selectDenunciaType(category);
  }
  const overview = document.getElementById("denunciasOverview");
  const wizardView = document.getElementById("denunciasWizardView");
  if (overview) {
    overview.hidden = true;
    overview.setAttribute("aria-hidden", "true");
  }
  if (wizardView) {
    wizardView.hidden = false;
    wizardView.setAttribute("aria-hidden", "false");
  }
  showDenunciaStep(currentDenunciaStep || 1);
  scrollAppToTop();
}

function closeDenunciaWizard({ scroll = true } = {}) {
  const overview = document.getElementById("denunciasOverview");
  const wizardView = document.getElementById("denunciasWizardView");
  if (wizardView) {
    wizardView.hidden = true;
    wizardView.setAttribute("aria-hidden", "true");
  }
  if (overview) {
    overview.hidden = false;
    overview.setAttribute("aria-hidden", "false");
  }
  if (scroll) scrollAppToTop();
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
    closeDenunciaWizard();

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
          <img src="${escapeHtml(photo.url)}" alt="Evidência do protocolo ${escapeHtml(report.protocol)}" class="report-photo-thumb zoomable-image" title="Clique para ampliar a imagem" loading="lazy" />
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
10. MAPA DE SERVIÇOS (LEAFLET + AGRUPAMENTO + GAVETA LATERAL INTERATIVA)
   ========================================================================== */
const DEFAULT_MAP_CENTER = [-23.9685, -46.2450];
const GUARUJA_CORE_BOUNDS_COORDS = [
  [-24.0260, -46.3160], // Sudoeste: Guaiúba / Santa Cruz dos Navegantes
  [-23.8640, -46.1320]  // Nordeste: Perequê / Serra do Guararu / Prainha Branca
];
const GUARUJA_MAX_BOUNDS_COORDS = [
  [-24.0520, -46.3420], // Margem costeira sul/oeste da Ilha de Santo Amaro
  [-23.8440, -46.1080]  // Margem costeira norte/leste da Ilha de Santo Amaro
];
const GUARUJA_SOFT_MAX_ZOOM = 18;
const GUARUJA_ZOOM_SNAP = 0.125;
let guarujaSoftMinZoom = 11.75;
let leafletMapInstance = null;
let leafletMarkersGroup = null;
let mapLocations = [];
let mapLocationsLoaded = false;
let mapLocationsLoadPromise = null;
let mapUserMarker = null;
let mapReferenceCoords = [...DEFAULT_MAP_CENTER];

let mapCurrentDomain = "all";
let mapCurrentCategory = "all";
let mapOpenNowOnly = false;
let mapSearchQuery = "";
let mapSearchTimer = null;
let mapStyle = "satellite";

let mapDrawerPinned = false;
let mapDrawerHovered = false;
let mapDrawerPeeking = false;
let mapSuppressHoverUntilLeave = false;
let mapDrawerHoverLeaveTimer = null;
let mapDrawerPeekStartTimer = null;
let mapDrawerPeekEndTimer = null;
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

function updateMapFilterButtons() {
  document.querySelectorAll("[data-mapfilter]").forEach(btn => {
    const val = btn.getAttribute("data-mapfilter");
    btn.classList.toggle("active", val === mapCurrentDomain);
  });
  document.querySelectorAll("[data-map-category]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-map-category") === mapCurrentCategory);
  });
  const openNowButton = document.getElementById("mapOpenNowFilter");
  if (openNowButton) {
    openNowButton.classList.toggle("active", mapOpenNowOnly);
    openNowButton.setAttribute("aria-pressed", String(mapOpenNowOnly));
  }
}

function prefersReducedMapMotion() {
  return typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isInsideGuarujaBounds(coords) {
  if (!Array.isArray(coords) || coords.length < 2) return false;
  const [lat, lng] = coords;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
  const [[south, west], [north, east]] = GUARUJA_MAX_BOUNDS_COORDS;
  return lat >= south && lat <= north && lng >= west && lng <= east;
}

/* Limites rígidos do mapa do Guarujá. A animação continua sendo controlada pelo
   Leaflet; somente a faixa permitida de zoom deixou de ter folga. */

function updateGuarujaZoomControlsState(mapInstance) {
  if (!mapInstance) return;
  const container = mapInstance.getContainer();
  if (!container) return;
  const zoom = mapInstance.getZoom();
  const zoomInBtn = container.querySelector(".leaflet-control-zoom-in");
  const zoomOutBtn = container.querySelector(".leaflet-control-zoom-out");
  if (zoomInBtn) zoomInBtn.classList.toggle("is-at-soft-limit", zoom >= GUARUJA_SOFT_MAX_ZOOM - 0.01);
  if (zoomOutBtn) zoomOutBtn.classList.toggle("is-at-soft-limit", zoom <= guarujaSoftMinZoom + 0.01);
}

function syncGuarujaZoomLimits(mapInstance, { enforceView = false } = {}) {
  if (!mapInstance || typeof L === "undefined") return;
  const size = mapInstance.getSize();
  if (size.x < 80 || size.y < 80) return; // mapa ainda oculto

  // Zoom mínimo = o necessário para enxergar o Guarujá inteiro neste tamanho de tela
  mapInstance.options.minZoom = 0;
  const fitted = mapInstance.getBoundsZoom(L.latLngBounds(GUARUJA_CORE_BOUNDS_COORDS), false, L.point(16, 16));
  guarujaSoftMinZoom = Math.min(13, Math.max(10.5, Math.floor(fitted * 4) / 4));

  mapInstance.setMinZoom(guarujaSoftMinZoom);
  mapInstance.setMaxZoom(GUARUJA_SOFT_MAX_ZOOM);

  if (enforceView) {
    const zoom = mapInstance.getZoom();
    const target = Math.min(GUARUJA_SOFT_MAX_ZOOM, Math.max(guarujaSoftMinZoom, zoom));
    if (Math.abs(target - zoom) > 0.01) {
      mapInstance.setView(mapInstance.getCenter(), target, { animate: false });
    }
    mapInstance.panInsideBounds(L.latLngBounds(GUARUJA_MAX_BOUNDS_COORDS), { animate: false });
  }
  updateGuarujaZoomControlsState(mapInstance);
}

function attachGuarujaSmoothLimits(mapInstance) {
  if (!mapInstance || typeof L === "undefined") return;
  const container = mapInstance.getContainer();
  let lastInputAt = 0;
  let reboundTimer = null;

  const reboundIfNeeded = () => {
    clearTimeout(reboundTimer);
    reboundTimer = setTimeout(() => {
      // Espera o usuário parar de girar a roda / soltar os dedos
      if (Date.now() - lastInputAt < 160 || mapInstance._animatingZoom) {
        reboundIfNeeded();
        return;
      }
      const zoom = mapInstance.getZoom();
      let target = null;
      if (zoom < guarujaSoftMinZoom - 0.01) target = guarujaSoftMinZoom;
      else if (zoom > GUARUJA_SOFT_MAX_ZOOM + 0.01) target = GUARUJA_SOFT_MAX_ZOOM;
      if (target === null) return;
      // setView já limita o centro aos maxBounds; a animação de zoom do Leaflet é curta e suave
      mapInstance.setView(mapInstance.getCenter(), target, { animate: !prefersReducedMapMotion() });
    }, 120);
  };

  if (container) {
    const markInput = () => { lastInputAt = Date.now(); };
    container.addEventListener("wheel", markInput, { passive: true });
    container.addEventListener("touchmove", markInput, { passive: true });
    container.addEventListener("touchend", reboundIfNeeded, { passive: true });
  }

  mapInstance.on("zoom", () => updateGuarujaZoomControlsState(mapInstance));
  mapInstance.on("zoomend", () => {
    updateGuarujaZoomControlsState(mapInstance);
    reboundIfNeeded();
  });
}

function initMobileLeaflet() {
  if (leafletMapInstance) return;
  const mapEl = document.getElementById("mobile-map");
  if (!mapEl) return;

  if (typeof L === "undefined") {
    mapEl.innerHTML = `<p class="map-locations-status">Biblioteca de mapa indisponível sem conexão externa. Consulte a lista lateral de serviços.</p>`;
    return;
  }

  const guarujaMaxBounds = L.latLngBounds(GUARUJA_MAX_BOUNDS_COORDS);

  leafletMapInstance = L.map("mobile-map", {
    zoomControl: true,
    scrollWheelZoom: true,
    wheelPxPerZoomLevel: 120,
    wheelDebounceTime: 30,
    zoomSnap: GUARUJA_ZOOM_SNAP,
    zoomDelta: 0.5,
    bounceAtZoomLimits: true,
    maxBounds: guarujaMaxBounds,
    maxBoundsViscosity: 0.85, // resiste ao sair do Guarujá e volta deslizando ao soltar
    inertia: true,
    inertiaDeceleration: 2600,
    inertiaMaxSpeed: 1400,
    easeLinearity: 0.2,
    minZoom: 10,
    maxZoom: GUARUJA_SOFT_MAX_ZOOM
  });
  // Posição inicial: o Guarujá inteiro enquadrado
  leafletMapInstance.fitBounds(GUARUJA_CORE_BOUNDS_COORDS, { padding: [16, 16], animate: false });

  leafletMapInstance.streetLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxNativeZoom: 19,
    maxZoom: 19
  });

  leafletMapInstance.satelliteLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Tiles &copy; Esri",
      maxNativeZoom: 18,
      maxZoom: 19
    }
  );

  leafletMapInstance.satelliteRoadsLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}",
    {
      maxNativeZoom: 18,
      maxZoom: 19,
      opacity: 0.85
    }
  );

  leafletMapInstance.satelliteLabelsLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
    {
      maxNativeZoom: 18,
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
      disableClusteringAtZoom: 17,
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

  syncGuarujaZoomLimits(leafletMapInstance, { enforceView: true });
  attachGuarujaSmoothLimits(leafletMapInstance);

  window.addEventListener("resize", () => {
    if (leafletMapInstance) {
      leafletMapInstance.invalidateSize();
      syncGuarujaZoomLimits(leafletMapInstance, { enforceView: true });
    }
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

function syncMapDrawerClasses() {
  const sidePanel = document.getElementById("mapSidePanel");
  const handleBtn = document.getElementById("mapDrawerHandle");
  const pinBtn = document.getElementById("mapDrawerPinBtn");
  const pinLabel = document.getElementById("mapDrawerPinLabel");
  if (!sidePanel) return;

  const isOpen = mapDrawerPinned || mapDrawerHovered;
  sidePanel.classList.toggle("is-pinned", mapDrawerPinned);
  sidePanel.classList.toggle("is-open", isOpen);
  sidePanel.classList.toggle("is-peeking", !isOpen && mapDrawerPeeking);

  if (handleBtn) {
    handleBtn.classList.toggle("is-visible", mapDrawerPinned || mapDrawerHovered || mapDrawerPeeking);
    handleBtn.setAttribute("aria-expanded", String(isOpen));
    handleBtn.title = mapDrawerPinned
      ? "Clique para ocultar a lista de locais"
      : "Passe o mouse para ver locais ou clique para fixar";
  }
  if (pinBtn) {
    pinBtn.setAttribute("aria-pressed", String(mapDrawerPinned));
    pinBtn.title = mapDrawerPinned
      ? "Desafixar e ocultar lista de locais"
      : "Fixar lista de locais aberta";
  }
  if (pinLabel) {
    pinLabel.textContent = mapDrawerPinned ? "Fixado ✕" : "Fixar";
  }
}

function setMapPanelState(state) {
  const allowedStates = ["expanded", "reduced", "collapsed"];
  mapPanelState = allowedStates.includes(state) ? state : "expanded";

  const wrapper = document.getElementById("mapPanelWrapper");
  const toggle = document.getElementById("mapPanelToggle");
  const label = document.getElementById("mapPanelStateLabel");
  if (wrapper) {
    wrapper.classList.remove("expanded", "reduced", "collapsed");
    wrapper.classList.add(mapPanelState);
  }
  document.querySelectorAll(".panel-size-btn").forEach(button => {
    button.classList.toggle("active", button.dataset.panelState === mapPanelState);
  });
  if (toggle) toggle.setAttribute("aria-expanded", String(mapPanelState !== "collapsed"));
  if (label) {
    const names = { expanded: "Expandido", reduced: "Reduzido", collapsed: "Oculto" };
    label.textContent = `Painel de locais: ${names[mapPanelState]}`;
  }
}

function clearMapDrawerPeek() {
  clearTimeout(mapDrawerPeekStartTimer);
  clearTimeout(mapDrawerPeekEndTimer);
  mapDrawerPeeking = false;
}

function triggerMapDrawerPeek() {
  clearMapDrawerPeek();
  if (mapDrawerPinned || mapDrawerHovered) {
    syncMapDrawerClasses();
    return;
  }

  mapDrawerPeekStartTimer = setTimeout(() => {
    if (mapDrawerPinned || mapDrawerHovered) return;
    mapDrawerPeeking = true;
    syncMapDrawerClasses();

    mapDrawerPeekEndTimer = setTimeout(() => {
      mapDrawerPeeking = false;
      syncMapDrawerClasses();
    }, 1750);
  }, 260);
}

function pinMapDrawerOpen() {
  clearMapDrawerPeek();
  clearTimeout(mapDrawerHoverLeaveTimer);
  mapDrawerPinned = true;
  mapSuppressHoverUntilLeave = false;
  syncMapDrawerClasses();
}

function unpinAndCloseMapDrawer() {
  clearMapDrawerPeek();
  clearTimeout(mapDrawerHoverLeaveTimer);
  mapDrawerPinned = false;
  mapDrawerHovered = false;
  mapSuppressHoverUntilLeave = true;
  syncMapDrawerClasses();
}

function initMapPanel() {
  const sidePanel = document.getElementById("mapSidePanel");
  const handleBtn = document.getElementById("mapDrawerHandle");
  const panelContent = document.getElementById("mapPanelContent");
  const headerEl = document.getElementById("mapDrawerHeader");
  const pinBtn = document.getElementById("mapDrawerPinBtn");
  if (!sidePanel) return;

  const currentPanelToggle = document.getElementById("mapPanelToggle");
  if (currentPanelToggle) {
    currentPanelToggle.addEventListener("click", event => {
      event.stopPropagation();
      setMapPanelState(mapPanelState === "collapsed" ? "expanded" : "collapsed");
    });
  }

  if (panelContent) {
    panelContent.addEventListener("pointermove", event => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const bounds = panelContent.getBoundingClientRect();
      const isAtRightEdge = event.clientX >= bounds.right - 84;
      if (!isAtRightEdge || mapDrawerPinned || mapDrawerHovered) {
        if (!isAtRightEdge && !mapDrawerPinned && !mapDrawerHovered && mapDrawerPeeking) {
          clearMapDrawerPeek();
          syncMapDrawerClasses();
        }
        return;
      }
      clearMapDrawerPeek();
      mapDrawerPeeking = true;
      syncMapDrawerClasses();
    });

    panelContent.addEventListener("pointerleave", event => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      if (mapDrawerPinned || mapDrawerHovered) return;
      clearMapDrawerPeek();
      syncMapDrawerClasses();
    });
  }

  sidePanel.addEventListener("pointerenter", event => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    clearTimeout(mapDrawerHoverLeaveTimer);
    if (mapSuppressHoverUntilLeave) return;
    clearMapDrawerPeek();
    mapDrawerHovered = true;
    syncMapDrawerClasses();
  });

  sidePanel.addEventListener("pointerleave", event => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    mapSuppressHoverUntilLeave = false;
    clearTimeout(mapDrawerHoverLeaveTimer);
    mapDrawerHoverLeaveTimer = setTimeout(() => {
      mapDrawerHovered = false;
      syncMapDrawerClasses();
    }, 160);
  });

  if (handleBtn) {
    handleBtn.addEventListener("click", event => {
      event.stopPropagation();
      if (mapDrawerPinned) {
        unpinAndCloseMapDrawer();
      } else {
        pinMapDrawerOpen();
      }
    });
  }

  if (pinBtn) {
    pinBtn.addEventListener("click", event => {
      event.stopPropagation();
      if (mapDrawerPinned) {
        unpinAndCloseMapDrawer();
      } else {
        pinMapDrawerOpen();
      }
    });
  }

  if (headerEl) {
    headerEl.addEventListener("click", event => {
      event.stopPropagation();
      if (mapDrawerPinned) {
        unpinAndCloseMapDrawer();
      } else {
        pinMapDrawerOpen();
      }
    });
  }

  sidePanel.addEventListener("click", () => {
    if (!mapDrawerPinned) {
      pinMapDrawerOpen();
    }
  });

  syncMapDrawerClasses();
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
    if (mapCurrentCategory === "farmacia_popular" && !location.hasPopularPharmacy) return false;
    if (mapCurrentCategory !== "all" && mapCurrentCategory !== "farmacia_popular" && location.categoryId !== mapCurrentCategory) return false;
    if (mapOpenNowOnly && !getMapLocationStatus(location.openingHours).open) return false;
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
    count.textContent = filtered.length === mapLocations.length
      ? `(${filtered.length})`
      : `(${filtered.length} de ${mapLocations.length})`;
  }
  const handleCount = document.getElementById("mapHandleCount");
  if (handleCount) {
    handleCount.textContent = String(filtered.length);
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
    card.onclick = event => {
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
      if (window.innerWidth <= 767) {
        event.stopPropagation();
        unpinAndCloseMapDrawer();
      }
      showToast(`Mapa centralizado em: ${location.name}`);
    };
    container.appendChild(card);
  });
}

function filterMapPoints(type) {
  mapCurrentDomain = ["health", "animal", "environment"].includes(type) ? type : "all";
  updateMapFilterButtons();
  renderMapPoints();
}

function setMapCategoryFilter(category) {
  const validCategories = ["all", "farmacia_popular", "cat-1", "cat-2", "cat-3", "cat-4", "cat-5", "cat-6"];
  mapCurrentCategory = validCategories.includes(category) ? category : "all";
  updateMapFilterButtons();
  renderMapPoints();
}

function toggleMapOpenNowFilter() {
  mapOpenNowOnly = !mapOpenNowOnly;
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

function initHorizontalMapFilterScroll() {
  document.querySelectorAll(".map-filter-chip-row").forEach(row => {
    row.addEventListener("wheel", event => {
      if (row.scrollWidth <= row.clientWidth) return;
      const delta = event.deltaY || event.deltaX;
      if (!delta) return;
      event.preventDefault();
      row.scrollLeft += delta;
    }, { passive: false });
  });
}

function toggleMapStyle() {
  if (!leafletMapInstance) return;
  const button = document.getElementById("mapStyleToggle");
  const label = document.getElementById("mapStyleToggleLabel");
  if (mapStyle === "streets") {
    leafletMapInstance.removeLayer(leafletMapInstance.streetLayer);
    leafletMapInstance.satelliteLayer.addTo(leafletMapInstance);
    leafletMapInstance.satelliteRoadsLayer.addTo(leafletMapInstance);
    leafletMapInstance.satelliteLabelsLayer.addTo(leafletMapInstance);
    mapStyle = "satellite";
    leafletMapInstance.getContainer().classList.add("satellite-mode");
    if (label) {
      label.textContent = "Ver mapa de ruas";
    } else if (button) {
      button.textContent = "Ver mapa de ruas";
    }
  } else {
    leafletMapInstance.removeLayer(leafletMapInstance.satelliteLayer);
    leafletMapInstance.removeLayer(leafletMapInstance.satelliteRoadsLayer);
    leafletMapInstance.removeLayer(leafletMapInstance.satelliteLabelsLayer);
    leafletMapInstance.streetLayer.addTo(leafletMapInstance);
    mapStyle = "streets";
    leafletMapInstance.getContainer().classList.remove("satellite-mode");
    if (label) {
      label.textContent = "Ver satélite";
    } else if (button) {
      button.textContent = "Ver satélite";
    }
  }
}

function centerMapOnMyLocation() {
  if (!leafletMapInstance) return;
  if (!navigator.geolocation) {
    showToast("Este navegador não oferece localização.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    position => {
      const candidateCoords = [position.coords.latitude, position.coords.longitude];
      if (!isInsideGuarujaBounds(candidateCoords)) {
        mapReferenceCoords = [...DEFAULT_MAP_CENTER];
        leafletMapInstance.flyToBounds(GUARUJA_CORE_BOUNDS_COORDS, {
          padding: [24, 24],
          maxZoom: 13,
          duration: 0.75,
          animate: !prefersReducedMapMotion()
        });
        renderMapPoints();
        showToast("Sua localização atual está fora do Guarujá. O mapa permanece travado no município.");
        return;
      }

      mapReferenceCoords = candidateCoords;
      leafletMapInstance.flyTo(mapReferenceCoords, 15.5, {
        animate: !prefersReducedMapMotion(),
        duration: 0.8,
        easeLinearity: 0.22
      });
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
function scrollAppToTop() {
  const scrollBox = document.getElementById("mainScrollArea");
  if (scrollBox && typeof scrollBox.scrollTo === "function") {
    scrollBox.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (typeof window.scrollTo === "function") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function openAppScreen(screenId) {
  if (!currentUser && screenId !== "mapa") {
    showLoginOverlay();
    showToast("Realize o login para acessar os recursos da plataforma.");
    return;
  }

  if (!currentUser && screenId === "mapa") {
    const overlay = document.getElementById("loginScreenOverlay");
    if (overlay) overlay.classList.add("hidden");
    syncBodyScrollLock();
  }

  if (screenId === "denuncias") {
    closeDenunciaWizard({ scroll: false });
  } else if (screenId === "comunidade") {
    closeComunidadeWizard({ scroll: false });
  }

  currentActiveScreen = screenId;

  document.querySelectorAll(".app-screen").forEach(s => s.classList.remove("active"));
  const target = document.getElementById("screen-" + screenId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-tab").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-tab") === screenId);
  });

  scrollAppToTop();

  if (screenId === "mapa") {
    triggerMapDrawerPeek();
    setTimeout(() => {
      initMobileLeaflet();
      loadMapLocations();
      if (leafletMapInstance) {
        leafletMapInstance.invalidateSize();
        syncGuarujaZoomLimits(leafletMapInstance, { enforceView: true });
      }
    }, 100);
  } else {
    clearMapDrawerPeek();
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
const fontLevels = ["90", "100", "125", "150", "200"];
const fontNames = ["90%", "100%", "125%", "150%", "200%"];

function applyFontScaleByIndex(indexValue) {
  const idx = Math.max(0, Math.min(4, parseInt(indexValue, 10) || 0));
  document.documentElement.setAttribute("data-font", fontLevels[idx]);

  const slider = document.getElementById("fontSlider");
  if (slider) slider.value = String(idx);

  [0, 1, 2, 3, 4].forEach(i => {
    const lbl = document.getElementById("fontLbl-" + i);
    if (lbl) lbl.classList.toggle("active-label", i === idx);
  });

  setStorage("cuidacao_font_idx", String(idx));
}

function stepFontSize(delta) {
  const cur = parseInt(getStorage("cuidacao_font_idx", "1"), 10);
  const current = Number.isNaN(cur) ? 1 : cur;
  let next = current + delta;
  // Ao chegar ao maior tamanho, o próximo A+ retorna ao padrão (100%).
  if (delta > 0 && current >= 4) next = 1;
  if (delta < 0 && current <= 0) next = 1;
  next = Math.max(0, Math.min(4, next));
  applyFontScaleByIndex(next);
  showToast(next === 1 && ((delta > 0 && current >= 4) || (delta < 0 && current <= 0))
    ? "Escala tipográfica restaurada ao normal: 100%"
    : "Escala tipográfica: " + fontNames[next]);
}

function toggleQuickThemeFromLogin() {
  const current = getStorage("cuidacao_theme", "light");
  setAppTheme(current === "dark" ? "light" : "dark");
}

function setAccessibilityOption(name, enabled) {
  const key = `cuidacao_a11y_${name}`;
  setStorage(key, enabled ? "1" : "0");
  document.documentElement.classList.toggle(`a11y-${name}`, Boolean(enabled));
}

function restoreAccessibilityOptions() {
  ["bold", "spacing", "contrast", "controls", "motion"].forEach(name => {
    const enabled = getStorage(`cuidacao_a11y_${name}`, "0") === "1";
    const input = document.getElementById({ bold: "prefBoldText", spacing: "prefReadingSpacing", contrast: "prefHighContrast", controls: "prefLargeControls", motion: "prefReducedMotion" }[name]);
    if (input) input.checked = enabled;
    document.documentElement.classList.toggle(`a11y-${name}`, enabled);
  });
}

let speechReadingChunks = [];
let speechReadingIndex = 0;

function speechReadingAvailable() {
  return "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
}

function speakNextReadingChunk() {
  if (!speechReadingChunks.length || speechReadingIndex >= speechReadingChunks.length) {
    speechReadingChunks = [];
    speechReadingIndex = 0;
    return;
  }

  const utterance = new SpeechSynthesisUtterance(speechReadingChunks[speechReadingIndex]);
  utterance.lang = "pt-BR";
  utterance.rate = 0.95;
  utterance.onend = () => {
    speechReadingIndex += 1;
    speakNextReadingChunk();
  };
  utterance.onerror = event => {
    if (event.error !== "canceled" && event.error !== "interrupted") {
      showToast("Não foi possível continuar a leitura em voz alta.");
    }
  };
  window.speechSynthesis.speak(utterance);
}

function speakPageSelection() {
  if (!speechReadingAvailable()) {
    showToast("A leitura em voz alta não está disponível neste navegador.");
    return;
  }

  const selectedText = window.getSelection?.().toString().trim();
  const pageText = document.querySelector(".app-screen.active")?.innerText || document.body.innerText;
  const text = (selectedText || pageText).replace(/\s+/g, " ").trim().slice(0, 12000);
  if (!text) {
    showToast("Não há texto disponível para leitura.");
    return;
  }

  window.speechSynthesis.cancel();
  // Trechos curtos funcionam melhor em Chrome, Edge, Firefox e celulares.
  speechReadingChunks = text.match(/.{1,220}(?:\s+|$)/g) || [text];
  speechReadingIndex = 0;
  speakNextReadingChunk();
}

function pauseSpeechReading() {
  if (speechReadingAvailable()) window.speechSynthesis.pause();
}

function resumeSpeechReading() {
  if (speechReadingAvailable()) window.speechSynthesis.resume();
}

function stopSpeechReading() {
  if (speechReadingAvailable()) window.speechSynthesis.cancel();
  speechReadingChunks = [];
  speechReadingIndex = 0;
}

function handleProfilePhotoChange(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 5 * 1024 * 1024) {
    showToast("Escolha uma imagem JPG, PNG ou WebP de até 5 MB.");
    event.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = async () => {
    setStorage("cuidacao_profile_photo", reader.result);
    applyProfilePhoto(reader.result);
    if (currentUser) {
      try {
        const form = new FormData();
        form.append("photo", file, file.name);
        const result = await apiRequest("/api/v1/auth/avatar", { method: "POST", body: form });
        if (result.avatarUrl) {
          currentUser.avatarUrl = result.avatarUrl;
          const separator = result.avatarUrl.includes("?") ? "&" : "?";
          applyProfilePhoto(`${result.avatarUrl}${separator}t=${Date.now()}`);
        }
        showToast("Foto do perfil atualizada.");
      } catch (error) {
        showToast(`Foto salva localmente: ${error.message}`);
      }
    } else {
      showToast("Foto do perfil atualizada neste dispositivo.");
    }
  };
  reader.readAsDataURL(file);
}

function applyProfilePhoto(src) {
  if (!src) return;
  ["headerUserAvatar", "settingsUserAvatar"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = "";
      el.style.backgroundImage = `url("${src}")`;
      el.classList.add("has-profile-photo");
    }
  });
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
  syncBodyScrollLock();
}

function closeNotificationsSheet() {
  document.getElementById("notificationsSheet").classList.remove("open");
  syncBodyScrollLock();
}

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const imageLightbox = document.getElementById("imageLightbox");
  if (imageLightbox && imageLightbox.classList.contains("open")) {
    closeImageLightbox();
    return;
  }
  const newsSheet = document.getElementById("newsDetailSheet");
  if (newsSheet && newsSheet.classList.contains("open")) {
    closeNewsDetailSheet();
    return;
  }
  const notifSheet = document.getElementById("notificationsSheet");
  if (notifSheet && notifSheet.classList.contains("open")) {
    closeNotificationsSheet();
    return;
  }
  if (mapDrawerPinned) {
    unpinAndCloseMapDrawer();
  }
});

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
  restoreAccessibilityOptions();
  applyProfilePhoto(getStorage("cuidacao_profile_photo", ""));

  initMapPanel();
  initHorizontalMapFilterScroll();
  syncUserInterfaceWithSession();
  updateNotificationBadge();
  renderNotificationsList();
  renderMedicamentosList();
  window.addEventListener("scroll", handleMedicamentosScroll, { passive: true });
  document.getElementById("mainScrollArea")?.addEventListener("scroll", handleMedicamentosScroll, { passive: true });
  renderNewsCards();
  selectDenunciaType("ambiental");
  showDenunciaStep(1);
  showComunidadeStep(1);
  closeDenunciaWizard({ scroll: false });
  closeComunidadeWizard({ scroll: false });
  renderDenunciasHistory();
  renderCommunityFeed();
  setupCharacterCounters();
  loadMapLocations();
  initializeUserSession();
  loadHealthContent();
  loadLiveHealthNews(false);
  setInterval(() => loadLiveHealthNews(false), 5 * 60 * 1000);
});
