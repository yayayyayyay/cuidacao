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

const palavrasProibidasExatas = [
  "cu", "fdp", "pqp", "vsf", "vtnc", "tnc", "pnc", "kct", "krl", "krlh", "bct",
  "puta", "puto", "putas", "putos", "foda", "fodase", "foder", "foderam", "fodido", "fodida",
  "fuder", "fudido", "fudida", "bosta", "bostas", "merda", "merdas", "porra", "porras",
  "carai", "karai", "caralho", "karalho", "cacete", "kacete", "buceta", "boceta",
  "xoxota", "xereca", "xota", "boquete", "punheta", "siririca", "piroca", "pinto",
  "cuzao", "cuzinho", "cuzona", "arrombado", "arrombada", "viado", "viadinho",
  "bicha", "sapatao", "traveco", "corno", "corna", "cornudo", "vadia", "vadias",
  "piranha", "piranhas", "vagabundo", "vagabunda", "prostituta", "rameira", "biscate",
  "desgracado", "desgracada", "desgraca", "miseravel", "otario", "otaria", "babaca",
  "idiota", "idiotas", "imbecil", "imbecis", "escroto", "escrota", "retardado", "retardada",
  "mongoloide", "canalha", "pilantra", "safado", "safada", "cagao", "cagar",
  "nojento", "nojenta", "maldito", "maldita", "estupido", "estupida", "cretino", "cretina",
  "trouxa"
];

const expressoesProibidas = [
  "filho da puta", "filha da puta", "filhos da puta", "vai tomar no cu", "tomar no cu",
  "vai se foder", "vai se fuder", "pau no cu", "enfia no cu", "vai a merda",
  "vai pra puta", "casa do caralho", "vai pro inferno", "cala a boca", "calaboca",
  "lixo humano", "bando de lixo", "arrombad", "caralh", "karalh", "bucet", "bocet",
  "desgracad", "vagabund", "prostitut", "boquet", "punhet", "siriric", "xoxot", "xerec",
  "piroc", "fodid", "fudid", "cuzao", "cuzinh", "cuzon", "viadinh", "retardad", "mongoloid"
];

const palavrasProibidas = [...palavrasProibidasExatas];

function normalizarTextoModeracao(texto) {
  if (!texto) return "";
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[@4]/g, "a")
    .replace(/3/g, "e")
    .replace(/[1!|]/g, "i")
    .replace(/0/g, "o")
    .replace(/[$5]/g, "s")
    .replace(/7/g, "t")
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function colapsarRepeticoes(str) {
  return str.replace(/([a-z])\1{2,}/g, "$1$1");
}

function colapsarRepeticoesSimples(str) {
  return str.replace(/([a-z])\1+/g, "$1");
}

const palavrasProibidasSimplesSet = new Set(
  palavrasProibidasExatas.map(w => colapsarRepeticoesSimples(w))
);

const radicaisSemEspaco = [
  "arrombad", "caralh", "karalh", "bucet", "bocet", "desgracad", "vagabund",
  "prostitut", "boquet", "punhet", "siriric", "xoxot", "xerec", "piroc",
  "fodid", "fudid", "cuzao", "cuzinh", "cuzon", "viadinh", "retardad",
  "mongoloid", "porra", "merda", "cacete", "bosta", "piranha", "escroto",
  "escrota", "otario", "otaria", "babaca", "idiota", "imbecil", "canalha",
  "pilantra", "biscate", "rameira", "traveco", "sapatao", "filhodaputa",
  "filhadaputa", "vaitomarnocu", "vaisefoder", "vaisefuder", "paunocu",
  "enfianocu", "vaiamerda", "casadocaralho"
];

const radicaisSemEspacoSimples = radicaisSemEspaco.map(r => colapsarRepeticoesSimples(r));

function contemLinguagemInadequada(texto) {
  if (!texto) return false;
  const limpo = normalizarTextoModeracao(texto);
  if (!limpo) return false;

  // 1) Checagem sem NENHUM espaço para bloquear quebras no meio da palavra (ex: "arrom bada", "ca ralho", "mer da")
  const semEspacos = limpo.replace(/\s+/g, "");
  const semEspacosSimples = colapsarRepeticoesSimples(semEspacos);
  for (let i = 0; i < radicaisSemEspaco.length; i++) {
    if (semEspacos.includes(radicaisSemEspaco[i]) || semEspacosSimples.includes(radicaisSemEspacoSimples[i])) {
      return true;
    }
  }

  const versoes = [
    limpo,
    colapsarRepeticoes(limpo),
    colapsarRepeticoesSimples(limpo)
  ];

  // 2) Checagem de letras separadas (ex: "p o r r a", "f.d.p")
  const tokensOriginais = limpo.split(" ");
  let compactado = "";
  let sequenciaCurta = "";
  for (const tk of tokensOriginais) {
    if (tk.length === 1) {
      sequenciaCurta += tk;
    } else {
      if (sequenciaCurta.length >= 2) compactado += " " + sequenciaCurta;
      sequenciaCurta = "";
      compactado += " " + tk;
    }
  }
  if (sequenciaCurta.length >= 2) compactado += " " + sequenciaCurta;
  compactado = compactado.trim();
  if (compactado && compactado !== limpo) {
    versoes.push(compactado, colapsarRepeticoes(compactado), colapsarRepeticoesSimples(compactado));
  }

  // 3) Checagem de palavras divididas em 2 ou 3 partes adjacentes (ex: "pu ta", "vi ado", "fo da", "va dia")
  for (let i = 0; i < tokensOriginais.length; i++) {
    for (let len = 2; len <= 3 && i + len <= tokensOriginais.length; len++) {
      const partes = tokensOriginais.slice(i, i + len);
      if (partes.every(pt => pt.length <= 5)) {
        const unido = partes.join("");
        if (unido.length >= 3 && (palavrasProibidasExatas.includes(unido) || palavrasProibidasSimplesSet.has(colapsarRepeticoesSimples(unido)))) {
          return true;
        }
      }
    }
  }

  for (const v of versoes) {
    const palavras = v.split(" ");
    for (const palavra of palavras) {
      if (palavrasProibidasExatas.includes(palavra) || palavrasProibidasSimplesSet.has(colapsarRepeticoesSimples(palavra))) return true;
    }
    for (const exp of expressoesProibidas) {
      if (v.includes(exp)) return true;
    }
  }
  return false;
}

function censurarTexto(texto) {
  if (!texto) return "";
  return String(texto).replace(/[A-Za-zÀ-ÿ0-9@$!|]+/g, token =>
    contemLinguagemInadequada(token) ? "***" : token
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

const MED_CATEGORY_LABELS = {
  pressao: "Hipertensão",
  diabetes: "Diabetes",
  antibiotico: "Antibiótico",
  dor: "Dor e Febre"
};

let currentMedCat = "todos";
let currentMedQuery = "";
const expandedMedIds = new Set();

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

  container.innerHTML = filtered.map(med => {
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
              <button type="button" class="pill-btn" onclick="openHealthUnitsOnMap()">
                ${ICONS.pin}
                <span>Ver unidades no mapa</span>
              </button>
            </div>
          </div>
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

  if (!mapLocationsLoaded) {
    container.innerHTML = `
      <div class="app-card empty-state-card" style="text-align:center; padding:18px 12px;">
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
    const shortAddr = summarizePharmacyAddress(fp.address);
    const status = getMapLocationStatus(fp.openingHours);
    const services = Array.isArray(fp.services) ? fp.services.slice(0, 4) : [];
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
                <span>${escapeHtml(fp.address || "Endereço não informado")}</span>
              </div>
              <div class="med-row">
                <strong>Horário:</strong>
                <span class="${status.open ? "fp-status-open" : ""}">${escapeHtml(status.text)}</span>
              </div>
              ${services.length > 0 ? `
                <div class="med-row">
                  <strong>Serviços:</strong>
                  <span>${escapeHtml(services.join(" • "))}</span>
                </div>
              ` : ""}
            </div>

            <div class="med-actions-bar">
              <span class="fp-demo-note">Cadastro demonstrativo — confirme com a unidade</span>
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
let newsData = [
  {
    "id": 5000,
    "tag": "SAÚDE",
    "title": "Canetas podem ajudar a controlar ganho de peso causado por antipsicótico",
    "date": "01 Dez 2026 • 05:00",
    "desc": "Canetas emagrecedoras podem controlar ganho de peso por antipsicóticos, mas o tema ainda divide opiniões de especialistas",
    "img": "https://images.metroimg.com/2026/10/canetas-emagrecedoras-retratutide-ozempic-glp1.jpg",
    "fullText": "Os antipsicóticos são uma classe de medicamentos que atuam no sistema nervoso central para diminuir ou controlar sintomas de psicose, incluindo delírios, alucinações e pensamentos desorganizados. Entre os efeitos colaterais que os pacientes podem apresentar está o aumento de peso. É justamente contra esse efeito que as canetas emagrecedoras podem atuar como tratamento complementar à terapia psiquiátrica e evitar o abandono da abordagem terapêutica. Porém, o tema ainda divide as opiniões de especialistas, pois há poucos estudos sobre o tema. “Alguns antidepressivos, antipsicóticos e estabilizadores do humor podem provocar alterações metabólicas, aumento do apetite e ganho de peso. Medicamentos como a semaglutida e a tirzepatida podem atuar sobre os mecanismos cerebrais de fome e saciedade, além de favorecerem o controle glicêmico, melhorando a saúde metabólica e contribuindo para a adesão ao tratamento psiquiátrico ”, explica o psiquiatra Oswaldo Petermann Neto, que atua na plataforma digital Doctoralia. Por outro lado, apesar de cumprirem um papel importante na adesão ao tratamento, o psiquiatra Ervin Cotrik, da Associação Brasileira de Psiquiatria (ABP), avalia que ainda é necessário ter cautela na inclusão das canetas emagrecedoras como tratamento complementar. “Ainda precisamos de mais estudos que comprovem sua segurança e eficácia especificamente em pessoas com transtornos psiquiátricos”, considera o médico. Quando as canetas não são recomendadas ou exigem cautela Mesmo que antipsicóticos provoquem aumento de peso, não é todo paciente que tem recomendação para utilizar as canetas emagrecedoras. Os medicamentos agonistas de GLP-1 não são recomendados na gestação e na amamentação, nem para indivíduos com histórico pessoal ou familiar de carcinoma medular de tireoide ou de neoplasia endócrina múltipla tipo 2, ou para pessoas com histórico de pancreatite, esvaziamento lento do estômago, doença na vesícula ou doença grave nos rins ou fígado. Quanto à relação direta entre as canetas e algum medicamento psiquiátrico, destaca-se o uso conjunto com a clozapina, um antipsicótico indicado para casos de esquizofrenia que não responderam a outros tratamentos. Um estudo recente, publicado em novembro, na revista The Lancet Psychiatry , conduzido por Cotrik e pelo psiquiatra Antônio Geraldo da Silva, presidente da ABP, apontou que o uso em conjunto de clozapina e canetas emagrecedoras pode aumentar o risco gastrointestinal ligado à associação dos dois medicamentos. “A clozapina, por si só, pode deixar o intestino muito mais lento. Como os agonistas do receptor de GLP-1 também retardam o esvaziamento do estômago e podem alterar o trânsito intestinal, a combinação exige cautela e acompanhamento ativo do funcionamento do intestino, pelo risco potencial de prisão de ventre grave, paralisia do intestino e até obstrução”, explica Cotrik. O especialista ainda afirma que o efeito precisa ser medido por outros estudos, mas que os resultados apontam que deve haver prudência no uso associado da clozapina com as canetas emagrecedoras. As canetas podem trazer um benefício extra ao tratamento psiquiátrico? Os membros da ABP reforçam que a relação entre as canetas emagrecedoras e o uso de medicamentos psiquiátricos ainda é uma área de pesquisa recente , porém que tem crescido rapidamente. Por conta disso, as evidências ainda são consideradas insuficientes para tornar os medicamentos agonistas de GLP-1 uma solução complementar capaz de potencializar o tratamento psiquiátrico. Entre as preocupações dos especialistas está a de que a utilização desses medicamentos possa desencadear e agravar transtornos alimentares restritivos, como a anorexia nervosa. “Por isso, o histórico alimentar deve ser avaliado antes da prescrição. Ainda precisamos de mais estudos em pessoas com transtornos psiquiátricos”, avalia o presidente da ABP.",
    "link": "https://www.metropoles.com/saude/canetas-podem-ajudar-a-controlar-ganho-de-peso-causado-por-antipsicotico"
  },
  {
    "id": 5001,
    "tag": "SAÚDE",
    "title": "Informações no rótulo ajudam a identificar produtos sem registro na Anvisa",
    "date": "01 Dez 2026 • 05:00",
    "desc": "Consumidores devem observar as informações obrigatórias nas embalagens e consultar a regularidade dos itens antes da compra",
    "img": "https://images.metroimg.com/2026/12/olhar-rotulos-produtos-metropoles.jpg",
    "fullText": "Comprar um cosmético ou produto de limpeza exige atenção a informações que vão além da marca e do preço. Itens sem controle sanitário podem ter substâncias em concentrações diferentes das declaradas, conter contaminantes e causar problemas de saúde. Para evitar riscos, o consumidor deve conferir se o produto está regularizado na Agência Nacional de Vigilância Sanitária ( Anvisa ). Uma das formas de conferir a situação do produto é olhar o rótulo . Cosméticos, detergentes, desinfetantes e alvejantes devem trazer um número de regularização, que pode corresponder ao registro ou à notificação na Anvisa. O que conferir no rótulo antes de comprar O rótulo é uma das principais ferramentas para verificar a regularidade do produto e identificar quem responde por sua fabricação ou importação. Segundo Bruno Rios, gerente de Cosméticos e Saneantes da Anvisa, as informações devem estar em português, ser legíveis e permanecer fixadas na embalagem. Entre os dados obrigatórios estão o nome e a finalidade do produto, o número de regularização na Anvisa, a razão social, o CNPJ, o endereço e o telefone do Serviço de Atendimento ao Consumidor (SAC) do fabricante ou importador. A embalagem também deve informar a composição, o lote, a data de fabricação, o prazo de validade, o modo de uso, os cuidados necessários, as advertências e as orientações de primeiros socorros. Nos produtos de limpeza, o rótulo deve indicar ainda o teor do princípio ativo. No caso dos itens importados, é obrigatória uma etiqueta complementar em português com os dados do importador legal e o número de regularização. Leia também Saúde Médicos alertam que uso de cosméticos falsos pode causar danos à saúde Brasil Anvisa apreende lotes de medicamentos contra câncer falsos; veja quais Saúde Anvisa proíbe produtos com tirzepatida e retatrutida sem registro Saúde Anvisa proíbe dois tira-manchas à base de percarbonato. Veja marcas Rios orienta que o consumidor confira essas informações e consulte o número no portal da Anvisa . A compra deve ser feita em estabelecimentos regulares, com emissão de nota fiscal. Produtos sem rótulo ou lacre, vendidos a granel ou fracionados, como em galões sem identificação ou garrafas PET reaproveitadas, devem ser evitados . Esse tipo de comercialização não é permitido . Também é preciso desconfiar de embalagens com rótulos caseiros ou mal impressos, sem CNPJ ou com apenas um número de WhatsApp ou perfil em rede social como contato. Outros sinais de alerta são a ausência de etiqueta em português em produtos importados, promessas de cura ou efeitos milagrosos e preços muito abaixo dos praticados no mercado. Como consultar produtos irregulares e fazer denúncias Para verificar se um produto foi proibido, suspenso ou retirado do mercado, o consumidor pode acessar o Portal de Consultas da Anvisa, entrar na área de Empresas, Fiscalização e Monitoramento de Produtos e selecionar Produtos Irregulares. As decisões sobre produtos irregulares também podem ser consultadas na página de Fiscalização e Monitoramento da agência. Denúncias sobre a venda desses produtos em mercados, feiras, lojas ou por vendedores ambulantes devem ser encaminhadas à Vigilância Sanitária do município ou do estado. Também é possível registrar denúncias diretamente à Anvisa pelo telefone 0800 642 9782 , pelos canais de atendimento no site da agência ou pela plataforma Fala.BR , selecionando a opção “Denúncia”. Para ajudar na investigação, é importante informar o nome do produto, enviar fotos do rótulo e indicar o local onde ele está sendo vendido. Produtos irregulares podem causar intoxicações A falta de controle sanitário na fabricação pode fazer com que um produto tenha composição diferente da informada no rótulo , concentração inadequada de substâncias ou contaminantes. Isso compromete a segurança e, em alguns casos, a eficácia do item. Segundo Leslie Corrêa, especialista em toxicologia regulatória do GETox Regulatório da Sociedade Brasileira de Toxicologia (SBTox), produtos adulterados ou fabricados sem controle sanitário podem provocar irritações, dermatites de contato, queimaduras químicas, lesões oculares, problemas respiratórios e intoxicações. A gravidade depende das substâncias presentes, da quantidade e do tempo de exposição. “Os produtos de limpeza clandestinos ou sem procedência conhecida podem expor o consumidor a riscos por meio da inalação de vapores, do contato com a pele e os olhos ou da ingestão acidental. Além dos riscos à saúde, esses itens podem não ter a eficácia de limpeza ou desinfecção anunciada”, explica a pesquisadora. Cosméticos podem provocar alergias e queimaduras O dermatologista Rafael Parisi, do Hospital Brasília, destaca que entre as reações mais comuns provocadas por cosméticos está a dermatite de contato, uma inflamação da pele que pode ocorrer por irritação ou alergia. Os sintomas incluem ardor, coceira, vermelhidão, inchaço e descamação. As mãos, o rosto, as pálpebras e o couro cabeludo estão entre as regiões mais afetadas. A reação, porém, nem sempre aparece no local onde o produto foi aplicado. “Uma tintura de cabelo, por exemplo, pode provocar coceira nas orelhas e inchaço nas pálpebras”, diz o médico. O especialista orienta interromper o uso se houver ardor intenso durante a aplicação. Reações alérgicas também podem surgir horas ou dias depois, com coceira, inchaço e descamação. Se os sintomas persistirem ou piorarem mesmo após a suspensão do produto, é necessário procurar avaliação médica. Dor forte, bolhas, feridas extensas, dor nos olhos ou visão embaçada exigem atendimento de urgência. Dificuldade para respirar, sensação de garganta fechando ou inchaço da língua são sinais de emergência. Nesses casos, é preciso acionar o Serviço de Atendimento Móvel de Urgência (Samu), pelo telefone 192. O que fazer em caso de contato ou intoxicação Em caso de exposição acidental, interrompa o contato com o produto. Se houver inalação, leve a pessoa para um local aberto e ventilado. No contato com a pele ou os olhos, lave a região com água corrente em abundância. Se houver ingestão, não provoque vômito nem tente neutralizar a substância. O Disque-Intoxicação atende gratuitamente, 24 horas por dia, pelo telefone 0800 722 6001. Sempre que possível, preserve a embalagem ou o rótulo para ajudar na identificação do produto.",
    "link": "https://www.metropoles.com/saude/informacoes-no-rotulo-ajudam-a-identificar-produtos-sem-registro-na-anvisa"
  },
  {
    "id": 5002,
    "tag": "SAÚDE",
    "title": "Saúde do coração: segredo não é só cortar carboidratos e gorduras",
    "date": "30 Nov 2026 • 18:59",
    "desc": "Estudo com quase 200 mil pessoas acompanhadas por 30 anos associa dietas de melhor qualidade a menor risco de doença coronariana",
    "img": "https://images.metroimg.com/2026/05/alimentacao-saudavel.jpg",
    "fullText": "A saúde do coração depende mais da qualidade dos alimentos consumidos do que simplesmente da quantidade de carboidratos ou gorduras na dieta . É o que indica um estudo liderado por pesquisadores da Universidade Harvard, nos Estados Unidos, que acompanhou quase 200 mil pessoas por cerca de 30 anos. O trabalho, publicado em fevereiro no Journal of the American College of Cardiology , identificou que pessoas que seguiam dietas com baixo teor de carboidratos ou de gordura, mas priorizavam alimentos de boa qualidade, apresentavam menor risco de desenvolver doença arterial coronariana, uma das principais causas de infarto . A diferença estava nos alimentos escolhidos. Dietas com maior presença de vegetais, frutas, grãos integrais e gorduras saudáveis foram associadas a melhores indicadores cardiovasculares. Já dietas com mais produtos processados e proteínas ou gorduras de origem animal não apresentaram os mesmos benefícios. “Não se trata simplesmente de cortar carboidratos ou gorduras, mas sim da qualidade dos alimentos que as pessoas escolhem para compor essas dietas”, afirma Zhiyuan Wu, epidemiologista de Harvard e líder da pesquisa. Qualidade da alimentação faz diferença Os pesquisadores observaram que participantes que mantinham dietas de melhor qualidade apresentavam níveis mais altos de HDL, conhecido como colesterol bom, e níveis mais baixos de gorduras no sangue e de marcadores inflamatórios. Esses participantes também tiveram menor risco de desenvolver doença arterial coronariana em comparação com pessoas que seguiam dietas com menor qualidade nutricional. Leia também Saúde Alimentação saudável e menos açúcar podem reduzir o risco de demência Vida & Estilo Alimentação saudável: comer bem custa menos do que você pode imaginar Saúde Alimentação saudável ajuda no combate à calvície. Veja melhores opções Saúde Nutrólogo ensina como adotar uma alimentação saudável em 2026 Os resultados foram semelhantes tanto entre aqueles que adotavam uma alimentação com baixo teor de carboidratos quanto entre os que priorizavam a redução de gorduras. Isso indica que não é necessário excluir completamente um desses grupos de nutrientes para cuidar do coração. “Focar apenas na composição nutricional, e não na qualidade dos alimentos, pode não trazer benefícios para a saúde”, destaca Wu. Estudo acompanhou participantes por décadas A pesquisa reuniu dados de quase 200 mil homens e mulheres dos Estados Unidos, acompanhados por aproximadamente 30 anos. Ao todo, o período de observação correspondeu a mais de 5,2 milhões de pessoas-ano. Os resultados, porém, têm limitações. As informações sobre alimentação foram fornecidas pelos próprios participantes, que eram profissionais da área da saúde. Por isso, podem ter maior conhecimento sobre hábitos saudáveis e acesso a cuidados médicos do que a população em geral. A conclusão dos autores é que uma alimentação com vegetais, frutas, grãos integrais e gorduras saudáveis pode favorecer a saúde cardiovascular, independentemente de a pessoa optar por reduzir carboidratos ou gorduras.",
    "link": "https://www.metropoles.com/saude/saude-do-coracao-segredo-nao-esta-em-cortar-carboidratos-e-gorduras"
  },
  {
    "id": 5003,
    "tag": "SAÚDE",
    "title": "Combinação de exercício e melatonina pode prevenir perda óssea na menopausa",
    "date": "30 Nov 2026 • 14:55",
    "desc": "Estudo da UFSCar mostrou que a associação aumentou a concentração de cálcio e a resistência dos ossos em animais após 12 semanas",
    "img": "https://images.metroimg.com/2026/11/mulher-fazendo-natacao.jpg",
    "fullText": "A combinação de atividade física e melatonina pode ajudar a proteger os ossos contra a perda de massa óssea associada à menopausa . A conclusão é de um estudo da Universidade Federal de São Carlos (UFSCar), publicado em abril na revista Hormone and Metabolic Research. Nos experimentos, feitos com ratas, a associação das duas intervenções aumentou a concentração de minerais nos ossos e melhorou a resistência a fraturas. A perda de estrogênio durante a menopausa favorece a redução da massa óssea e aumenta o risco de osteoporose. Para investigar formas de reduzir esse processo, os pesquisadores avaliaram os efeitos da prática de exercícios e da administração de melatonina , hormônio conhecido por regular o ciclo do sono e que também pode participar da formação do tecido ósseo. “O exercício físico já é reconhecido por estimular o fortalecimento dos ossos por meio da contração muscular, enquanto cada vez mais estudos demonstram que a melatonina também pode favorecer a formação do tecido ósseo”, explica Wladimir Rafael Beck, pesquisador da UFSCar e coautor do estudo, à Fapesp. Como foi feito o experimento A equipe utilizou 40 ratas e simulou a menopausa por meio da retirada dos ovários, procedimento que interrompe a produção de estrogênio. Depois, os animais foram divididos em quatro grupos. Um não recebeu intervenção, outro recebeu melatonina, um terceiro praticou exercícios e o último combinou as duas estratégias. Os treinos consistiram em sessões de natação de 30 minutos, cinco vezes por semana, durante 12 semanas. Já a melatonina foi administrada diariamente, em uma dose de 10 miligramas por quilo de peso corporal. Ao fim do período, os pesquisadores analisaram o fêmur dos animais para medir a concentração de cálcio e fósforo e avaliar a resistência do tecido ósseo. Leia também Saúde Mulher descobre câncer após confundir menstruação intensa com perimenopausa Pouca vergonha Secura vaginal não é sintoma exclusivo da menopausa, destaca ginecologista Claudia Meireles Ginecologista revela se existem estratégias para retardar a menopausa Pouca vergonha Medo de fazer sexo durante a menopausa pode desencadear quadro de ansiedade Ossos ficaram mais resistentes As ratas que receberam melatonina e fizeram exercícios apresentaram concentração de cálcio no fêmur quase 60% maior do que as do grupo que não recebeu nenhuma intervenção . Nos testes de resistência, os ossos desse grupo suportaram uma carga de ruptura de aproximadamente 200 newtons, enquanto os do grupo de controle suportaram cerca de 150 newtons. “Os principais resultados indicam que os parâmetros que mais responderam à associação de ambas as intervenções foram o aumento da concentração de cálcio e fósforo no fêmur, bem como a capacidade de suportar carga máxima e a rigidez”, afirma Taciane Pejon, primeira autora do estudo e doutoranda na UFSCa. Mais estudos são necessários Apesar dos resultados, os pesquisadores ressaltam que os testes foram feitos em animais. Ainda são necessários estudos para avaliar se a combinação apresenta os mesmos benefícios em mulheres e se é segura para uso. Taciane também chama a atenção para a dose de melatonina utilizada. “Por se tratar de um hormônio, a transferência dessa dose para a clínica precisaria ser mais bem investigada, especialmente em contexto crônico, garantindo segurança em relação aos possíveis efeitos adversos”, afirma. Portanto, os resultados não significam que mulheres na menopausa devam começar a tomar melatonina para proteger os ossos. A pesquisa ainda está em uma etapa experimental.",
    "link": "https://www.metropoles.com/saude/combinacao-de-exercicio-e-melatonina-pode-prevenir-perda-ossea-na-menopausa"
  },
  {
    "id": 5004,
    "tag": "SAÚDE",
    "title": "Novo medicamento para tratamento de câncer de pulmão é aprovado pela Anvisa",
    "date": "30 Nov 2026 • 12:56",
    "desc": "Anvisa aprova registro de medicamento da Bayer para câncer de pulmão, mas indicação de uso no Brasil não foi detalhada",
    "img": "https://images.metroimg.com/2026/06/pulmao.jpg",
    "fullText": "A Agência Nacional de Vigilância Sanitária ( Anvisa ) aprovou o registro do Hyrnuo, medicamento da farmacêutica Bayer indicado para o tratamento de câncer de pulmão . O produto tem como princípio ativo o sevabertinibe e teve a autorização publicada no Diário Oficial da União (DOU) nesta segunda-feira (30/11). O registro, no entanto, não detalha quais pacientes poderão receber o medicamento no Brasil. Nos Estados Unidos, a agência reguladora (FDA) autorizou o uso do sevabertinibe para adultos com câncer de pulmão de não pequenas células não escamoso, localmente avançado ou metastático, com alterações específicas no gene HER2. Leia também Saúde Anvisa aprova novas canetas de semaglutida e liraglutida no Brasil Saúde Anvisa recolhe sete suplementos da Muwiz e proíbe fibra capilar Fortem Saúde Anvisa proíbe produtos com tirzepatida e retatrutida sem registro Saúde Anvisa proíbe anabolizantes e suplementos e apreende 3 medicamentos A primeira autorização da FDA foi concedida em novembro de 2025 e contemplava pacientes que já haviam passado por tratamento sistêmico. Em setembro de 2026, a agência estendeu o uso para pessoas que ainda não tinham recebido esse tipo de terapia. A indicação considera alterações no domínio da tirosina quinase do gene HER2, identificadas por meio de teste autorizado pelo órgão norte-americano.",
    "link": "https://www.metropoles.com/saude/novo-medicamento-para-tratamento-de-cancer-de-pulmao-e-aprovado-pela-anvisa"
  },
  {
    "id": 5005,
    "tag": "SAÚDE",
    "title": "Anvisa aprova novas canetas de semaglutida e liraglutida no Brasil",
    "date": "30 Nov 2026 • 12:33",
    "desc": "Novas autorizações incluem substâncias usadas contra diabetes tipo 2 e obesidade, mas preços e datas de lançamento não foram divulgados",
    "img": "https://images.metroimg.com/2026/08/canetas-emagrecedoras.jpg",
    "fullText": "A Agência Nacional de Vigilância Sanitária ( Anvisa ) aprovou o registro de duas novas canetas injetáveis à base de semaglutida e liraglutida, substâncias utilizadas em medicamentos para o tratamento de diabetes tipo 2 e obesidade. Os produtos autorizados são o Moduclick, da farmacêutica Althaia, e o Conlira, da Farma Vision. As aprovações foram publicadas no Diário Oficial da União (DOU) nesta segunda-feira (30/11). Os dois medicamentos pertencem à classe dos agonistas do receptor de GLP-1 , que imitam a ação de um hormônio produzido pelo intestino e participam do controle da glicose e do apetite. Quais são as canetas aprovadas? O Moduclick tem semaglutida como princípio ativo e foi registrado pela Althaia S.A. Indústria Farmacêutica. Já o Conlira contém liraglutida e teve o registro concedido à Farma Vision Importação e Exportação de Medicamentos. As duas substâncias já são utilizadas em medicamentos comercializados no Brasil. A semaglutida está presente em produtos como Ozempic e Wegovy , enquanto a liraglutida é o princípio ativo de Saxenda e Victoza. Leia também Saúde Anvisa recolhe sete suplementos da Muwiz e proíbe fibra capilar Fortem Saúde Anvisa proíbe produtos com tirzepatida e retatrutida sem registro Saúde Anvisa proíbe anabolizantes e suplementos e apreende 3 medicamentos Saúde Anvisa aprova novo medicamento para tratar câncer de mama HER2-positivo Apesar de pertencerem à mesma classe, os medicamentos podem ter indicações e esquemas de tratamento diferentes. A aprovação de um produto para diabetes, por exemplo, não significa que ele também esteja autorizado para tratar obesidade. Como funcionam as substâncias? A semaglutida e a liraglutida imitam a ação do GLP-1, hormônio liberado pelo intestino após a alimentação. Ele participa da regulação da glicose no sangue e da sensação de saciedade. Os medicamentos dessa classe estimulam a liberação de insulina quando os níveis de açúcar estão elevados, retardam o esvaziamento do estômago e atuam em regiões do cérebro relacionadas ao apetite. Uma diferença entre as duas substâncias é a frequência de aplicação. A liraglutida costuma ser administrada diariamente, enquanto a semaglutida injetável é aplicada uma vez por semana. Quando chegam às farmácias? Apesar da aprovação da Anvisa, as datas de lançamento e os preços de comercialização do Moduclick e do Conlira ainda não foram informados.",
    "link": "https://www.metropoles.com/saude/anvisa-aprova-novas-canetas-de-semaglutida-e-liraglutida-no-brasil"
  },
  {
    "id": 5006,
    "tag": "SAÚDE",
    "title": "“Emocionado”: pesquisador ganha prêmio do Capes com tese sobre Alzheimer",
    "date": "30 Nov 2026 • 05:00",
    "desc": "O Grande Prêmio Capes de Tese 2026, é uma das principais distinções acadêmicas do Brasil e premia as melhores de doutorado no país",
    "img": "https://images.metroimg.com/2026/11/pesquisador-premio-alzheimer.jpeg",
    "fullText": "O médico e biomédico João Pedro Ferrari Souza foi o vencedor do Grande Prêmio Capes de Tese 2026, uma das principais distinções acadêmicas do Brasil. Doutor pela Universidade Federal do Rio Grande do Sul (UFRGS), Souza venceu na categoria de Ciências Biológicas, da Saúde e Agrárias com uma tese que investigou os impactos dos processos inflamatórios, fatores genéticos e riscos vasculares para a progressão do Alzheimer. Criado em 2005, o prêmio é a maior honraria concedida pela Coordenação de Aperfeiçoamento de Pessoal de Nível Superior (Capes) às teses de conclusão de doutorado do Brasil. A Capes é vinculada ao Ministério da Educação (MEC). Segundo a Capes, entre os critérios para levar a honraria estão originalidade do trabalho, relevância para o desenvolvimento científico, tecnológico, cultural, social e de inovação e o valor agregado pelo sistema educacional ao candidato. “Confesso que, quando recebi a notícia do prêmio, fiquei muito emocionado. Foi algo que mexeu bastante comigo, afinal, esse é o maior reconhecimento que temos no país para uma tese de doutorado. Acredito que esse prêmio é, acima de tudo, uma celebração da ciência brasileira”, diz o vencedor em entrevista ao Metrópoles . Segundo Souza, as descobertas do trabalho ajudarão, de forma significativa, a melhorar o entendimento sobre o Alzheimer para, quem sabe, um dia criar novas formas de prevenção à doença ou até cura. “Ainda falta muito nessa luta, mas acredito que o prêmio também demonstra uma validação de que estamos no caminho certo. Creio que é possível vencer o Alzheimer, e a ciência é o único caminho para que isso seja possível”, ressalta o pesquisador, que recebeu a honraria em 12 de novembro. Como é a tese sobre Alzheimer feita pelo cientista O objetivo do trabalho era analisar a contribuição de três fatores determinantes para a progressão da doença: a inflamação do cérebro – também chamada de neuroinflamação –, os fatores genéticos e as condições cardiovasculares. De acordo com o pesquisador, os resultados ajudariam a responder à pergunta central do estudo: “Por que duas pessoas com características semelhantes podem apresentar trajetórias tão diferentes na progressão do Alzheimer?” Inicialmente, o pesquisador focou em dois tipos de células: os astrócitos, que ajudam os neurônios e mantêm o funcionamento do cérebro, e as micróglias, que atuam na defesa imunológica do sistema nervoso central. Ao investigar biomarcadores em pacientes com Alzheimer, Souza descobriu que alterações associadas aos astrócitos favorecem o desenvolvimento da doença . O achado demonstra que a causa e a progressão da condição vão além do acúmulo da proteína beta-amiloide no cérebro , apontado por muito tempo como um dos principais fatores para o desenvolvimento do Alzheimer. Estudos anteriores feitos com animais já mostravam que os astrócitos e as micróglias se comunicam e a última poderia fazer o primeiro reagir, caso fosse necessário. No estudo de Souza, foi encontrado o mesmo mecanismo, mostrando o papel importante das células na progressão do quadro. Também foi descoberto no trabalho que o APOEε4, uma variante genética que eleva o risco do Alzheimer, está ligado à ativação das micróglias, além de potencializar os efeitos do acúmulo da proteína tau nas áreas afetadas pela doença . Segundo o estudo, isso ajuda a explicar parte do porquê as pessoas têm trajetórias diferentes em relação à progressão da doença. Fatores modificáveis para o Alzheimer Outro achado que chamou atenção na tese foi que a combinação de fatores de risco vascular e cardiovascular, como hipertensão e diabetes, pode gerar um avanço mais rápido da neurodegeneração e do declínio cognitivo em indivíduos com alterações biológicas associadas ao Alzheimer. “O que quero dizer com isso? Avaliamos a presença de uma série de fatores cardiovasculares, como pressão alta, diabetes e tabagismo. As pessoas que apresentavam um número elevado desses fatores, combinados a exames alterados que indicavam risco para a doença de Alzheimer, tinham uma progressão mais acelerada”, exemplifica o pesquisador. De acordo com Souza, a descoberta demonstra que há vários fatores de risco para a doença que são modificáveis – ou seja, controlados pelo indivíduo . “Atualmente, sabemos que até 45% a 50% dos casos de demência em geral, incluindo a doença de Alzheimer, podem ser prevenidos ou ter seu aparecimento retardado por meio do controle desses fatores de risco modificáveis. Eles incluem aspectos relacionados ao estilo de vida e condições como hipertensão, diabetes e colesterol alto”, afirma. Na avaliação do cientista, a pesquisa poderá tanto avançar no entendimento da doença quanto na criação de novos tratamentos, seja para prevenção ou cura. Atualmente, Souza está fazendo pós-doutorado na Universidade de Harvard, nos Estados Unidos, onde pretende seguir em uma linha de estudo semelhante à atual a fim de ampliar os conhecimentos sobre o Alzheimer.",
    "link": "https://www.metropoles.com/saude/emocionado-pesquisador-ganha-premio-do-capes-com-tese-sobre-alzheimer"
  },
  {
    "id": 5007,
    "tag": "SAÚDE",
    "title": "Homem descobre ter esclerose múltipla após tropeçar e perceber visão turva",
    "date": "30 Nov 2026 • 05:00",
    "desc": "Em transição para técnico, atleta de 26 anos diagnosticado com esclerose múltipla precisou mudar planos para tratar a doença",
    "img": "https://images.metroimg.com/2026/11/atleta-esclerose-metropoles-1.jpg",
    "fullText": "O jogador de vôlei Edson dos Santos Pereira, 26 anos, de São Paulo, estava em transição de carreira para ser técnico quando foi diagnosticado com esclerose múltipla (EM) no início de novembro. Ele faz parte da minoria dos pacientes homens com a doença , que é mais frequente em mulheres. Segundo dados epidemiológicos e protocolos oficiais do Ministério da Saúde , as proporções de incidência variam de cerca de duas a três mulheres para cada homem — a razão ainda não é completamente compreendida. “Tudo é novo para mim, estou conhecendo meus limites agora. Sigo com esperança e confiando em Deus”, afirma. A esclerose múltipla é uma doença autoimune crônica que atinge o sistema nervoso, o cérebro, o cerebelo, o tronco cerebral, a medula e os nervos óticos. Na doença, o próprio corpo ataca a bainha de mielina, uma região que protege parte do neurônio. “Quando ocorre a desmielinização, acontece uma dificuldade na condução do impulso nervoso e, consequentemente, na transmissão do comando do cérebro para o corpo “, explica a neurologista Bruna Mendonça Lima. O paciente percebe problemas relacionados aos nervos — no caso de Edson, os primeiros sinais foram visão turva, acompanhada de falta de equilíbrio e perda de força motora nas pernas, principalmente na esquerda, o que fazia com que ele andasse tropeçando. Bruna ensina que, em adultos jovens, o médico se atenta ao histórico clínico do paciente para chegar ao diagnóstico, pesquisando se há registros de perda de sensibilidade, força, dificuldade de visão e equilíbrio, de maneira única ou recorrente. Os sintomas variam de acordo com a região que é afetada pela doença. “A esclerose múltipla tem maior incidência na faixa etária entre 20 e 40 anos de idade, mas pode ocorrer em crianças, adolescentes e em adultos acima dos 50 anos”, relata a médica. Opções de tratamento da esclerose múltipla O tratamento de Edson é feito por meio de administração medicamentosa por infusão intravenosa. Ele vai ao hospital uma vez por semana, além de fazer acompanhamento com fisioterapia neurofuncional, psicóloga e nutricionista. Para o paulistano, o mais difícil, desde os sintomas até a descoberta da doença, é afastar-se do vôlei. Ele recebeu convites para jogar no Paraná em 2026, mas não conseguiu seguir por sentir desequilíbrio, falta de força na perna para saltar, dificuldade de deslocamento e visão turva. Edson conta que já que tinha fechado contrato como técnico com dois times de Ibiporã (Paraná), mas precisou retornar a São Paulo: “Tive que voltar para me internar, fechar o diagnóstico e iniciar a pulsoterapia e o tratamento”, completa. Edson tinha fechado contrato como técnico com dois times, mas precisou retornar a São Paulo para tratar a doença Bruna detalha que o tratamento da esclerose múltipla pode ser feito por três vias de ação que se baseiam em terapias modificadoras da doença, podendo ser orais ou injetáveis. “Em quadros agudos de esclerose múltipla, o tratamento inclui pulsoterapia intravenosa com corticoide e plasmaférese, ambos exigindo internação. Além disso, a reabilitação e a manutenção da qualidade de vida envolvem fisioterapia, fonoterapia, terapia ocupacional e medicamentos para sintomas frequentes, como o cansaço”, acrescenta. O neurologista e neuroimunologista Thiago Taya, do Hospital Brasília Águas Claras, enfatiza que a esclerose múltipla é bastante tratável hoje, sobretudo quando diagnosticada precocemente. “Há alguns anos, a doença causava muita perda de qualidade de vida e de capacidade funcional, podendo levar à cadeira de rodas, limitações de visão e sensibilidade, perda cognitiva e dificuldade para andar”, lembra. Atualmente, existem drogas modificadoras de alta eficácia que reduzem a progressão, os surtos de inflamação e a chance de evoluir para a fase progressiva , já que a doença tem surtos e remissões — inflama e desinflama. “Com drogas modernas de alta eficácia e técnicas de reabilitação multiprofissional, conseguimos estabilizar vários pacientes”, acrescenta Taya.",
    "link": "https://www.metropoles.com/saude/homem-descobre-ter-esclerose-multipla-apos-tropecar-e-perceber-visao-turva"
  },
  {
    "id": 5008,
    "tag": "SAÚDE",
    "title": "Escolha das palavras pode ajudar a detectar sinais precoces de Alzheimer",
    "date": "29 Nov 2026 • 21:01",
    "desc": "Estudo com mais de mil idosos associou a variedade e a especificidade das palavras à função cognitiva e ao risco de declínio",
    "img": "https://images.metroimg.com/2026/11/idoso-gesticulando-enquanto-fala.jpg",
    "fullText": "A maneira como uma pessoa fala pode oferecer pistas sobre a saúde do cérebro. Além de esquecer palavras ou demorar para encontrá-las, mudanças no vocabulário, como repetir termos genéricos e usar menos palavras diferentes, podem estar associadas ao declínio cognitivo e a doenças como o Alzheimer. O estudo, publicado em abril na Springer Nature , analisou gravações de fala espontânea de mais de mil adultos mais velhos e identificou uma relação entre as características da linguagem e o desempenho cognitivo . Entre os aspectos avaliados, a diversidade e a especificidade do vocabulário foram os que apresentaram a associação mais forte com a função cognitiva. Os pesquisadores também usaram algoritmos para analisar a fala de pessoas saudáveis e de pacientes com Alzheimer . A partir das gravações, os modelos conseguiram estimar o desempenho cognitivo dos participantes, indicando que a linguagem pode ser uma fonte de informações sobre o funcionamento cerebral. O que muda na fala? Segundo o neurocientista Adolfo García, diretor do Centro de Neurociência Cognitiva da Argentina, pessoas com Alzheimer podem cometer mais erros ao escolher palavras, produzir menos termos e recorrer com maior frequência a expressões comuns e genéricas. “As pausas para encontrar as palavras certas tornam-se mais longas e frequentes. As histórias tornam-se menos informativas e coerentes, dependendo mais de frases feitas”, explica García, em comunicado. O pesquisador ressalta que a pessoa pode manter a capacidade de articular palavras e construir frases corretamente, mesmo quando começa a apresentar dificuldades para organizar e transmitir ideias. “Mesmo quando a gramática está intacta, a mensagem começa a se desfazer”, esclarece. Leia também Saúde Mãe tenta arrecadar R$ 23 milhões para tratar filho com Alzheimer infantil Saúde Vacina da gripe em dose alta é associada a risco 22% menor de Alzheimer Saúde Terapia cardíaca dos anos 1970 pode melhorar memória em casos de Alzheimer Saúde Estudo encontra variante genética que pode triplicar risco de Alzheimer A velocidade da fala e a duração das pausas também foram consideradas na pesquisa. As características se relacionam ao desempenho cognitivo, mas a diversidade e a especificidade das palavras foram os aspectos que apresentaram a associação mais forte com os resultados dos testes. Fala pode ajudar na detecção precoce Outras pesquisas também investigam a relação entre linguagem e declínio cognitivo. Em 2024, um estudo treinou um modelo de inteligência artificial para analisar gravações de pessoas com comprometimento cognitivo leve. O sistema conseguiu prever quais participantes desenvolveriam Alzheimer nos seis anos seguintes, com precisão próxima de 80%. Ainda não existe, porém, um padrão definitivo para identificar o risco de demência apenas pela fala. Estudos diferentes encontraram relações distintas entre velocidade, pausas e escolha de palavras. Também é necessário avaliar se os resultados se repetem em grupos maiores e em populações diferentes. A expectativa dos pesquisadores é que ferramentas de análise da fala possam, no futuro, complementar as avaliações cognitivas feitas por profissionais de saúde. Uma gravação curta, por exemplo, poderia ajudar a identificar pessoas que precisam de uma investigação mais detalhada. Os cientistas ressaltam que mudanças na fala, isoladamente, não confirmam demência nem significam que uma pessoa desenvolverá Alzheimer. A proposta é estudar essas características como possíveis sinais que ajudem a reconhecer alterações cognitivas mais cedo.",
    "link": "https://www.metropoles.com/saude/escolha-das-palavras-pode-ajudar-a-detectar-sinais-precoces-de-alzheimer"
  },
  {
    "id": 5009,
    "tag": "SAÚDE",
    "title": "Estudo identifica circuito cerebral ligado à hipersensibilidade no autismo",
    "date": "29 Nov 2026 • 18:34",
    "desc": "Em testes com camundongos, pesquisadores conseguiram reduzir reações exageradas ao toque e ao calor ao inibir neurônios específicos",
    "img": "https://images.metroimg.com/2026/10/cerebro-milad-fakurian-unsplash.jpg",
    "fullText": "Pessoas com transtorno do espectro autista (TEA) podem apresentar sensibilidade aumentada a estímulos como toque, calor e dor . Um estudo publicado na revista Molecular Psychiatry em 25 de novembro identificou um circuito cerebral envolvido nessas reações e mostrou que a inibição de neurônios específicos conseguiu reduzir a hipersensibilidade em camundongos. A pesquisa foi conduzida por cientistas do Instituto de Ciências Básicas (IBS) e do Instituto Avançado de Ciência e Tecnologia da Coreia (KAIST), na Coreia do Sul. A equipe investigou a relação entre alterações no gene ADNP, responsável pela produção da proteína neuroprotetora dependente da atividade, e respostas sensoriais exageradas. Mutações nesse gene podem causar a síndrome de ADNP, uma condição rara do neurodesenvolvimento associada ao autismo. Região cerebral apresentou atividade excessiva Os pesquisadores estudaram camundongos com uma das duas cópias funcionais do gene Adnp alterada . Os animais reagiram com mais intensidade a estímulos mecânicos, ao calor e a choques elétricos do que os camundongos sem a alteração . Para entender a origem dessas respostas, a equipe analisou a atividade cerebral dos animais. Os exames identificaram atividade excessiva em diferentes regiões, principalmente no córtex cingulado anterior (ACC) — área envolvida no processamento dos aspectos emocionais da dor. Leia também Saúde Estudo encontra 19 substâncias químicas nos dentes de crianças com autismo Saúde Infecções congênitas raras na gravidez podem triplicar o risco de autismo Saúde Exposição a substância do plástico na gestação é associada a autismo e TDAH Saúde Análise genética revela relação entre TOC, síndrome de Tourette e autismo Os cientistas também observaram que determinados neurônios excitatórios dessa região eram ativados com mais facilidade e apresentavam alterações na comunicação com outras células. A hipótese é que essa atividade excessiva contribua para as respostas exageradas a estímulos sensoriais. Inibição seletiva reduziu reações exageradas Na etapa seguinte, os pesquisadores utilizaram uma técnica chamada quimiogenética, que permite controlar a atividade de neurônios por meio de substâncias químicas. Quando reduziram a atividade de todos os neurônios excitatórios do córtex cingulado anterior, os cientistas conseguiram diminuir a sensibilidade ao toque e ao calor. No entanto, os camundongos passaram a apresentar mais episódios de congelamento diante de choques elétricos. A equipe então adotou uma estratégia mais específica. Em vez de inibir todos os neurônios excitatórios da região, bloqueou apenas aqueles que haviam sido ativados anteriormente pelos choques. Dessa vez, os animais apresentaram respostas mais próximas do normal ao toque e ao calor, além de redução de algumas reações defensivas aos choques. A diferença entre os dois experimentos sugere que a escolha dos neurônios a serem controlados pode ser importante para evitar efeitos indesejados. Resultados ainda precisam ser testados em humanos Os pesquisadores também encontraram alterações em genes e proteínas relacionados às sinapses, estruturas que permitem a comunicação entre os neurônios, e aos canais iônicos, responsáveis pela transmissão de sinais elétricos nas células. Para Kim Eunjoon, diretor do centro de pesquisa do IBS e um dos líderes do trabalho, os resultados mostram a relação entre a atividade de grupos específicos de neurônios e a hipersensibilidade sensorial no modelo estudado. “Em vez de suprimir a atividade em toda uma região do cérebro, direcionar precisamente as populações neuronais responsáveis por essas anormalidades pode fornecer uma direção importante para o desenvolvimento de futuros tratamentos”, afirma. Os resultados, porém, foram obtidos em camundongos com uma alteração genética associada à síndrome de ADNP. Ainda são necessários mais estudos para verificar se o mesmo mecanismo ocorre em pessoas com autismo e se uma estratégia semelhante poderia ser usada em tratamentos.",
    "link": "https://www.metropoles.com/saude/estudo-identifica-circuito-cerebral-ligado-a-hipersensibilidade-no-autismo"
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

const LIVE_HEALTH_FEEDS = [
  { url: "https://www.metropoles.com/saude/feed", source: "Metrópoles Saúde" },
  { url: "https://g1.globo.com/rss/g1/ciencia-e-saude/", source: "G1 Saúde" }
];
const METROPOLES_SAUDE_RSS = LIVE_HEALTH_FEEDS[0].url;
const NEWS_CACHE_KEY = "cuidacao_live_health_news_v1";
let liveNewsLoading = false;

function stripHtmlTags(htmlStr) {
  return String(htmlStr || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&#8216;|&#8217;/g, "'")
    .replace(/&#8211;|&#8212;/g, "—")
    .replace(/\s+/g, " ")
    .trim();
}

function formatPtBrNewsDate(rawDate) {
  if (!rawDate) return "Agora";
  const d = new Date(String(rawDate).replace(" ", "T"));
  if (isNaN(d.getTime())) return String(rawDate).slice(0, 16);
  const meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
  const dia = String(d.getDate()).padStart(2, "0");
  const mes = meses[d.getMonth()];
  const ano = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${dia} ${mes} ${ano} • ${hh}:${mm}`;
}

function extractFirstImgFromHtml(htmlStr) {
  const m = String(htmlStr || "").match(/<img[^>]+src=["']([^"']+)["']/i);
  return m ? m[1] : "";
}

async function fetchMetropolesSaudeItems() {
  for (const feed of LIVE_HEALTH_FEEDS) {
    try {
      const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}`;
      const data = await fetchJsonWithTimeout(apiUrl, 8000);
      if (data && data.status === "ok" && Array.isArray(data.items) && data.items.length > 0) {
        return data.items.slice(0, 10).map((it, idx) => {
          const rawDesc = it.description || it.content || "";
          const cleanDesc = stripHtmlTags(rawDesc);
          const cleanFull = stripHtmlTags(it.content || it.description || "");
          const thumb = it.thumbnail || (it.enclosure && it.enclosure.link) || extractFirstImgFromHtml(it.content || it.description) || "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=420&q=80";
          const cat = Array.isArray(it.categories) && it.categories.length > 0 ? it.categories[0] : feed.source;
          return {
            id: 5000 + idx,
            tag: String(cat).toUpperCase().slice(0, 28),
            title: stripHtmlTags(it.title || "Notícia de Saúde"),
            date: formatPtBrNewsDate(it.pubDate),
            desc: cleanDesc.slice(0, 160),
            img: thumb,
            fullText: cleanFull || cleanDesc || "Leia a reportagem completa no portal de saúde.",
            link: it.link || "https://www.metropoles.com/saude"
          };
        });
      }
    } catch (_) {
      // Tenta próximo feed
    }
  }
  return null;
}

async function loadLiveHealthNews(showFeedback = false) {
  if (liveNewsLoading) return;
  liveNewsLoading = true;
  if (showFeedback && typeof showToast === "function") {
    showToast("Atualizando notícias de saúde em tempo real...");
  }

  // Mostra cache recente imediatamente na primeira abertura
  if (!showFeedback) {
    const cached = getJsonStorage(NEWS_CACHE_KEY, null);
    if (Array.isArray(cached) && cached.length > 0) {
      newsData = cached;
      renderNewsCards(document.getElementById("homeSearchInput")?.value || "");
    }
  }

  try {
    const fresh = await fetchMetropolesSaudeItems();
    if (Array.isArray(fresh) && fresh.length > 0) {
      newsData = fresh;
      setJsonStorage(NEWS_CACHE_KEY, fresh);
      renderNewsCards(document.getElementById("homeSearchInput")?.value || "");
      if (showFeedback && typeof showToast === "function") {
        showToast("Notícias de saúde atualizadas em tempo real!");
      }
    } else if (showFeedback && typeof showToast === "function") {
      showToast("Não foi possível atualizar agora. Exibindo últimas notícias salvas.");
    }
  } finally {
    liveNewsLoading = false;
  }
}

function renderNewsCards(searchQuery = "") {
  const container = document.getElementById("homeNewsList");
  if (!container) return;

  const qNorm = typeof normalizeSearchText === "function"
    ? normalizeSearchText(searchQuery)
    : String(searchQuery || "").toLowerCase().trim();

  const filtered = newsData.filter(item => {
    if (!qNorm) return true;
    const hay = typeof normalizeSearchText === "function"
      ? normalizeSearchText(`${item.title} ${item.tag} ${item.desc}`)
      : `${item.title} ${item.tag} ${item.desc}`.toLowerCase();
    return hay.includes(qNorm);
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
  const linkEl = document.getElementById("detailNewsSourceLink");
  if (linkEl) {
    if (n.link) {
      linkEl.href = n.link;
      linkEl.style.display = "flex";
    } else {
      linkEl.style.display = "none";
    }
  }
  document.getElementById("newsDetailSheet").classList.add("open");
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

  if (communityData[postIndex].autorEmail !== currentUser.email && !isCurrentUserAdmin()) {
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

  if (post.feedbacks[fbIndex].autorEmail !== currentUser.email && !isCurrentUserAdmin()) {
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

async function reverseGeocodeCoords(lat, lng) {
  // 1) Nominatim (OpenStreetMap) — retorna rua, número, bairro e cidade
  try {
    const data = await fetchJsonWithTimeout(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&accept-language=pt-BR`,
      6000
    );
    const addr = data && data.address;
    if (addr) {
      const road = addr.road || addr.pedestrian || addr.footway || addr.path || addr.suburb || "";
      const number = addr.house_number ? `, ${addr.house_number}` : "";
      const bairro = addr.suburb || addr.neighbourhood || addr.quarter || addr.city_district || "";
      const cidade = addr.city || addr.town || addr.municipality || addr.village || "";
      const uf = (addr["ISO3166-2-lvl4"] || "").replace("BR-", "") || addr.state || "";

      const primeiraParte = road ? `${road}${number}` : "";
      const segundaParte = [bairro && bairro !== road ? bairro : "", cidade ? (uf ? `${cidade}/${uf}` : cidade) : ""]
        .filter(Boolean)
        .join(", ");

      const completo = [primeiraParte, segundaParte].filter(Boolean).join(" — ");
      if (completo) return completo;
      if (data.display_name) return data.display_name.split(",").slice(0, 3).join(",").trim();
    }
  } catch (_) {
    // Fallback para BigDataCloud
  }

  // 2) BigDataCloud (fallback gratuito sem chave)
  try {
    const data = await fetchJsonWithTimeout(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lng)}&localityLanguage=pt`,
      6000
    );
    if (data) {
      const bairro = data.locality || "";
      const cidade = data.city || "";
      const uf = (data.principalSubdivisionCode || "").replace("BR-", "") || data.principalSubdivision || "";
      const montado = [bairro && bairro !== cidade ? bairro : "", cidade ? (uf ? `${cidade}/${uf}` : cidade) : ""]
        .filter(Boolean)
        .join(" — ");
      if (montado) return montado;
    }
  } catch (_) {}

  return null;
}

function useGpsLocation() {
  if (!navigator.geolocation) {
    showToast("Geolocalização não suportada neste navegador.");
    return;
  }

  const localInput = document.getElementById("denunciaLocalInput");
  if (localInput) localInput.value = "Buscando endereço pela sua localização...";
  showToast("Obtendo endereço via GPS...");

  navigator.geolocation.getCurrentPosition(
    async pos => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const latInput = document.getElementById("denunciaLatInput");
      const lngInput = document.getElementById("denunciaLngInput");
      const hintEl = document.getElementById("denunciaGpsHint");

      if (latInput) latInput.value = String(lat);
      if (lngInput) lngInput.value = String(lng);
      if (hintEl) hintEl.hidden = false;

      const addr = await reverseGeocodeCoords(lat.toFixed(5), lng.toFixed(5));
      if (localInput) localInput.value = addr || resolveNearestGuarujaArea(lat, lng);
      showToast("Endereço capturado via GPS com sucesso.");
    },
    () => {
      if (localInput) localInput.value = "";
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
  const next = Math.max(0, Math.min(4, (Number.isNaN(cur) ? 1 : cur) + delta));
  applyFontScaleByIndex(next);
  showToast("Escala tipográfica: " + fontNames[next]);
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
});


/* === ATUALIZAÇÕES UNIFICADAS DO APP (SEM ALTERAR O MAPA) === */
const ADMIN_EMAILS = ["admin@cuidacao.org.br"];
const ADMIN_MEDS_STATE_KEY = "cuidacao_admin_meds_state_v1";
const ADMIN_FARMACIAS_KEY = "cuidacao_admin_farmacias_v1";
const CUIDACAO_API_BASE = "https://cuidacao-api.onrender.com";

function isCurrentUserAdmin() {
  if (!currentUser) return false;
  const mail = String(currentUser.email || currentUser.documento || "").trim().toLowerCase();
  return currentUser.role === "admin" || ADMIN_EMAILS.includes(mail);
}

function getAdminMedsState() {
  const st = getJsonStorage(ADMIN_MEDS_STATE_KEY, null);
  if (st && typeof st === "object") {
    return {
      added: Array.isArray(st.added) ? st.added : [],
      edited: st.edited && typeof st.edited === "object" ? st.edited : {},
      deleted: Array.isArray(st.deleted) ? st.deleted : []
    };
  }
  return { added: [], edited: {}, deleted: [] };
}

function saveAdminMedsState(st) {
  setJsonStorage(ADMIN_MEDS_STATE_KEY, st);
}

function applyAdminMedsState() {
  const st = getAdminMedsState();
  // Remove deletados
  if (st.deleted.length > 0) {
    for (let i = medicamentosData.length - 1; i >= 0; i--) {
      if (st.deleted.includes(medicamentosData[i].id)) {
        medicamentosData.splice(i, 1);
      }
    }
  }
  // Aplica edições
  for (let i = 0; i < medicamentosData.length; i++) {
    const ov = st.edited[String(medicamentosData[i].id)];
    if (ov) {
      medicamentosData[i] = Object.assign({}, medicamentosData[i], ov);
    }
  }
  // Insere adicionados no topo (evitando duplicata)
  for (let i = st.added.length - 1; i >= 0; i--) {
    const item = st.added[i];
    if (!st.deleted.includes(item.id) && !medicamentosData.some(m => m.id === item.id)) {
      medicamentosData.unshift(item);
    }
  }
}

function adminAddMedicamento() {
  if (!isCurrentUserAdmin()) return;
  const nome = prompt("Nome do novo medicamento:");
  if (!nome || !nome.trim()) return;
  const dosagem = prompt("Dosagem e forma (ex: 500 mg (Comprimido)):", "500 mg (Comprimido)") || "Conforme bula";
  const categoria = (prompt("Categoria (pressao, diabetes, antibiotico, dor ou outros):", "outros") || "outros").trim().toLowerCase();
  const receita = prompt("Receituário:", "Receita Comum (1 via)") || "Receita Comum (1 via)";
  const docs = prompt("Documentos necessários:", "Documento oficial com foto e Cartão SUS") || "Documento oficial com foto";
  const locais = prompt("Unidades / Locais:", "Farmácias municipais e rede credenciada de Guarujá") || "Rede de Guarujá";

  const st = getAdminMedsState();
  const newMed = {
    id: Date.now(),
    nome: nome.trim(),
    dosagem: dosagem.trim(),
    categoria: ["pressao", "diabetes", "antibiotico", "dor", "outros"].includes(categoria) ? categoria : "outros",
    receita: receita.trim(),
    docs: docs.trim(),
    locais: locais.trim(),
    badge: "ADMIN • CuidAção"
  };
  st.added.unshift(newMed);
  saveAdminMedsState(st);
  medicamentosData.unshift(newMed);
  renderMedicamentosList();
  showToast(`Medicamento "${newMed.nome}" adicionado!`);
}

function adminEditMedicamento(medId) {
  if (!isCurrentUserAdmin()) return;
  const idx = medicamentosData.findIndex(m => m.id === medId);
  if (idx === -1) return;
  const cur = medicamentosData[idx];

  const nome = prompt("Editar nome do medicamento:", cur.nome);
  if (nome === null) return;
  const dosagem = prompt("Editar dosagem / forma:", cur.dosagem);
  if (dosagem === null) return;
  const receita = prompt("Editar receituário:", cur.receita);
  if (receita === null) return;
  const docs = prompt("Editar documentos:", cur.docs);
  if (docs === null) return;
  const locais = prompt("Editar unidades/locais:", cur.locais);
  if (locais === null) return;

  const updated = Object.assign({}, cur, {
    nome: nome.trim() || cur.nome,
    dosagem: dosagem.trim() || cur.dosagem,
    receita: receita.trim() || cur.receita,
    docs: docs.trim() || cur.docs,
    locais: locais.trim() || cur.locais
  });
  medicamentosData[idx] = updated;

  const st = getAdminMedsState();
  const addedIdx = st.added.findIndex(a => a.id === medId);
  if (addedIdx >= 0) {
    st.added[addedIdx] = updated;
  } else {
    st.edited[String(medId)] = {
      nome: updated.nome,
      dosagem: updated.dosagem,
      receita: updated.receita,
      docs: updated.docs,
      locais: updated.locais
    };
  }
  saveAdminMedsState(st);
  renderMedicamentosList();
  showToast(`Medicamento "${updated.nome}" atualizado!`);
}

function adminDeleteMedicamento(medId) {
  if (!isCurrentUserAdmin()) return;
  const idx = medicamentosData.findIndex(m => m.id === medId);
  if (idx === -1) return;
  const med = medicamentosData[idx];
  if (!confirm(`Excluir o medicamento "${med.nome}" do catálogo?`)) return;

  medicamentosData.splice(idx, 1);
  const st = getAdminMedsState();
  st.added = st.added.filter(a => a.id !== medId);
  if (!st.deleted.includes(medId)) st.deleted.push(medId);
  saveAdminMedsState(st);
  renderMedicamentosList();
  showToast(`Medicamento "${med.nome}" removido.`);
}

function loadAdminFarmaciasOverrides() {
  const saved = getJsonStorage(ADMIN_FARMACIAS_KEY, null);
  if (Array.isArray(saved) && saved.length > 0) {
    farmaciaPopularData.splice(0, farmaciaPopularData.length, ...saved);
  }
}

function saveAdminFarmaciasState() {
  setJsonStorage(ADMIN_FARMACIAS_KEY, farmaciaPopularData);
}

function adminAddFarmacia() {
  if (!isCurrentUserAdmin()) return;
  const nome = prompt("Nome da nova farmácia em Guarujá:");
  if (!nome || !nome.trim()) return;
  const endereco = prompt("Endereço completo:", "Av. Puglisi, 100 — Centro") || "Guarujá - SP";
  const bairro = prompt("Bairro em Guarujá:", "Centro") || "Centro";
  const cep = prompt("CEP:", "11410-000") || "11410-000";
  const telefone = prompt("Telefone:", "(13) 3300-0000") || "Atendimento presencial";
  const horario = prompt("Horário de funcionamento:", "Todos os dias, 08h às 22h") || "Horário comercial";
  const beneficios = prompt("Descrição / Benefícios:", "Farmácia Popular Credenciada em Guarujá") || "Farmácia em Guarujá";

  const nova = {
    id: Date.now(),
    nome: nome.trim(),
    endereco: endereco.trim(),
    bairro: bairro.trim(),
    cidade: "Guarujá",
    uf: "SP",
    cep: cep.trim(),
    telefone: telefone.trim(),
    horario: horario.trim(),
    coords: [-23.9932, -46.2568],
    beneficios: beneficios.trim()
  };
  farmaciaPopularData.unshift(nova);
  saveAdminFarmaciasState();
  renderFarmaciaPopularResults();
  showToast(`Farmácia "${nova.nome}" adicionada!`);
}

function adminEditFarmacia(fpId) {
  if (!isCurrentUserAdmin()) return;
  const idx = farmaciaPopularData.findIndex(f => f.id === fpId);
  if (idx === -1) return;
  const cur = farmaciaPopularData[idx];

  const nome = prompt("Editar nome da farmácia:", cur.nome);
  if (nome === null) return;
  const endereco = prompt("Editar endereço:", cur.endereco);
  if (endereco === null) return;
  const bairro = prompt("Editar bairro:", cur.bairro);
  if (bairro === null) return;
  const cep = prompt("Editar CEP:", cur.cep);
  if (cep === null) return;
  const telefone = prompt("Editar telefone:", cur.telefone);
  if (telefone === null) return;
  const horario = prompt("Editar horário:", cur.horario);
  if (horario === null) return;
  const beneficios = prompt("Editar benefícios:", cur.beneficios);
  if (beneficios === null) return;

  farmaciaPopularData[idx] = Object.assign({}, cur, {
    nome: nome.trim() || cur.nome,
    endereco: endereco.trim() || cur.endereco,
    bairro: bairro.trim() || cur.bairro,
    cep: cep.trim() || cur.cep,
    telefone: telefone.trim() || cur.telefone,
    horario: horario.trim() || cur.horario,
    beneficios: beneficios.trim() || cur.beneficios
  });
  saveAdminFarmaciasState();
  renderFarmaciaPopularResults();
  showToast(`Farmácia "${farmaciaPopularData[idx].nome}" atualizada!`);
}

function adminDeleteFarmacia(fpId) {
  if (!isCurrentUserAdmin()) return;
  const idx = farmaciaPopularData.findIndex(f => f.id === fpId);
  if (idx === -1) return;
  const fp = farmaciaPopularData[idx];
  if (!confirm(`Excluir a farmácia "${fp.nome}"?`)) return;
  farmaciaPopularData.splice(idx, 1);
  saveAdminFarmaciasState();
  renderFarmaciaPopularResults();
  showToast(`Farmácia "${fp.nome}" removida.`);
}


function normalizeSearchText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function formatCepDigits(digits) {
  const clean = String(digits || "").replace(/\D/g, "").slice(0, 8);
  return clean.length === 8 ? `${clean.slice(0, 5)}-${clean.slice(5)}` : clean;
}

async function fetchJsonWithTimeout(url, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { signal: controller.signal });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCepDetails(cepDigits) {
  // 1) ViaCEP (principal)
  try {
    const data = await fetchJsonWithTimeout(`https://viacep.com.br/ws/${cepDigits}/json/`, 5500);
    if (data && data.erro) {
      return { notFound: true };
    }
    if (data && (data.localidade || data.uf)) {
      return {
        cep: data.cep || formatCepDigits(cepDigits),
        logradouro: data.logradouro || "",
        bairro: data.bairro || "",
        cidade: data.localidade || "",
        uf: data.uf || "",
        coords: null
      };
    }
  } catch (_) {
    // Fallback para BrasilAPI v2
  }

  // 2) BrasilAPI v2 (fallback com coordenadas)
  try {
    const data = await fetchJsonWithTimeout(`https://brasilapi.com.br/api/cep/v2/${cepDigits}`, 6000);
    if (data && (data.city || data.state)) {
      const lat = Number(data?.location?.coordinates?.latitude);
      const lng = Number(data?.location?.coordinates?.longitude);
      const hasCoords = Number.isFinite(lat) && Number.isFinite(lng) && (lat !== 0 || lng !== 0);
      return {
        cep: formatCepDigits(data.cep || cepDigits),
        logradouro: data.street || "",
        bairro: data.neighborhood || "",
        cidade: data.city || "",
        uf: data.state || "",
        coords: hasCoords ? [lat, lng] : null
      };
    }
  } catch (err) {
    if (String(err && err.message).includes("404")) {
      return { notFound: true };
    }
  }

  // 3) BrasilAPI v1 (último fallback)
  try {
    const data = await fetchJsonWithTimeout(`https://brasilapi.com.br/api/cep/v1/${cepDigits}`, 6000);
    if (data && (data.city || data.state)) {
      return {
        cep: formatCepDigits(data.cep || cepDigits),
        logradouro: data.street || "",
        bairro: data.neighborhood || "",
        cidade: data.city || "",
        uf: data.state || "",
        coords: null
      };
    }
  } catch (err) {
    if (String(err && err.message).includes("404")) {
      return { notFound: true };
    }
  }

  return null;
}


const farmaciaPopularData = [
  {
    "id": 201,
    "nome": "Drogaria São Paulo — Centro / Pitangueiras",
    "endereco": "R. Mário Ribeiro, 832 — Centro",
    "bairro": "Centro / Pitangueiras",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11410-192",
    "telefone": "(13) 3355-3208",
    "horario": "Atendimento 24 horas",
    "coords": [
      -23.9936,
      -46.2564
    ],
    "beneficios": "Farmácia Popular Credenciada — Elenco gratuito e medicamentos em geral"
  },
  {
    "id": 202,
    "nome": "Droga Raia — Centro (R. Mário Ribeiro)",
    "endereco": "R. Mário Ribeiro, 756 — Centro",
    "bairro": "Centro / Pitangueiras",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11410-190",
    "telefone": "(13) 99688-4933",
    "horario": "Atendimento 24 horas",
    "coords": [
      -23.9932,
      -46.2571
    ],
    "beneficios": "Farmácia Popular Credenciada — Dispensação gratuita com CPF e receita"
  },
  {
    "id": 203,
    "nome": "Droga Raia — Centro (Av. Emílio Carlos)",
    "endereco": "Av. Dep. Emílio Carlos, 333 — Centro",
    "bairro": "Centro / Pitangueiras",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11410-140",
    "telefone": "(13) 99705-2323",
    "horario": "Seg a Sáb 24h • Dom 00h às 23h",
    "coords": [
      -23.9918,
      -46.2612
    ],
    "beneficios": "Farmácia Popular Credenciada — Medicamentos gratuitos e contínuos"
  },
  {
    "id": 204,
    "nome": "Farmácia Pague Menos — Centro / Pitangueiras",
    "endereco": "Av. Puglisi, 310 — Centro",
    "bairro": "Centro / Pitangueiras",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11410-000",
    "telefone": "4002-8282",
    "horario": "Todos os dias, 07h às 23h",
    "coords": [
      -23.9939,
      -46.2554
    ],
    "beneficios": "Farmácia Popular Credenciada — Medicamentos gratuitos e subsidiados"
  },
  {
    "id": 205,
    "nome": "Drogarias Ultra Popular — Pitangueiras",
    "endereco": "R. Mário Ribeiro, 740 — Centro / Pitangueiras",
    "bairro": "Pitangueiras",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11410-190",
    "telefone": "(13) 3304-2467",
    "horario": "Todos os dias, 06h às 00h",
    "coords": [
      -23.993,
      -46.2574
    ],
    "beneficios": "Medicamentos genéricos, populares e assistência farmacêutica integral"
  },
  {
    "id": 206,
    "nome": "Ao Pharmacêutico Manipulação — Pitangueiras",
    "endereco": "Av. Leomil, 421 — Pitangueiras",
    "bairro": "Pitangueiras",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11410-161",
    "telefone": "(13) 4009-5800",
    "horario": "Seg a Sex 09h–19h • Sáb 09h–14h",
    "coords": [
      -23.9951,
      -46.2558
    ],
    "beneficios": "Farmácia de manipulação e assistência farmacêutica especializada"
  },
  {
    "id": 207,
    "nome": "Drogaria São Paulo — Enseada (Av. Dom Pedro I)",
    "endereco": "Av. Dom Pedro I, 1574 — Jardim Três Marias / Enseada",
    "bairro": "Enseada",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11440-001",
    "telefone": "(13) 3392-2668",
    "horario": "Atendimento 24 horas",
    "coords": [
      -23.9825,
      -46.2286
    ],
    "beneficios": "Farmácia Popular Credenciada — Atendimento 24h na Enseada"
  },
  {
    "id": 208,
    "nome": "Droga Raia — Enseada (Av. Dom Pedro I)",
    "endereco": "Av. Dom Pedro I, 1695 — Jardim Três Marias / Enseada",
    "bairro": "Enseada",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11440-001",
    "telefone": "(13) 99720-4088",
    "horario": "Atendimento 24 horas",
    "coords": [
      -23.9821,
      -46.2275
    ],
    "beneficios": "Farmácia Popular Credenciada — Elenco gratuito com CPF e receita"
  },
  {
    "id": 209,
    "nome": "Farma Conde Loja 394 — Enseada",
    "endereco": "Av. Dom Pedro I, 921 — Jardim Três Marias / Enseada",
    "bairro": "Enseada",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11440-001",
    "telefone": "(11) 91357-6802",
    "horario": "Todos os dias, 07h às 23h",
    "coords": [
      -23.9844,
      -46.2345
    ],
    "beneficios": "Farmácia Popular Credenciada — Genéricos e uso contínuo"
  },
  {
    "id": 210,
    "nome": "Farma Conde Loja 380 — Cidade Atlântica / Enseada",
    "endereco": "R. Des. Plínio de Carvalho Pinto, 110 — Baln. Cidade Atlântica",
    "bairro": "Enseada",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11442-370",
    "telefone": "(13) 3357-8616",
    "horario": "Todos os dias, 07h às 23h",
    "coords": [
      -23.981,
      -46.2242
    ],
    "beneficios": "Farmácia Popular Credenciada — Medicamentos gratuitos e descontos"
  },
  {
    "id": 211,
    "nome": "Carrefour Drogaria — Enseada / Jardim Belmar",
    "endereco": "Av. Dom Pedro I, 2131 — Jardim Belmar / Enseada",
    "bairro": "Enseada",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11440-002",
    "telefone": "(13) 3398-1134",
    "horario": "Seg a Sáb 07h–23h • Dom 07h–22h",
    "coords": [
      -23.9806,
      -46.2231
    ],
    "beneficios": "Drogaria com atendimento farmacêutico integral e genéricos"
  },
  {
    "id": 212,
    "nome": "Doutor Guarufarma — Enseada",
    "endereco": "Av. Dom Pedro I, 3179, Lj 2 — Enseada",
    "bairro": "Enseada",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11440-003",
    "telefone": "(13) 3392-5497",
    "horario": "Seg a Sáb 07h–23h • Dom 08h–20h",
    "coords": [
      -23.9776,
      -46.2136
    ],
    "beneficios": "Medicamentos, genéricos e entrega gratuita na região da Enseada"
  },
  {
    "id": 213,
    "nome": "S & C Drogaria — Cidade Atlântica / Enseada",
    "endereco": "Av. Dom Pedro I, 1009 — Baln. Cidade Atlântica",
    "bairro": "Enseada",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11440-001",
    "telefone": "Atendimento presencial",
    "horario": "Horário comercial",
    "coords": [
      -23.984,
      -46.2335
    ],
    "beneficios": "Drogaria local na Av. Dom Pedro I"
  },
  {
    "id": 214,
    "nome": "Farmácia da Vila — Enseada",
    "endereco": "R. Ver. Orlando Falcão, 731 — Enseada",
    "bairro": "Enseada",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11441-105",
    "telefone": "(13) 99644-1213",
    "horario": "Seg a Sáb 08h–22h • Dom 08h–15h",
    "coords": [
      -23.9814,
      -46.2389
    ],
    "beneficios": "Medicamentos dos principais laboratórios e orientação farmacêutica"
  },
  {
    "id": 215,
    "nome": "Rede Farma Unique — Jardim Mar e Céu / Enseada",
    "endereco": "R. José Amieiro, 130 — Jardim Mar e Céu",
    "bairro": "Enseada",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11443-260",
    "telefone": "(13) 99741-7363",
    "horario": "Todos os dias, 08h às 22h",
    "coords": [
      -23.9718,
      -46.1975
    ],
    "beneficios": "Drogaria e delivery para moradores da Enseada e Mar e Céu"
  },
  {
    "id": 216,
    "nome": "Droga Raia — Pernambuco",
    "endereco": "Estrada de Pernambuco, 568 — Lot. João Batista Julião",
    "bairro": "Pernambuco",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11443-410",
    "telefone": "(13) 99740-4077",
    "horario": "Todos os dias, 07h às 23h",
    "coords": [
      -23.9682,
      -46.1932
    ],
    "beneficios": "Farmácia Popular Credenciada — Atendimento na região do Pernambuco"
  },
  {
    "id": 217,
    "nome": "Farmácia do Cidadão — Vicente de Carvalho (SUS)",
    "endereco": "Av. São João, 155 — Sítio Paecara (Vicente de Carvalho)",
    "bairro": "Vicente de Carvalho",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11461-090",
    "telefone": "(13) 3308-6536",
    "horario": "Seg a Sex, 08h às 17h",
    "coords": [
      -23.943,
      -46.2869
    ],
    "beneficios": "Farmácia pública municipal (SUS) — Medicamentos básicos e alto custo"
  },
  {
    "id": 218,
    "nome": "Drogaria São Paulo — Vicente de Carvalho",
    "endereco": "Av. Thiago Ferreira, 630 — Vicente de Carvalho",
    "bairro": "Vicente de Carvalho",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11450-000",
    "telefone": "(13) 3352-4411",
    "horario": "Todos os dias, 07h às 23h",
    "coords": [
      -23.9398,
      -46.2886
    ],
    "beneficios": "Farmácia Popular Credenciada — Elenco gratuito e subsidiado"
  },
  {
    "id": 219,
    "nome": "Droga Raia — Vila Alice / Vicente de Carvalho",
    "endereco": "Av. Thiago Ferreira, 787 — Vila Alice (Vicente de Carvalho)",
    "bairro": "Vicente de Carvalho",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11450-001",
    "telefone": "(13) 99609-1954",
    "horario": "Seg a Sáb 07h–23h • Dom 07h–22h",
    "coords": [
      -23.9404,
      -46.2879
    ],
    "beneficios": "Farmácia Popular Credenciada — Dispensação gratuita com CPF e receita"
  },
  {
    "id": 220,
    "nome": "Farmácias Nissei — Vicente de Carvalho",
    "endereco": "Av. Thiago Ferreira, 895 — Vicente de Carvalho",
    "bairro": "Vicente de Carvalho",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11450-003",
    "telefone": "0800 643 6464",
    "horario": "Seg a Sáb 08h–22h • Dom 09h–21h",
    "coords": [
      -23.9408,
      -46.2873
    ],
    "beneficios": "Farmácia Popular Credenciada — Medicamentos e assistência farmacêutica"
  },
  {
    "id": 221,
    "nome": "Farma Conde Loja 460 — Vicente de Carvalho",
    "endereco": "Av. Thiago Ferreira, 904 — Vicente de Carvalho",
    "bairro": "Vicente de Carvalho",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11450-970",
    "telefone": "(13) 3342-8449",
    "horario": "Seg a Qui/Dom 07h–22h • Sex/Sáb 07h–23h",
    "coords": [
      -23.941,
      -46.287
    ],
    "beneficios": "Farmácia Popular Credenciada — Medicamentos gratuitos e contínuos"
  },
  {
    "id": 222,
    "nome": "Droga Raia — Paecara (Av. Santos Dumont)",
    "endereco": "Av. Santos Dumont, 1332 — Paecara (Vicente de Carvalho)",
    "bairro": "Paecara",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11460-002",
    "telefone": "(13) 99787-4866",
    "horario": "Todos os dias, 07h às 21h",
    "coords": [
      -23.9372,
      -46.2835
    ],
    "beneficios": "Farmácia Popular Credenciada — Atendimento no Paecara"
  },
  {
    "id": 223,
    "nome": "Vi Farma Drogaria Popular — Paecara",
    "endereco": "Av. Santos Dumont, 973 — Sítio Paecara (Vicente de Carvalho)",
    "bairro": "Paecara",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11460-003",
    "telefone": "(13) 3395-6704",
    "horario": "Todos os dias, 07h às 00h",
    "coords": [
      -23.9381,
      -46.2846
    ],
    "beneficios": "Drogaria popular com medicamentos de referência, genéricos e entregas"
  },
  {
    "id": 224,
    "nome": "Drogaria Menor Preço — Sítio Paecara",
    "endereco": "Av. São João, 673 — Sítio Paecara (Vicente de Carvalho)",
    "bairro": "Paecara",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11461-090",
    "telefone": "(13) 99634-3232",
    "horario": "Seg a Sáb 08h–00h • Dom 08h–22h",
    "coords": [
      -23.9445,
      -46.2858
    ],
    "beneficios": "Medicamentos de referência, genéricos e similares no Paecara"
  },
  {
    "id": 225,
    "nome": "Ao Pharmacêutico — Vicente de Carvalho",
    "endereco": "R. Francisco Alves, 36 — Sítio Paecara (Vicente de Carvalho)",
    "bairro": "Vicente de Carvalho",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11450-420",
    "telefone": "(13) 2104-5858",
    "horario": "Seg a Sex 09h–19h • Sáb 09h–14h",
    "coords": [
      -23.9415,
      -46.2862
    ],
    "beneficios": "Farmácia de manipulação em Vicente de Carvalho"
  },
  {
    "id": 226,
    "nome": "Drogaria Avenida — Jardim Boa Esperança",
    "endereco": "R. Sua Santidade Papa Paulo VI, 18 — Jardim Boa Esperança",
    "bairro": "Jardim Boa Esperança",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11470-040",
    "telefone": "(13) 3342-7420",
    "horario": "Seg a Sáb 08h–22h • Dom 08h30–14h30",
    "coords": [
      -23.9522,
      -46.2824
    ],
    "beneficios": "Drogaria local no Jardim Boa Esperança com atendimento humanizado"
  },
  {
    "id": 227,
    "nome": "Droga Raia — Vila Alzira / Astúrias",
    "endereco": "R. César Ferragi, 179 — Vila Alzira",
    "bairro": "Astúrias",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11420-140",
    "telefone": "(13) 99692-8519",
    "horario": "Seg a Sáb 24h • Dom 00h–23h",
    "coords": [
      -24.0006,
      -46.2655
    ],
    "beneficios": "Farmácia Popular Credenciada — Atendimento 24h na região das Astúrias"
  },
  {
    "id": 228,
    "nome": "Drogaria São Paulo — Vila Alzira / Astúrias",
    "endereco": "Av. Gen. Rondon, 150 — Vila Alzira",
    "bairro": "Astúrias",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11420-000",
    "telefone": "(13) 3389-8775",
    "horario": "Atendimento 24 horas",
    "coords": [
      -23.9998,
      -46.2642
    ],
    "beneficios": "Farmácia Popular Credenciada — Atendimento 24h na Av. General Rondon"
  },
  {
    "id": 229,
    "nome": "Ultrafarma Popular — Unidade Guarujá (Astúrias)",
    "endereco": "Av. Gen. Rondon, 296 — Vila Alzira",
    "bairro": "Astúrias",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11420-000",
    "telefone": "(13) 3384-8165",
    "horario": "Todos os dias, 07h às 22h",
    "coords": [
      -24.0002,
      -46.2651
    ],
    "beneficios": "Medicamentos genéricos e populares na Vila Alzira / Astúrias"
  },
  {
    "id": 230,
    "nome": "Drogaria Santo Antônio — Unidade Astúrias",
    "endereco": "Av. dos Caiçaras, 1171 — Jardim Las Palmas",
    "bairro": "Astúrias",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11420-440",
    "telefone": "(13) 3354-4771",
    "horario": "Ter a Sáb 08h–23h • Dom/Seg 08h–22h",
    "coords": [
      -24.0068,
      -46.2712
    ],
    "beneficios": "Medicamentos, perfumaria e entregas rápidas nas Astúrias e Las Palmas"
  },
  {
    "id": 231,
    "nome": "Home Farma — Praia do Tombo",
    "endereco": "Estr. Alexandre Migues Rodrigues, 687 — Jardim Las Palmas",
    "bairro": "Tombo",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11420-125",
    "telefone": "(13) 99703-4770",
    "horario": "Todos os dias, 08h às 22h",
    "coords": [
      -24.0112,
      -46.2735
    ],
    "beneficios": "Assistência farmacêutica e entrega gratuita na Praia do Tombo"
  },
  {
    "id": 232,
    "nome": "Droga Raia — Av. Ademar de Barros (Helena Maria)",
    "endereco": "Av. Ademar de Barros, 2157 — Jardim Helena Maria",
    "bairro": "Santa Rosa",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11430-003",
    "telefone": "(13) 99789-9359",
    "horario": "Seg a Sáb 24h • Dom 00h–23h",
    "coords": [
      -23.9874,
      -46.2708
    ],
    "beneficios": "Farmácia Popular Credenciada — Atendimento 24h na Av. Ademar de Barros"
  },
  {
    "id": 233,
    "nome": "Drogaria São Paulo — Jardim Helena Maria",
    "endereco": "Av. Ademar de Barros, 2105 — Jardim Helena Maria",
    "bairro": "Santa Rosa",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11432-501",
    "telefone": "(13) 3389-8772",
    "horario": "Todos os dias, 07h às 23h",
    "coords": [
      -23.9877,
      -46.2703
    ],
    "beneficios": "Farmácia Popular Credenciada — Elenco gratuito e contínuo"
  },
  {
    "id": 234,
    "nome": "Farma Conde Loja 464 — Vila Santa Rosa",
    "endereco": "Av. Ademar de Barros, 2291 — Vila Santa Rosa",
    "bairro": "Santa Rosa",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11430-003",
    "telefone": "(13) 3379-1899",
    "horario": "Todos os dias, 07h às 00h",
    "coords": [
      -23.9866,
      -46.2718
    ],
    "beneficios": "Farmácia Popular Credenciada — Atendimento estendido até meia-noite"
  },
  {
    "id": 235,
    "nome": "Drogaria Santo Antônio — Unidade Santa Rosa",
    "endereco": "R. José Vaz Porto, 588 — Vila Santa Rosa",
    "bairro": "Santa Rosa",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11431-190",
    "telefone": "(13) 99732-8690",
    "horario": "Todos os dias, 08h às 22h",
    "coords": [
      -23.9829,
      -46.2752
    ],
    "beneficios": "Drogaria na Vila Santa Rosa com entrega rápida"
  },
  {
    "id": 236,
    "nome": "Farma Unique — Vila Santa Rosa (24h)",
    "endereco": "Av. Miguel Mussa Gaze, 590 — Vila Santa Rosa",
    "bairro": "Santa Rosa",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11431-120",
    "telefone": "(13) 99741-7363",
    "horario": "Atendimento 24 horas",
    "coords": [
      -23.9818,
      -46.2764
    ],
    "beneficios": "Atendimento 24 horas e delivery na Vila Santa Rosa"
  },
  {
    "id": 237,
    "nome": "Magnafarma — Vila Maia",
    "endereco": "Av. Dep. Emílio Carlos, 235 — Vila Maia",
    "bairro": "Vila Maia",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11410-140",
    "telefone": "(13) 3383-3492",
    "horario": "Seg a Sex, 08h30 às 19h",
    "coords": [
      -23.9911,
      -46.262
    ],
    "beneficios": "Farmácia de manipulação e medicamentos na Vila Maia"
  },
  {
    "id": 238,
    "nome": "Farmácia do Cidadão — Vila Júlia (SUS)",
    "endereco": "R. Marivaldo Fernandes, 275 — Vila Júlia",
    "bairro": "Vila Júlia",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11410-000",
    "telefone": "(13) 3308-6517",
    "horario": "Seg a Sex, 08h às 17h",
    "coords": [
      -23.9888,
      -46.2652
    ],
    "beneficios": "Farmácia pública municipal (SUS) — Retirada gratuita e alto custo"
  },
  {
    "id": 239,
    "nome": "Farmácia Mais Brasil — Vila Lígia",
    "endereco": "R. Agnelo Xavier, 81 — Vila Lígia",
    "bairro": "Vila Lígia",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11430-200",
    "telefone": "(13) 99788-2333",
    "horario": "Todos os dias, 08h às 23h",
    "coords": [
      -23.9845,
      -46.2682
    ],
    "beneficios": "Atendimento farmacêutico domiciliar e entrega gratuita em Guarujá"
  },
  {
    "id": 240,
    "nome": "Farmácia do Cidadão Jayro Graciola — Jardim dos Pássaros (SUS)",
    "endereco": "R. Rouxinol, 25 — Jardim dos Pássaros",
    "bairro": "Jardim dos Pássaros",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11432-150",
    "telefone": "(13) 3353-1648",
    "horario": "Seg a Sex, 08h às 17h",
    "coords": [
      -23.9742,
      -46.2665
    ],
    "beneficios": "Farmácia pública municipal (SUS) — Medicamentos gratuitos"
  },
  {
    "id": 241,
    "nome": "Drogaria Santo Antônio — Jardim Primavera",
    "endereco": "Al. das Margaridas, 295 — Jardim Primavera",
    "bairro": "Santo Antônio",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11432-240",
    "telefone": "(13) 3384-1970",
    "horario": "Seg a Sáb 08h–22h • Dom 09h–14h",
    "coords": [
      -23.9781,
      -46.2688
    ],
    "beneficios": "Medicamentos e entregas no Jardim Primavera / Santo Antônio"
  },
  {
    "id": 242,
    "nome": "Home Farma — Santo Antônio",
    "endereco": "R. das Magnólias, 385 — Jardim Primavera / Santo Antônio",
    "bairro": "Santo Antônio",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11432-320",
    "telefone": "(13) 99703-4770",
    "horario": "Todos os dias, 08h às 22h",
    "coords": [
      -23.9772,
      -46.2676
    ],
    "beneficios": "Assistência farmacêutica e entrega gratuita no bairro Santo Antônio"
  },
  {
    "id": 243,
    "nome": "Drogaria Santo Antônio — Bairro Santo Antônio",
    "endereco": "Al. das Tulipas, 660 — Bairro Santo Antônio",
    "bairro": "Santo Antônio",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11432-250",
    "telefone": "(13) 99614-4289",
    "horario": "Todos os dias, 08h às 22h",
    "coords": [
      -23.9792,
      -46.2695
    ],
    "beneficios": "Medicamentos e atendimento farmacêutico no Bairro Santo Antônio"
  },
  {
    "id": 244,
    "nome": "Rede Drogão Popular — Morrinhos",
    "endereco": "Av. Antenor Pimentel, 140 — Morrinhos",
    "bairro": "Morrinhos",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11495-000",
    "telefone": "Atendimento presencial",
    "horario": "Horário comercial",
    "coords": [
      -23.9631,
      -46.2612
    ],
    "beneficios": "Drogaria popular na Av. Antenor Pimentel — Morrinhos"
  },
  {
    "id": 245,
    "nome": "Farma Unique — Morrinhos (Av. Antenor Pimentel)",
    "endereco": "Av. Antenor Pimentel, 1653 — Morrinhos",
    "bairro": "Morrinhos",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11495-000",
    "telefone": "(13) 99741-7363",
    "horario": "Todos os dias, 08h às 22h",
    "coords": [
      -23.9585,
      -46.2584
    ],
    "beneficios": "Farmácia Popular Credenciada — Atendimento em Morrinhos"
  },
  {
    "id": 246,
    "nome": "Rede Farma Unique — Morrinhos (R. João Batista Redinha)",
    "endereco": "R. João Batista Redinha, 233 — Morrinhos",
    "bairro": "Morrinhos",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11495-017",
    "telefone": "(13) 3353-2278",
    "horario": "Todos os dias, 08h às 22h",
    "coords": [
      -23.9602,
      -46.2598
    ],
    "beneficios": "Medicamentos, genéricos e delivery em Morrinhos"
  },
  {
    "id": 247,
    "nome": "Drogaria Medifarma — Morrinhos",
    "endereco": "R. Dionísio José Lourenço, 81 — Morrinhos",
    "bairro": "Morrinhos",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11495-022",
    "telefone": "(13) 3383-4169",
    "horario": "Todos os dias, 08h às 22h",
    "coords": [
      -23.9614,
      -46.2606
    ],
    "beneficios": "Medicamentos e entregas rápidas via WhatsApp em Morrinhos"
  },
  {
    "id": 248,
    "nome": "Drogaria Kativa — Morrinhos",
    "endereco": "R. Celina Oliveira da Silva, 57 — Morrinhos",
    "bairro": "Morrinhos",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11495-015",
    "telefone": "Atendimento presencial",
    "horario": "Horário comercial",
    "coords": [
      -23.962,
      -46.2592
    ],
    "beneficios": "Assistência farmacêutica em Morrinhos"
  },
  {
    "id": 249,
    "nome": "Drogaria Santo Antônio — Morrinhos / Jardim Brasil II",
    "endereco": "R. Poeta Augusto Frederico Schmidt, 10 — Morrinhos / Jd. Brasil II",
    "bairro": "Morrinhos",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11497-545",
    "telefone": "(13) 99657-2963",
    "horario": "Seg a Sáb 08h–22h • Dom 08h–15h",
    "coords": [
      -23.9562,
      -46.2564
    ],
    "beneficios": "Medicamentos e entrega gratuita em Morrinhos e Jardim Brasil II"
  },
  {
    "id": 250,
    "nome": "Farma Unique — Perequê (Av. Rio Amazonas, 882)",
    "endereco": "Av. Rio Amazonas, 882 — Balneário Praia do Perequê",
    "bairro": "Perequê",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11446-132",
    "telefone": "(13) 3353-2278",
    "horario": "Todos os dias, 08h às 22h",
    "coords": [
      -23.9372,
      -46.1888
    ],
    "beneficios": "Drogaria e delivery no Balneário Praia do Perequê"
  },
  {
    "id": 251,
    "nome": "Farma Unique — Balneário Praia do Perequê (nº 24)",
    "endereco": "Av. Rio Amazonas, 24 — Balneário Praia do Perequê",
    "bairro": "Perequê",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11446-480",
    "telefone": "(13) 99741-7363",
    "horario": "Todos os dias, 08h às 22h",
    "coords": [
      -23.9362,
      -46.1825
    ],
    "beneficios": "Medicamentos e assistência farmacêutica no Perequê"
  },
  {
    "id": 252,
    "nome": "Drogaria Santo Antônio — Balneário Praia do Perequê",
    "endereco": "Av. Rio Amazonas, 151 — Balneário Praia do Perequê",
    "bairro": "Perequê",
    "cidade": "Guarujá",
    "uf": "SP",
    "cep": "11446-131",
    "telefone": "(13) 99808-7940",
    "horario": "Todos os dias, 08h às 22h",
    "coords": [
      -23.9366,
      -46.1838
    ],
    "beneficios": "Medicamentos e entregas rápidas na região do Perequê"
  }
];



let webFavMeds = getJsonStorage("cuidacao_web_fav_meds_v1", []);
let webAlertMeds = getJsonStorage("cuidacao_web_alert_meds_v1", []);
let webMedLimit = 30;
const webExpandedMedIds = new Set();
let webAnvisaLoaded = false;
let webAnvisaLoading = false;
let webDynamicCepUnit = null;
let webActiveCepResolved = null;
let webLatestCepRequestId = 0;

function toggleWebFavoriteMed(medId) {
  if (webFavMeds.includes(medId)) {
    webFavMeds = webFavMeds.filter(id => id !== medId);
    showToast("Removido dos favoritos.");
  } else {
    webFavMeds.push(medId);
    showToast("Salvo nos seus favoritos.");
  }
  setJsonStorage("cuidacao_web_fav_meds_v1", webFavMeds);
  renderMedicamentosList();
}

function toggleWebMedAlert(medId) {
  if (webAlertMeds.includes(medId)) {
    webAlertMeds = webAlertMeds.filter(id => id !== medId);
    showToast("Alerta desativado.");
  } else {
    webAlertMeds.push(medId);
    showToast("Alerta de chegada ativado!");
  }
  setJsonStorage("cuidacao_web_alert_meds_v1", webAlertMeds);
  renderMedicamentosList();
}

function speakWebMedicamento(medId) {
  const med = medicamentosData.find(m => m.id === medId);
  if (!med || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(`${med.nome}, ${med.dosagem}. ${med.receita}.`);
  u.lang = "pt-BR";
  window.speechSynthesis.speak(u);
  showToast("Lendo informações do medicamento...");
}

function inferAnvisaPrescription(reg, classe, appCat) {
  const txt = `${reg} ${classe}`.toUpperCase();
  if (appCat === "antibiotico" || txt.includes("ANTIBIOT") || txt.includes("ANTIMICROB")) {
    return "Receita de Controle Especial em 2 vias (1 via retida) — Validade: 10 dias (RDC 471/2021)";
  }
  if (txt.includes("ANSIOLIT") || txt.includes("ANTIDEPRESS") || txt.includes("ANTIPSICOT") || txt.includes("PSICO")) {
    return "Receita de Controle Especial (Portaria SVS/MS nº 344/98)";
  }
  if (txt.includes("BAIXO RISCO") || txt.includes("FITOTER") || txt.includes("DINAMIZADO")) {
    return "Medicamento Isento de Prescrição (MIP) ou conforme orientação farmacêutica";
  }
  return "Venda sob prescrição médica (tarja vermelha) ou MIP conforme bula oficial ANVISA";
}

async function loadAnvisaCatalog() {
  if (webAnvisaLoaded || webAnvisaLoading) return;
  webAnvisaLoading = true;
  try {
    const resp = await fetch("/medicamentos-anvisa.json");
    if (!resp.ok) return;
    const payload = await resp.json();
    const list = Array.isArray(payload && payload.itens) ? payload.itens : [];
    if (list.length === 0) return;
    webAnvisaLoaded = true;
    let nextId = 10001;
    for (let i = 0; i < list.length; i++) {
      const [nome, pa, reg, classe, appCat] = list[i];
      const doseParts = [];
      if (pa) doseParts.push(`Princípio ativo: ${pa}`);
      if (classe) doseParts.push(classe);
      medicamentosData.push({
        id: nextId++,
        nome,
        dosagem: doseParts.join(" • ") || `Categoria: ${reg || "ANVISA"}`,
        principioAtivo: pa || "",
        classe: classe || "",
        badge: `ANVISA • ${reg || "Registrado"}`,
        categoria: appCat || "outros",
        receita: inferAnvisaPrescription(reg, classe, appCat),
        docs: "Documento oficial com foto (e CPF/Receita quando exigido)",
        locais: "Farmácias e drogarias comerciais no Brasil (e SUS/Farmácia Popular quando contemplado)"
      });
    }
    applyAdminMedsState();
    renderMedicamentosList();
  } catch (_) {
  } finally {
    webAnvisaLoading = false;
  }
}

function toggleMedCardExpand(medId) {
  if (webExpandedMedIds.has(medId)) webExpandedMedIds.delete(medId);
  else webExpandedMedIds.add(medId);
  renderMedicamentosList();
}

function toggleMedTypeMenu(forceState) {
  const menu = document.getElementById("medTypeDropdownMenu");
  const btn = document.getElementById("medTypeDropdownBtn");
  if (!menu) return;
  const isOpen = menu.style.display !== "none";
  const nextOpen = typeof forceState === "boolean" ? forceState : !isOpen;
  menu.style.display = nextOpen ? "block" : "none";
  if (btn) btn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
}

function loadMoreMedicamentos() {
  webMedLimit += 30;
  renderMedicamentosList();
}

function searchMedicamentos(query) {
  currentMedQuery = query;
  webMedLimit = 30;
  renderMedicamentosList();
}

function filterMedByCategory(cat, btnEl) {
  currentMedCat = cat;
  webMedLimit = 30;
  document.querySelectorAll("[data-medfilter]").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  const typeBtn = document.getElementById("medTypeDropdownBtn");
  const typeLabel = btnEl ? btnEl.getAttribute("data-medtype") : null;
  if (typeBtn) {
    if (typeLabel) {
      typeBtn.textContent = `Tipo: ${typeLabel} ▾`;
      typeBtn.classList.add("active");
    } else {
      typeBtn.textContent = "Tipo de remédio ▾";
      typeBtn.classList.remove("active");
    }
  }
  toggleMedTypeMenu(false);
  renderMedicamentosList();
}

function renderMedicamentosList() {
  const container = document.getElementById("medicamentosListContainer");
  if (!container) return;

  const qNorm = normalizeSearchText(currentMedQuery);
  const filtered = medicamentosData.filter(m => {
    const catMatch = currentMedCat === "todos"
      ? true
      : currentMedCat === "favoritos"
        ? webFavMeds.includes(m.id)
        : m.categoria === currentMedCat;
    if (!catMatch) return false;
    if (!qNorm) return true;
    const hay = normalizeSearchText(`${m.nome} ${m.dosagem} ${m.principioAtivo || ""} ${m.classe || ""} ${m.badge || ""}`);
    return hay.includes(qNorm);
  });

  if (qNorm) {
    const scoreMed = m => {
      const nome = normalizeSearchText(m.nome);
      const pa = normalizeSearchText(m.principioAtivo || "");
      if (nome === qNorm) return 0;
      if (nome.startsWith(qNorm)) return 1;
      if (nome.includes(" " + qNorm)) return 2;
      if (pa === qNorm || pa.startsWith(qNorm)) return 3;
      if (nome.includes(qNorm)) return 4;
      return 5;
    };
    filtered.sort((a, b) => (scoreMed(a) - scoreMed(b)) || a.nome.localeCompare(b.nome, "pt-BR"));
  }

  const adminBar = isCurrentUserAdmin() ? `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; padding:10px 12px; border-radius:12px; background:rgba(21,153,71,0.12); border:1px solid var(--brand-primary);">
      <span style="font-size:calc(0.75rem * var(--font-scale)); font-weight:700; color:var(--brand-primary);">Modo Administrador • Medicamentos</span>
      <button type="button" class="pill-btn active" onclick="adminAddMedicamento()">+ Novo Medicamento</button>
    </div>
  ` : "";

  if (filtered.length === 0) {
    container.innerHTML = adminBar + `<div class="app-card" style="text-align:center; padding:18px;">Nenhum medicamento encontrado.</div>`;
    return;
  }

  const visible = filtered.slice(0, webMedLimit);
  const summary = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
      <span style="font-size:calc(0.73rem * var(--font-scale)); color:var(--text-muted); font-weight:600;">
        Exibindo ${visible.length.toLocaleString("pt-BR")} de ${filtered.length.toLocaleString("pt-BR")} medicamento(s)
      </span>
      <span style="font-size:calc(0.7rem * var(--font-scale)); color:var(--brand-primary); font-weight:700;">
        ${webAnvisaLoaded ? "Base Oficial ANVISA + SUS" : "Catálogo SUS / RENAME"}
      </span>
    </div>
  `;

  const cards = visible.map(med => {
    const isFav = webFavMeds.includes(med.id);
    const isAlert = webAlertMeds.includes(med.id);
    const isOpen = webExpandedMedIds.has(med.id);
    return `
      <article class="med-card">
        <div class="med-header" onclick="toggleMedCardExpand(${med.id})" style="cursor:pointer; user-select:none;">
          <div style="flex:1; min-width:0;">
            <h3 class="med-name">${med.nome}</h3>
            <span class="med-dose">${med.dosagem}</span>
          </div>
          <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px; flex-shrink:0;">
            <span class="badge-pill">${med.badge || "SUS / RENAME"}</span>
            <span style="font-size:calc(0.66rem * var(--font-scale)); font-weight:600; color:var(--brand-primary);">${isOpen ? "Ocultar ▲" : "Detalhes ▼"}</span>
          </div>
        </div>
        <div style="display:${isOpen ? "block" : "none"}; margin-top:8px;">
          <div class="med-meta-box">
            <div class="med-row"><strong>Receituário:</strong><span>${med.receita}</span></div>
            <div class="med-row"><strong>Documentos:</strong><span>${med.docs}</span></div>
            <div class="med-row"><strong>Unidades:</strong><span>${med.locais}</span></div>
          </div>
        </div>
        <div class="med-actions-bar" style="margin-top:10px; padding-top:8px; border-top:1px solid var(--border-color);">
          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            <button type="button" class="pill-btn ${isFav ? "active" : ""}" onclick="event.stopPropagation(); toggleWebFavoriteMed(${med.id})">${isFav ? "★ Salvo" : "☆ Salvar"}</button>
            <button type="button" class="pill-btn" onclick="event.stopPropagation(); speakWebMedicamento(${med.id})">Ouvir</button>
            <button type="button" class="pill-btn ${isAlert ? "active" : ""}" onclick="event.stopPropagation(); toggleWebMedAlert(${med.id})">${isAlert ? "✓ Alerta ativo" : "Alerta"}</button>
            ${isCurrentUserAdmin() ? `
              <button type="button" class="pill-btn" onclick="event.stopPropagation(); adminEditMedicamento(${med.id})">Editar</button>
              <button type="button" class="pill-btn" style="color:#dc2626; border-color:#fca5a5;" onclick="event.stopPropagation(); adminDeleteMedicamento(${med.id})">Excluir</button>
            ` : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");

  const rem = filtered.length - visible.length;
  const moreBtn = rem > 0 ? `<button type="button" class="btn-main" style="margin-top:10px;" onclick="loadMoreMedicamentos()">Carregar mais medicamentos (+${Math.min(30, rem)} de ${rem.toLocaleString("pt-BR")} restantes)</button>` : "";
  container.innerHTML = adminBar + summary + cards + moreBtn;
}

function renderFarmaciaPopularResults() {
  const container = document.getElementById("farmaciaPopularResultsContainer");
  const countLabel = document.getElementById("fpCountLabel");
  if (!container) return;

  const qNorm = normalizeSearchText(currentFpQuery);
  const cleanDigits = String(currentFpQuery || "").replace(/\D/g, "");
  let sourceList = webDynamicCepUnit ? [webDynamicCepUnit, ...farmaciaPopularData] : [...farmaciaPopularData];

  const filtered = sourceList.filter(item => {
    if (webDynamicCepUnit && item.id === webDynamicCepUnit.id) return true;
    if (!qNorm) return true;
    const itemCepDigits = item.cep.replace(/\D/g, "");
    const hay = normalizeSearchText(`${item.nome} ${item.endereco} ${item.bairro} ${item.cidade} ${item.cep} ${itemCepDigits}`);
    if (hay.includes(qNorm)) return true;
    if (cleanDigits.length >= 4 && itemCepDigits.startsWith(cleanDigits.slice(0, 5))) return true;
    if (webActiveCepResolved && cleanDigits.length === 8) {
      const resBairro = normalizeSearchText(webActiveCepResolved.bairro);
      const resCidade = normalizeSearchText(webActiveCepResolved.cidade);
      if (resBairro && normalizeSearchText(item.bairro).includes(resBairro)) return true;
      if (resCidade && normalizeSearchText(item.cidade) === resCidade) return true;
    }
    return false;
  });

  if (countLabel) countLabel.textContent = `${filtered.length} unidade(s) em Guarujá`;
  const adminBar = isCurrentUserAdmin() ? `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; padding:10px 12px; border-radius:12px; background:rgba(21,153,71,0.12); border:1px solid var(--brand-primary);">
      <span style="font-size:calc(0.75rem * var(--font-scale)); font-weight:700; color:var(--brand-primary);">Modo Administrador • Farmácias</span>
      <button type="button" class="pill-btn active" onclick="adminAddFarmacia()">+ Nova Farmácia</button>
    </div>
  ` : "";

  if (filtered.length === 0) {
    container.innerHTML = adminBar + `<div class="app-card" style="text-align:center; padding:18px;">Nenhuma farmácia em Guarujá encontrada para "${currentFpQuery}".</div>`;
    return;
  }

  container.innerHTML = adminBar + filtered.map(fp => `
    <div class="app-card">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
        <span class="badge-pill" style="margin:0;">Farmácia em Guarujá</span>
        <span style="font-size:calc(0.69rem * var(--font-scale)); font-weight:600; color:var(--text-muted);">CEP ${fp.cep}</span>
      </div>
      <h3 style="font-size:calc(0.86rem * var(--font-scale)); font-weight:700; margin-top:4px;">${fp.nome}</h3>
      <div class="ong-meta-list">
        <div class="ong-meta-row">${ICONS.pin}<span>${fp.endereco} — ${fp.cidade}/${fp.uf}</span></div>
        <div class="ong-meta-row">${ICONS.clock}<span>${fp.horario}</span></div>
        <div class="ong-meta-row">${ICONS.phone}<span>${fp.telefone}</span></div>
      </div>
      <p style="font-size:calc(0.72rem * var(--font-scale)); color:var(--brand-primary); font-weight:600; margin-top:8px;">${fp.beneficios}</p>
      ${isCurrentUserAdmin() ? `
        <div style="display:flex; justify-content:flex-end; gap:6px; margin-top:10px;">
          <button type="button" class="pill-btn" onclick="adminEditFarmacia(${fp.id})">Editar</button>
          <button type="button" class="pill-btn" style="color:#dc2626; border-color:#fca5a5;" onclick="adminDeleteFarmacia(${fp.id})">Excluir</button>
        </div>
      ` : ""}
    </div>
  `).join("");
}

async function lookupCepViaApi(cepDigits) {
  const statusBox = document.getElementById("fpCepApiStatus");
  const reqId = ++webLatestCepRequestId;
  if (statusBox) {
    statusBox.style.display = "block";
    statusBox.textContent = `Consultando CEP ${formatCepDigits(cepDigits)}...`;
  }
  const resolved = await fetchCepDetails(cepDigits);
  if (reqId !== webLatestCepRequestId) return;
  if (resolved && resolved.notFound) {
    webActiveCepResolved = null;
    webDynamicCepUnit = null;
    if (statusBox) statusBox.textContent = `CEP ${formatCepDigits(cepDigits)} não localizado na base nacional.`;
    renderFarmaciaPopularResults();
    return;
  }
  if (resolved) {
    webActiveCepResolved = resolved;
    const log = resolved.logradouro || "CEP geral";
    if (statusBox) {
      statusBox.innerHTML = `<strong>Endereço identificado (${resolved.cep}):</strong><br>${log} — ${resolved.bairro || "Centro"}, ${resolved.cidade}/${resolved.uf}`;
    }
    webDynamicCepUnit = null;
    renderFarmaciaPopularResults();
  }
}

function searchFarmaciaPopularLive(val) {
  currentFpQuery = val;
  const statusBox = document.getElementById("fpCepApiStatus");
  const digits = String(val || "").replace(/\D/g, "");
  if (digits.length === 8) {
    lookupCepViaApi(digits);
  } else {
    webLatestCepRequestId++;
    webActiveCepResolved = null;
    webDynamicCepUnit = null;
    if (statusBox) statusBox.style.display = "none";
  }
  renderFarmaciaPopularResults();
}

function handleFarmaciaPopularSearch(e) {
  e.preventDefault();
  const input = document.getElementById("fpSearchInput");
  if (input) searchFarmaciaPopularLive(input.value);
}

function quickFilterFarmaciaPopular(term, btnEl) {
  webLatestCepRequestId++;
  webActiveCepResolved = null;
  webDynamicCepUnit = null;
  currentFpQuery = term;
  const input = document.getElementById("fpSearchInput");
  if (input) input.value = term;
  const statusBox = document.getElementById("fpCepApiStatus");
  if (statusBox) statusBox.style.display = "none";
  document.querySelectorAll("[data-fpquick]").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderFarmaciaPopularResults();
}

window.addEventListener("DOMContentLoaded", () => {
  applyAdminMedsState();
  loadAdminFarmaciasOverrides();
  loadAnvisaCatalog();
  loadLiveHealthNews(false);
  setInterval(() => loadLiveHealthNews(false), 5 * 60 * 1000);
});
