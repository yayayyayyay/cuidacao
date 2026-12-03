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

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));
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
2. AUTENTICAÇÃO E SESSÃO OBRIGATÓRIA DO USUÁRIO
   ========================================================================== */
const DEFAULT_ACCOUNT_PREFS = {
  theme: "light",
  fontIdx: 1,
  highContrast: false,
  boldText: false,
  readingSpacing: false,
  largeTargets: false,
  reduceMotion: false,
  vlibras: false,
  prefMedAlerts: true,
  prefOngAlerts: true,
  favoriteMeds: []
};

let currentUser = getJsonStorage("cuidacao_user_session", null);

function getAccountKey(user) {
  if (!user) return "";
  return String(user.email || user.documento || "").trim().toLowerCase();
}

function getAllAccountProfiles() {
  return getJsonStorage("cuidacao_account_profiles", {});
}

function saveAccountProfileRecord(user, prefsOverride) {
  const key = getAccountKey(user);
  if (!key) return;
  const profiles = getAllAccountProfiles();
  const existing = profiles[key] || {};
  const mergedPrefs = Object.assign(
    {},
    DEFAULT_ACCOUNT_PREFS,
    existing.prefs || {},
    prefsOverride || {}
  );
  profiles[key] = {
    nome: user.nome,
    documento: user.documento,
    bairro: user.bairro,
    email: user.email,
    password: user.password || existing.password || "",
    prefs: mergedPrefs
  };
  setJsonStorage("cuidacao_account_profiles", profiles);
  return profiles[key];
}

function getCurrentAccountPrefs() {
  const key = getAccountKey(currentUser);
  if (!key) return Object.assign({}, DEFAULT_ACCOUNT_PREFS);
  const profiles = getAllAccountProfiles();
  const rec = profiles[key];
  return Object.assign({}, DEFAULT_ACCOUNT_PREFS, (rec && rec.prefs) || {});
}

function updateCurrentAccountPrefs(partialPrefs) {
  if (!currentUser) return;
  saveAccountProfileRecord(currentUser, partialPrefs);
}

function applyAccountPreferencesToUI(prefs) {
  const p = Object.assign({}, DEFAULT_ACCOUNT_PREFS, prefs || {});
  applyAppTheme(p.theme);
  applyFontScaleByIndex(p.fontIdx, false);

  const root = document.documentElement;
  root.setAttribute("data-high-contrast", p.highContrast ? "true" : "false");
  root.setAttribute("data-bold-text", p.boldText ? "true" : "false");
  root.setAttribute("data-reading-spacing", p.readingSpacing ? "true" : "false");
  root.setAttribute("data-large-targets", p.largeTargets ? "true" : "false");
  root.setAttribute("data-reduce-motion", p.reduceMotion ? "true" : "false");

  const bindChk = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.checked = Boolean(val);
  };
  bindChk("prefHighContrast", p.highContrast);
  bindChk("prefBoldText", p.boldText);
  bindChk("prefReadingSpacing", p.readingSpacing);
  bindChk("prefLargeTargets", p.largeTargets);
  bindChk("prefReduceMotion", p.reduceMotion);
  bindChk("prefVLibras", p.vlibras);
  bindChk("prefMedAlerts", p.prefMedAlerts);
  bindChk("prefOngAlerts", p.prefOngAlerts);

  toggleVLibrasWidget(Boolean(p.vlibras));
}

function saveAccountAccessibilityPrefs() {
  const readChk = (id) => Boolean(document.getElementById(id)?.checked);
  const next = {
    highContrast: readChk("prefHighContrast"),
    boldText: readChk("prefBoldText"),
    readingSpacing: readChk("prefReadingSpacing"),
    largeTargets: readChk("prefLargeTargets"),
    reduceMotion: readChk("prefReduceMotion"),
    vlibras: readChk("prefVLibras")
  };
  updateCurrentAccountPrefs(next);
  applyAccountPreferencesToUI(getCurrentAccountPrefs());
  showToast("Acessibilidade salva na sua conta.");
}

let vlibrasScriptLoaded = false;
function toggleVLibrasWidget(enabled) {
  const root = document.getElementById("vlibrasRoot");
  if (!root) return;
  root.style.display = enabled ? "block" : "none";
  if (enabled && !vlibrasScriptLoaded) {
    vlibrasScriptLoaded = true;
    const s = document.createElement("script");
    s.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    s.async = true;
    s.onload = () => {
      try {
        if (window.VLibras && window.VLibras.Widget) {
          new window.VLibras.Widget("https://vlibras.gov.br/app");
        }
      } catch (err) {}
    };
    s.onerror = () => {
      vlibrasScriptLoaded = false;
    };
    document.body.appendChild(s);
  }
}

function saveAccountNotificationPrefs() {
  const medChk = document.getElementById("prefMedAlerts");
  const ongChk = document.getElementById("prefOngAlerts");
  updateCurrentAccountPrefs({
    prefMedAlerts: medChk ? medChk.checked : true,
    prefOngAlerts: ongChk ? ongChk.checked : true
  });
  showToast("Preferências de notificação salvas na sua conta.");
}

function toggleEditProfileForm(forceState) {
  const form = document.getElementById("editProfileForm");
  const btn = document.getElementById("btnToggleEditProfile");
  if (!form) return;
  const shouldOpen = typeof forceState === "boolean" ? forceState : form.style.display === "none";
  form.style.display = shouldOpen ? "block" : "none";
  if (btn) btn.style.display = shouldOpen ? "none" : "inline-flex";
  if (shouldOpen && currentUser) {
    const nEl = document.getElementById("editProfileName");
    const bEl = document.getElementById("editProfileBairro");
    if (nEl) nEl.value = currentUser.nome || "";
    if (bEl) bEl.value = currentUser.bairro || "";
    if (nEl) nEl.focus();
  }
}

function handleProfileSave(e) {
  e.preventDefault();
  if (!currentUser) return;
  const nome = (document.getElementById("editProfileName")?.value || "").trim();
  const bairro = (document.getElementById("editProfileBairro")?.value || "").trim();
  if (!nome || !bairro) {
    showToast("Preencha nome e bairro.");
    return;
  }
  if (contemLinguagemInadequada(nome) || contemLinguagemInadequada(bairro)) {
    showToast("Ops! Linguagem inadequada detectada no perfil. Use um nome respeitoso.");
    return;
  }
  currentUser.nome = nome;
  currentUser.bairro = bairro;
  setJsonStorage("cuidacao_user_session", currentUser);
  saveAccountProfileRecord(currentUser);
  syncUserInterfaceWithSession();
  toggleEditProfileForm(false);
  showToast("Perfil da conta atualizado.");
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

function fillDemoCredentials() {
  const idInput = document.getElementById("loginIdentifier");
  const passInput = document.getElementById("loginPassword");
  if (idInput) idInput.value = "morador@cuidacao.org.br";
  if (passInput) passInput.value = "cuidacao2026";
  showToast("Credenciais de demonstração preenchidas.");
}

function handleForgotPassword() {
  const idInput = document.getElementById("loginIdentifier");
  const val = idInput ? idInput.value.trim() : "";
  if (!val) {
    showToast("Informe seu CPF, e-mail ou Cartão SUS para recuperar o acesso.");
    if (idInput) idInput.focus();
    return;
  }
  showToast(`Instruções de redefinição enviadas para ${val}.`);
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const identifier = document.getElementById("loginIdentifier").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!identifier || !password) {
    showToast("Preencha suas credenciais para acessar.");
    return;
  }

  let displayName = identifier.includes("@")
    ? identifier.split("@")[0].replace(/[._-]/g, " ")
    : "Morador Autenticado";

  displayName = displayName.replace(/\b\w/g, l => l.toUpperCase());

  const profiles = getAllAccountProfiles();
  const existingProfile = profiles[identifier.toLowerCase()];

  if (existingProfile && existingProfile.password && existingProfile.password !== password) {
    showToast("Senha incorreta para esta conta.");
    return;
  }

  currentUser = existingProfile
    ? {
        nome: existingProfile.nome,
        documento: existingProfile.documento,
        bairro: existingProfile.bairro,
        email: existingProfile.email
      }
    : {
        nome: displayName,
        documento: identifier,
        bairro: "Vicente de Carvalho",
        email: identifier
      };

  saveAccountProfileRecord(currentUser);
  setJsonStorage("cuidacao_user_session", currentUser);
  completeAuthentication(`Bem-vindo(a), ${currentUser.nome}.`);
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const nome = document.getElementById("regName").value.trim();
  const doc = document.getElementById("regDoc").value.trim();
  const bairro = document.getElementById("regBairro").value;
  const regPass = (document.getElementById("regPassword")?.value || "").trim();

  if (!nome || !doc || regPass.length < 6) {
    showToast("Preencha todos os campos e use uma senha de pelo menos 6 caracteres.");
    return;
  }
  if (contemLinguagemInadequada(nome) || contemLinguagemInadequada(doc)) {
    showToast("Ops! Linguagem inadequada detectada no cadastro. Use dados respeitosos.");
    return;
  }

  const profiles = getAllAccountProfiles();
  if (profiles[doc.toLowerCase()] && profiles[doc.toLowerCase()].password) {
    showToast("Já existe uma conta cadastrada com este documento. Faça login.");
    switchAuthTab("login");
    return;
  }

  currentUser = {
    nome,
    documento: doc,
    bairro,
    email: doc,
    password: regPass
  };

  saveAccountProfileRecord(currentUser, Object.assign({}, DEFAULT_ACCOUNT_PREFS));
  setJsonStorage("cuidacao_user_session", currentUser);
  completeAuthentication(`Cadastro concluído. Bem-vindo(a), ${currentUser.nome}.`);
}

function completeAuthentication(toastMsg) {
  const overlay = document.getElementById("loginScreenOverlay");
  if (overlay) overlay.classList.add("hidden");
  syncUserInterfaceWithSession();
  applyAccountPreferencesToUI(getCurrentAccountPrefs());
  if (typeof renderDenunciasHistory === "function") renderDenunciasHistory();
  if (typeof renderCommunityFeed === "function") renderCommunityFeed();
  if (typeof renderMedicamentosList === "function") renderMedicamentosList();
  openAppScreen("inicio");
  if (toastMsg) showToast(toastMsg);
}

function handleLogout() {
  currentUser = null;
  setStorage("cuidacao_user_session", "");
  toggleEditProfileForm(false);
  applyAccountPreferencesToUI(DEFAULT_ACCOUNT_PREFS);
  if (typeof renderDenunciasHistory === "function") renderDenunciasHistory();
  if (typeof renderCommunityFeed === "function") renderCommunityFeed();
  const overlay = document.getElementById("loginScreenOverlay");
  if (overlay) overlay.classList.remove("hidden");
  switchAuthTab("login");
  showToast("Sessão encerrada. Preferências padrão restauradas.");
}

function syncUserInterfaceWithSession() {
  const overlay = document.getElementById("loginScreenOverlay");
  if (!currentUser) {
    if (overlay) overlay.classList.remove("hidden");
    return;
  }

  if (overlay) overlay.classList.add("hidden");

  const firstName = currentUser.nome.split(" ")[0];
  const welcomeEl = document.getElementById("welcomeHeaderTitle");
  if (welcomeEl) {
    welcomeEl.innerHTML = `Olá, ${firstName}! Como podemos<br>cuidar de você hoje?`;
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
  if (metaEl) metaEl.textContent = `${currentUser.bairro} • Doc: ${currentUser.documento}`;

  const postAutorInput = document.getElementById("postAutor");
  if (postAutorInput) {
    postAutorInput.value = currentUser.nome;
  }
}

function toggleQuickThemeFromLogin() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  applyAppTheme(next);
}

/* ==========================================================================
3. SISTEMA DE NOTIFICAÇÕES DE CHEGADA DE MEDICAMENTOS
   ========================================================================== */
const defaultNotifications = [
  {
    id: 501,
    tipo: "medicamento",
    medicamento: "Losartana Potássica 50 mg",
    farmacia: "Farmácia Polo Vicente de Carvalho",
    mensagem: "O medicamento solicitado chegou ao estoque e encontra-se disponível para retirada gratuita mediante apresentação de receita e Cartão SUS.",
    data: "Hoje, 09:40",
    lida: false,
    targetScreen: "saude"
  },
  {
    id: 502,
    tipo: "medicamento",
    medicamento: "Cloridrato de Metformina 850 mg",
    farmacia: "Farmácia Básica Vila Maia",
    mensagem: "Reposição confirmada na unidade. Compareça com documento oficial com foto e receita atualizada.",
    data: "Ontem, 16:15",
    lida: false,
    targetScreen: "saude"
  },
  {
    id: 503,
    tipo: "fiscalizacao",
    medicamento: "",
    farmacia: "Fiscalização Ambiental",
    mensagem: "Protocolo #DEN-482103 atualizado: Equipe técnica acionada para vistoria e remoção de resíduos no Paecara.",
    data: "27 Out",
    lida: true,
    targetScreen: "denuncias"
  }
];

let notificationsList = getJsonStorage("cuidacao_notifications", defaultNotifications);
let subscribedMedAlerts = getJsonStorage("cuidacao_med_alerts", [1]);
let currentNotifFilter = "todas";

function saveNotificationsState() {
  setJsonStorage("cuidacao_notifications", notificationsList);
  setJsonStorage("cuidacao_med_alerts", subscribedMedAlerts);
  updateNotificationBadge();
}

function updateNotificationBadge() {
  const badge = document.getElementById("notifBadge");
  if (!badge) return;
  const unreadCount = notificationsList.filter(n => !n.lida).length;
  badge.style.display = unreadCount > 0 ? "block" : "none";
}

function renderNotificationsList() {
  const container = document.getElementById("notificationsListContainer");
  const summary = document.getElementById("notifSheetSummary");
  if (!container) return;

  const unreadCount = notificationsList.filter(n => !n.lida).length;
  if (summary) {
    summary.textContent = unreadCount > 0
      ? `${unreadCount} notificação(ões) pendente(s) de leitura`
      : "Todas as notificações foram lidas";
  }

  const filtered = currentNotifFilter === "naolidas"
    ? notificationsList.filter(n => !n.lida)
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
    const isMed = notif.tipo === "medicamento";
    return `
      <div class="app-card notif-card ${notif.lida ? 'read' : 'unread'}">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
          <span class="badge-pill" style="margin:0;">${notif.farmacia}</span>
          <span style="font-size:calc(0.68rem * var(--font-scale)); font-weight:600; color:${notif.lida ? 'var(--text-muted)' : 'var(--brand-primary)'};">
            ${notif.lida ? 'Lida' : 'Nova'} • ${notif.data}
          </span>
        </div>

        ${isMed ? `
          <h4 style="font-size:calc(0.84rem * var(--font-scale)); font-weight:700; color:var(--text-primary); margin-top:4px;">
            Medicamento: ${notif.medicamento}
          </h4>
          <p style="font-size:calc(0.74rem * var(--font-scale)); font-weight:600; color:var(--brand-primary); margin-top:2px;">
            Unidade: ${notif.farmacia}
          </p>
        ` : ''}

        <p style="font-size:calc(0.75rem * var(--font-scale)); color:var(--text-secondary); margin-top:4px; line-height:1.4;">
          ${notif.mensagem}
        </p>

        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:10px;">
          <button
            type="button"
            class="pill-btn"
            style="padding:4px 10px; font-size:calc(0.7rem * var(--font-scale));"
            onclick="closeNotificationsSheet(); openAppScreen('${notif.targetScreen || 'saude'}');"
          >
            Acessar seção
          </button>

          ${!notif.lida ? `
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

function setNotifFilter(filter) {
  currentNotifFilter = filter;
  const btnAll = document.getElementById("notifFilterAll");
  const btnUnread = document.getElementById("notifFilterUnread");
  if (btnAll) btnAll.classList.toggle("active", filter === "todas");
  if (btnUnread) btnUnread.classList.toggle("active", filter === "naolidas");
  renderNotificationsList();
}

function markNotificationAsRead(id) {
  const item = notificationsList.find(n => n.id === id);
  if (item && !item.lida) {
    item.lida = true;
    saveNotificationsState();
    renderNotificationsList();
    showToast("Notificação marcada como lida.");
  }
}

function markAllNotificationsRead() {
  let changed = false;
  notificationsList.forEach(n => {
    if (!n.lida) {
      n.lida = true;
      changed = true;
    }
  });
  saveNotificationsState();
  renderNotificationsList();
  showToast(changed ? "Todas as notificações foram marcadas como lidas." : "Não há notificações pendentes.");
}

function toggleMedArrivalAlert(medId) {
  const med = medicamentosData.find(m => m.id === medId);
  if (!med) return;

  const idx = subscribedMedAlerts.indexOf(medId);
  if (idx === -1) {
    subscribedMedAlerts.push(medId);
    const farmaciaUnidade = med.locais.split(" e ")[0] || "Farmácia Polo Municipal";

    notificationsList.unshift({
      id: Date.now(),
      tipo: "medicamento",
      medicamento: `${med.nome} (${med.dosagem})`,
      farmacia: farmaciaUnidade,
      mensagem: `Chegada confirmada: O medicamento ${med.nome} solicitado está disponível para retirada na unidade ${farmaciaUnidade}.`,
      data: "Agora mesmo",
      lida: false,
      targetScreen: "saude"
    });

    saveNotificationsState();
    renderMedicamentosList();
    renderNotificationsList();
    showToast(`Alerta ativado e notificação enviada para ${med.nome}.`);
  } else {
    subscribedMedAlerts.splice(idx, 1);
    saveNotificationsState();
    renderMedicamentosList();
    showToast(`Alerta desativado para ${med.nome}.`);
  }
}

function requestCustomMedNotification(medName) {
  const cleanName = (medName || "").trim();
  if (!cleanName) return;
  if (contemLinguagemInadequada(cleanName)) {
    showToast("Ops! Linguagem inadequada detectada. Informe o nome correto do medicamento.");
    return;
  }

  notificationsList.unshift({
    id: Date.now(),
    tipo: "medicamento",
    medicamento: cleanName,
    farmacia: "Farmácia Polo Vicente de Carvalho",
    mensagem: `O medicamento monitorado (${cleanName}) foi recebido na Farmácia Polo Vicente de Carvalho. Apresente documento com foto, Cartão SUS e receita médica.`,
    data: "Agora mesmo",
    lida: false,
    targetScreen: "saude"
  });

  saveNotificationsState();
  renderNotificationsList();
  showToast(`Monitoramento registrado para "${cleanName}". Verifique as notificações.`);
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
let currentMedLimit = 30;
const expandedMedIds = new Set();
let anvisaCatalogLoaded = false;
let anvisaCatalogLoading = false;
let anvisaCatalogTotal = 0;

function inferAnvisaPrescription(reg, classe, appCat) {
  const txt = `${reg} ${classe}`.toUpperCase();
  if (appCat === "antibiotico" || txt.includes("ANTIBIOT") || txt.includes("ANTIMICROB")) {
    return "Receita de Controle Especial em 2 vias (1 via retida) — Validade: 10 dias (RDC 471/2021)";
  }
  if (txt.includes("ANSIOLIT") || txt.includes("ANTIDEPRESS") || txt.includes("ANTIPSICOT") || txt.includes("ANTICONVULSIV") || txt.includes("PSICO") || txt.includes("ENTORPECENT")) {
    return "Receita de Controle Especial / Notificação de Receita (Portaria SVS/MS nº 344/98)";
  }
  if (txt.includes("BAIXO RISCO") || txt.includes("FITOTER") || txt.includes("DINAMIZADO")) {
    return "Medicamento Isento de Prescrição (MIP) ou conforme orientação farmacêutica na embalagem";
  }
  return "Venda sob prescrição médica (tarja vermelha) ou MIP conforme bula oficial ANVISA";
}

async function loadAnvisaCatalog() {
  if (anvisaCatalogLoaded || anvisaCatalogLoading) return;
  anvisaCatalogLoading = true;
  try {
    const resp = await fetch("./medicamentos-anvisa.json");
    if (!resp.ok) return;
    const payload = await resp.json();
    const list = Array.isArray(payload && payload.itens) ? payload.itens : [];
    if (list.length === 0) return;

    anvisaCatalogLoaded = true;
    anvisaCatalogTotal = list.length;

    let nextId = 10001;
    for (let i = 0; i < list.length; i++) {
      const [nome, pa, reg, classe, appCat] = list[i];
      const doseParts = [];
      if (pa) doseParts.push(`Princípio ativo: ${pa}`);
      if (classe) doseParts.push(classe);
      medicamentosData.push({
        id: nextId++,
        nome: nome,
        dosagem: doseParts.join(" • ") || `Categoria regulatória: ${reg || "ANVISA"}`,
        principioAtivo: pa || "",
        classe: classe || "",
        badge: `ANVISA • ${reg || "Registrado"}`,
        categoria: appCat || "outros",
        receita: inferAnvisaPrescription(reg, classe, appCat),
        docs: "Documento oficial com foto (e CPF/Receita quando exigido na farmácia ou Farmácia Popular)",
        locais: "Farmácias e drogarias comerciais em todo o Brasil (e SUS/Farmácia Popular quando contemplado)"
      });
    }
    renderMedicamentosList();
  } catch (_) {
    // Mantém catálogo base SUS/RENAME caso o arquivo JSON ainda não esteja presente
  } finally {
    anvisaCatalogLoading = false;
  }
}

function loadMoreMedicamentos() {
  currentMedLimit += 30;
  renderMedicamentosList();
}

function renderMedicamentosList() {
  const container = document.getElementById("medicamentosListContainer");
  if (!container) return;

  const favMeds = Array.isArray(getCurrentAccountPrefs().favoriteMeds)
    ? getCurrentAccountPrefs().favoriteMeds
    : [];

  const qNorm = typeof normalizeSearchText === "function"
    ? normalizeSearchText(currentMedQuery)
    : currentMedQuery.toLowerCase().trim();

  const filtered = medicamentosData.filter(m => {
    const catMatch = currentMedCat === "todos"
      ? true
      : currentMedCat === "favoritos"
        ? favMeds.includes(m.id)
        : m.categoria === currentMedCat;

    if (!catMatch) return false;
    if (!qNorm) return true;

    const hay = typeof normalizeSearchText === "function"
      ? normalizeSearchText(`${m.nome} ${m.dosagem} ${m.principioAtivo || ""} ${m.classe || ""} ${m.badge || ""}`)
      : `${m.nome} ${m.dosagem} ${m.principioAtivo || ""} ${m.classe || ""}`.toLowerCase();
    return hay.includes(qNorm);
  });

  if (qNorm) {
    const norm = typeof normalizeSearchText === "function"
      ? normalizeSearchText
      : s => String(s || "").toLowerCase().trim();
    const scoreMed = m => {
      const nome = norm(m.nome);
      const pa = norm(m.principioAtivo || "");
      if (nome === qNorm) return 0;
      if (nome.startsWith(qNorm + " ") || nome.startsWith(qNorm + "+") || nome.startsWith(qNorm)) return 1;
      if (nome.includes(" " + qNorm)) return 2;
      if (pa === qNorm || pa.startsWith(qNorm + " ") || pa.startsWith(qNorm + "+")) return 3;
      if (nome.includes(qNorm)) return 4;
      if (pa.includes(" " + qNorm)) return 5;
      return 6;
    };
    filtered.sort((a, b) => {
      const diff = scoreMed(a) - scoreMed(b);
      if (diff !== 0) return diff;
      return a.nome.localeCompare(b.nome, "pt-BR");
    });
  }

  if (filtered.length === 0 && currentMedCat === "favoritos" && !currentMedQuery.trim()) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:20px 14px;">
        <p style="font-size:calc(0.83rem * var(--font-scale)); font-weight:700; color:var(--text-secondary); margin-bottom:4px;">
          Nenhum medicamento salvo nos seus favoritos ainda.
        </p>
        <span style="font-size:calc(0.74rem * var(--font-scale)); color:var(--text-muted); display:block;">
          Toque na estrela "Salvar" em qualquer remédio de uso contínuo para encontrá-lo rapidamente aqui.
        </span>
      </div>
    `;
    return;
  }

  if (filtered.length === 0) {
    const safeQuery = currentMedQuery.replace(/"/g, "&quot;");
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:20px 14px;">
        <p style="font-size:calc(0.83rem * var(--font-scale)); font-weight:700; color:var(--text-secondary); margin-bottom:4px;">
          Nenhum item localizado para "${safeQuery}".
        </p>
        <span style="font-size:calc(0.74rem * var(--font-scale)); color:var(--text-muted); display:block; margin-bottom:12px;">
          Solicite o monitoramento abaixo para receber um aviso assim que o medicamento chegar à rede municipal.
        </span>
        <button type="button" class="btn-main" onclick="requestCustomMedNotification('${safeQuery.replace(/'/g, "\\'")}')">
          Notificar chegada de "${safeQuery}"
        </button>
      </div>
    `;
    return;
  }

  const visibleItems = filtered.slice(0, currentMedLimit);
  const summaryBanner = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; padding:0 2px;">
      <span style="font-size:calc(0.72rem * var(--font-scale)); font-weight:600; color:var(--text-muted);">
        Exibindo ${visibleItems.length.toLocaleString("pt-BR")} de ${filtered.length.toLocaleString("pt-BR")} medicamento(s)
      </span>
      <span style="font-size:calc(0.68rem * var(--font-scale)); font-weight:700; color:var(--brand-primary);">
        ${anvisaCatalogLoaded ? "Base Oficial ANVISA + SUS" : "Catálogo SUS / RENAME"}
      </span>
    </div>
  `;

  const cardsHtml = visibleItems.map(med => {
    const isSubscribed = subscribedMedAlerts.includes(med.id);
    const isFav = favMeds.includes(med.id);
    const isOpen = expandedMedIds.has(med.id);
    const badgeLabel = med.badge || "SUS / RENAME";
    return `
      <article class="med-card" data-med-id="${med.id}">
        <div
          class="med-header"
          onclick="toggleMedCardExpand(${med.id})"
          role="button"
          tabindex="0"
          aria-expanded="${isOpen ? 'true' : 'false'}"
          style="cursor:pointer; user-select:none;"
        >
          <div style="flex:1; min-width:0;">
            <h3 class="med-name">${med.nome}</h3>
            <span class="med-dose">${med.dosagem}</span>
          </div>
          <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px; flex-shrink:0;">
            <span class="badge-pill">${badgeLabel}</span>
            <span style="font-size:calc(0.66rem * var(--font-scale)); font-weight:600; color:var(--brand-primary);">
              ${isOpen ? 'Ocultar ▲' : 'Detalhes ▼'}
            </span>
          </div>
        </div>

        <div class="med-details-collapse" style="display:${isOpen ? 'block' : 'none'}; margin-top:8px;">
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
              <strong>Unidades:</strong>
              <span>${med.locais}</span>
            </div>
          </div>
          <div style="margin-top:8px;">
            <span class="status-indicator" aria-label="Status: ${med.badge ? 'Registro ativo ANVISA' : 'Disponível na rede'}">
              <span class="status-dot" aria-hidden="true"></span>
              <span class="status-symbol" aria-hidden="true">${ICONS.check}</span>
              <span>${med.badge ? 'Registro ativo ANVISA' : 'Disponível na rede'}</span>
            </span>
          </div>
        </div>

        <div class="med-actions-bar" style="margin-top:10px; padding-top:8px; border-top:1px solid var(--border-color);">
          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center; width:100%;">
            <button
              type="button"
              class="pill-btn ${isFav ? 'active' : ''}"
              onclick="event.stopPropagation(); toggleFavoriteMed(${med.id})"
              aria-label="${isFav ? 'Remover dos meus remédios' : 'Salvar em meus remédios'}"
            >
              ${isFav ? ICONS.starFilled : ICONS.starOutline}
              <span>${isFav ? 'Salvo' : 'Salvar'}</span>
            </button>
            <button
              type="button"
              class="pill-btn tts-btn"
              onclick="event.stopPropagation(); speakMedicamento(${med.id}, this)"
              aria-label="Ouvir informações de ${med.nome}"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              </svg>
              <span>Ouvir</span>
            </button>
            <button
              type="button"
              class="pill-btn ${isSubscribed ? 'active' : ''}"
              onclick="event.stopPropagation(); toggleMedArrivalAlert(${med.id})"
            >
              ${isSubscribed ? ICONS.check : ICONS.bell}
              <span>${isSubscribed ? 'Alerta ativo' : 'Alerta'}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  const remaining = filtered.length - visibleItems.length;
  const loadMoreBtn = remaining > 0 ? `
    <button
      type="button"
      class="btn-main"
      style="margin-top:10px;"
      onclick="loadMoreMedicamentos()"
    >
      Carregar mais medicamentos (+${Math.min(30, remaining)} de ${remaining.toLocaleString("pt-BR")} restantes)
    </button>
  ` : "";

  container.innerHTML = summaryBanner + cardsHtml + loadMoreBtn;
}

function searchMedicamentos(query) {
  currentMedQuery = query;
  currentMedLimit = 30;
  renderMedicamentosList();
}

function toggleMedCardExpand(medId) {
  if (expandedMedIds.has(medId)) {
    expandedMedIds.delete(medId);
  } else {
    expandedMedIds.add(medId);
  }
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

function filterMedByCategory(cat, btnEl) {
  currentMedCat = cat;
  currentMedLimit = 30;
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

let currentFpQuery = "";
let dynamicCepUnit = null;
let activeCepResolved = null;
let latestCepRequestId = 0;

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

function renderFarmaciaPopularResults() {
  const container = document.getElementById("farmaciaPopularResultsContainer");
  const countLabel = document.getElementById("fpCountLabel");
  if (!container) return;

  const qNorm = normalizeSearchText(currentFpQuery);
  const cleanDigits = String(currentFpQuery || "").replace(/\D/g, "");

  let sourceList = [...farmaciaPopularData];
  if (dynamicCepUnit) {
    sourceList = [dynamicCepUnit, ...sourceList];
  }

  const filtered = sourceList.filter(item => {
    if (dynamicCepUnit && item.id === dynamicCepUnit.id) return true;
    if (!qNorm) return true;

    const itemCepDigits = item.cep.replace(/\D/g, "");
    const haystack = normalizeSearchText(
      `${item.nome} ${item.endereco} ${item.bairro} ${item.cidade} ${item.uf} ${item.cep} ${itemCepDigits}`
    );
    const textMatch = haystack.includes(qNorm);
    const cepPrefixMatch = cleanDigits.length >= 4 && itemCepDigits.startsWith(cleanDigits.slice(0, 5));

    let resolvedCityMatch = false;
    if (activeCepResolved && cleanDigits.length === 8) {
      const resBairro = normalizeSearchText(activeCepResolved.bairro);
      const resCidade = normalizeSearchText(activeCepResolved.cidade);
      const itemBairro = normalizeSearchText(item.bairro);
      const itemCidade = normalizeSearchText(item.cidade);
      const hasBairroInCity = resBairro && farmaciaPopularData.some(
        f => normalizeSearchText(f.bairro) === resBairro && normalizeSearchText(f.cidade) === resCidade
      );
      if (hasBairroInCity) {
        resolvedCityMatch = itemBairro === resBairro && itemCidade === resCidade;
      } else if (resCidade) {
        resolvedCityMatch = itemCidade === resCidade;
      }
    }

    return textMatch || cepPrefixMatch || resolvedCityMatch;
  });

  if (countLabel) {
    countLabel.textContent = `${filtered.length} unidade(s)`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:18px 12px;">
        <p style="font-size:calc(0.8rem * var(--font-scale)); font-weight:600; color:var(--text-secondary);">
          Nenhuma unidade localizada para "${currentFpQuery}".
        </p>
        <span style="font-size:calc(0.72rem * var(--font-scale)); color:var(--text-muted);">
          Informe um CEP válido de 8 dígitos, bairro ou município.
        </span>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(fp => `
    <div class="app-card">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
        <span class="badge-pill" style="margin:0;">Farmácia Popular Credenciada</span>
        <span style="font-size:calc(0.69rem * var(--font-scale)); font-weight:600; color:var(--text-muted);">CEP ${fp.cep}</span>
      </div>
      <h3 style="font-size:calc(0.86rem * var(--font-scale)); font-weight:700; color:var(--text-primary); margin-top:4px;">
        ${fp.nome}
      </h3>
      <div class="ong-meta-list">
        <div class="ong-meta-row">
          ${ICONS.pin}
          <span>${fp.endereco} — ${fp.cidade}/${fp.uf}</span>
        </div>
        <div class="ong-meta-row">
          ${ICONS.clock}
          <span>${fp.horario}</span>
        </div>
        <div class="ong-meta-row">
          ${ICONS.phone}
          <span>${fp.telefone}</span>
        </div>
      </div>
      <p style="font-size:calc(0.72rem * var(--font-scale)); color:var(--brand-primary); font-weight:600; margin-top:8px;">
        ${fp.beneficios}
      </p>
      <div style="display:flex; justify-content:flex-end; margin-top:10px;">
        <button
          type="button"
          class="pill-btn active"
          onclick="focusFarmaciaPopularOnMap(${fp.id})"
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
  const requestId = ++latestCepRequestId;

  if (statusBox) {
    statusBox.style.display = "block";
    statusBox.textContent = `Consultando CEP ${formatCepDigits(cepDigits)}...`;
  }

  const resolved = await fetchCepDetails(cepDigits);
  if (requestId !== latestCepRequestId) return;

  if (resolved && resolved.notFound) {
    activeCepResolved = null;
    dynamicCepUnit = null;
    if (statusBox) {
      statusBox.textContent = `CEP ${formatCepDigits(cepDigits)} não localizado na base nacional. Verifique os 8 números informados.`;
    }
    renderFarmaciaPopularResults();
    return;
  }

  if (resolved) {
    activeCepResolved = resolved;
    const bairro = resolved.bairro || "Centro";
    const cidade = resolved.cidade || "Guarujá";
    const uf = resolved.uf || "SP";
    const logradouro = resolved.logradouro || "CEP geral do município";

    if (statusBox) {
      statusBox.innerHTML = `
        <strong>Endereço identificado (${resolved.cep}):</strong><br>
        ${logradouro} — ${bairro}, ${cidade}/${uf}
      `;
    }

    const hasCityMatch = farmaciaPopularData.some(
      f => normalizeSearchText(f.cidade) === normalizeSearchText(cidade)
    );

    if (!hasCityMatch) {
      dynamicCepUnit = {
        id: 999,
        nome: `Rede Credenciada Farmácia Popular — ${bairro}`,
        endereco: `Região de ${logradouro} — ${bairro}`,
        bairro: bairro,
        cidade: cidade,
        uf: uf,
        cep: resolved.cep,
        telefone: "136 (Ouvidoria SUS)",
        horario: "Seg a Sáb, 08h às 20h",
        coords: resolved.coords || [-23.9750, -46.2550],
        beneficios: "Atendimento pelo Programa Farmácia Popular mediante CPF, documento com foto e receita médica"
      };
    } else {
      dynamicCepUnit = null;
    }

    renderFarmaciaPopularResults();
  } else {
    activeCepResolved = null;
    dynamicCepUnit = null;
    if (statusBox) {
      statusBox.textContent = "Não foi possível consultar o servidor de CEP agora. Verifique sua conexão e tente novamente.";
    }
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
    latestCepRequestId++;
    activeCepResolved = null;
    dynamicCepUnit = null;
    if (statusBox) statusBox.style.display = "none";
  }

  renderFarmaciaPopularResults();
}

function handleFarmaciaPopularSearch(e) {
  e.preventDefault();
  const input = document.getElementById("fpSearchInput");
  if (!input) return;
  searchFarmaciaPopularLive(input.value);
}

function quickFilterFarmaciaPopular(term, btnEl) {
  latestCepRequestId++;
  activeCepResolved = null;
  dynamicCepUnit = null;
  currentFpQuery = term;
  const input = document.getElementById("fpSearchInput");
  if (input) input.value = term;
  const statusBox = document.getElementById("fpCepApiStatus");
  if (statusBox) statusBox.style.display = "none";

  document.querySelectorAll("[data-fpquick]").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderFarmaciaPopularResults();
}

function focusFarmaciaPopularOnMap(id) {
  const allUnits = dynamicCepUnit ? [dynamicCepUnit, ...farmaciaPopularData] : farmaciaPopularData;
  const unit = allUnits.find(u => u.id === id);
  if (!unit) return;

  openAppScreen("mapa");
  const popFilterBtn = document.querySelector('[data-mapfilter="popular"]');
  filterMapPoints("popular", popFilterBtn);

  setTimeout(() => {
    if (leafletMapInstance && unit.coords) {
      leafletMapInstance.setView(unit.coords, 15, { animate: true });
    }
    showToast(`Localização destacada: ${unit.nome}`);
  }, 220);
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
    img.src = "";
    img.removeAttribute("data-attached");
  }
  if (wrap) wrap.style.display = "none";
}

/* ==========================================================================
7. NOTÍCIAS, COMUNIDADE, SISTEMA DE APOIO E FEEDBACKS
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
  if (typeof stopSpeaking === "function") stopSpeaking();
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

          <button
            type="button"
            onclick="speakCommunityPost(${post.id}, this)"
            class="pill-btn tts-btn"
            style="padding:5px 11px;"
            aria-label="Ouvir comunicado de ${post.autor}"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
            <span>Ouvir</span>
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
  if (!currentUser) {
      showToast("Faça login para apoiar.");
      return;
  }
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
  if(!currentUser) {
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
  if (!currentUser) return;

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
  closeMuralForm();
  showToast("Comunicado publicado no mural comunitário.");
}

function openMuralForm() {
  const listView = document.getElementById("comunidadeListView");
  const formView = document.getElementById("muralFormView");
  if (listView) listView.style.display = "none";
  if (formView) formView.style.display = "block";
  if (currentUser) {
    const autorEl = document.getElementById("postAutor");
    if (autorEl) autorEl.value = currentUser.nome;
  }
  const scrollArea = document.getElementById("mainScrollArea");
  if (scrollArea) scrollArea.scrollTop = 0;
}

function closeMuralForm() {
  const listView = document.getElementById("comunidadeListView");
  const formView = document.getElementById("muralFormView");
  if (formView) formView.style.display = "none";
  if (listView) listView.style.display = "block";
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

const defaultDenunciasHistory = [
  {
    id: 1,
    protocolo: "DEN-482103",
    categoria: "Ambiental",
    tipo: "Descarte irregular de resíduos sólidos ou entulho",
    local: "R. Brg. Eduardo Gomes, próx. nº 480 — Paecara",
    descricao: "Acúmulo de resíduos de construção civil obstruindo a drenagem pluvial e o passeio público.",
    imagem: "",
    coords: [-23.9438, -46.2865],
    status: "Equipe técnica acionada",
    autorEmail: "sistema"
  },
  {
    id: 2,
    protocolo: "DEN-319502",
    categoria: "Proteção Animal",
    tipo: "Abandono de animal em via pública ou imóvel desocupado",
    local: "Praça central — Vila Maia",
    descricao: "Animal de porte médio sem tutor identificado necessitando de acolhimento e triagem veterinária.",
    imagem: "",
    coords: [-23.9895, -46.2610],
    status: "Em análise técnica",
    autorEmail: "sistema"
  }
];

let denunciasHistory = getJsonStorage("cuidacao_denuncias", defaultDenunciasHistory);

function populateDenunciaOptions(preferredGroup) {
  const select = document.getElementById("denunciaSelectTipo");
  if (!select) return;

  const ambOpts = denunciaTypes.ambiental
    .map(opt => `<option value="${opt}" data-cat="Ambiental">${opt}</option>`)
    .join("");
  const aniOpts = denunciaTypes.animal
    .map(opt => `<option value="${opt}" data-cat="Proteção Animal">${opt}</option>`)
    .join("");

  select.innerHTML = `
    <optgroup label="Ocorrência Ambiental">${ambOpts}</optgroup>
    <optgroup label="Proteção e Bem-Estar Animal">${aniOpts}</optgroup>
    <optgroup label="Outra Ocorrência"><option value="Outros" data-cat="Outros">Outros</option></optgroup>
  `;

  if (preferredGroup === "animal" && denunciaTypes.animal.length > 0) {
    select.value = denunciaTypes.animal[0];
  } else if (denunciaTypes.ambiental.length > 0) {
    select.value = denunciaTypes.ambiental[0];
  }
  handleDenunciaTipoChange();
}

function handleDenunciaTipoChange() {
  const select = document.getElementById("denunciaSelectTipo");
  const outroWrap = document.getElementById("denunciaOutroWrap");
  const outroInput = document.getElementById("denunciaOutroInput");
  if (!select || !outroWrap || !outroInput) return;

  const isOutros = select.value === "Outros";
  outroWrap.style.display = isOutros ? "flex" : "none";
  outroInput.required = isOutros;
  if (isOutros) {
    outroInput.focus();
  } else {
    outroInput.value = "";
  }
}

function openDenunciaForm(preferredGroup) {
  const listView = document.getElementById("denunciasListView");
  const formView = document.getElementById("denunciaFormView");
  populateDenunciaOptions(preferredGroup);
  if (listView) listView.style.display = "none";
  if (formView) formView.style.display = "block";
  const scrollArea = document.getElementById("mainScrollArea");
  if (scrollArea) scrollArea.scrollTop = 0;
}

function closeDenunciaForm() {
  const listView = document.getElementById("denunciasListView");
  const formView = document.getElementById("denunciaFormView");
  if (formView) formView.style.display = "none";
  if (listView) listView.style.display = "block";
}

function selectDenunciaType(type) {
  openAppScreen("denuncias");
  openDenunciaForm(type);
}

let lastCapturedDenunciaCoords = null;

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
  const locInput = document.getElementById("denunciaLocalInput");
  if (!locInput) return;

  if (!navigator.geolocation) {
    locInput.value = "Localização via navegador não suportada";
    return;
  }

  showToast("Obtendo endereço via GPS...");
  locInput.value = "Buscando endereço pela sua localização...";

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude.toFixed(5);
      const lng = position.coords.longitude.toFixed(5);
      lastCapturedDenunciaCoords = [parseFloat(lat), parseFloat(lng)];

      const endereco = await reverseGeocodeCoords(lat, lng);
      if (endereco) {
        locInput.value = endereco;
        showToast("Endereço capturado via GPS com sucesso.");
      } else {
        locInput.value = `Lat: ${lat}, Lng: ${lng} (GPS)`;
        showToast("Coordenadas capturadas (não foi possível obter o nome da rua).");
      }
    },
    () => {
      locInput.value = "";
      showToast("Não foi possível acessar o GPS. Digite o endereço manualmente.");
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

let currentDenunciaFilter = "todos";

function filterDenunciasHistory(cat, btnEl) {
  currentDenunciaFilter = cat;
  document.querySelectorAll("[data-denfilter]").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderDenunciasHistory();
}

function copyProtocolo(protocolo) {
  const text = `#${protocolo}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(`Protocolo ${text} copiado!`))
      .catch(() => showToast(`Protocolo: ${text}`));
  } else {
    showToast(`Protocolo: ${text}`);
  }
}

function renderDenunciasHistory() {
  const container = document.getElementById("denunciasHistoryList");
  if (!container) return;

  const userEmail = currentUser ? currentUser.email : "";
  const list = currentDenunciaFilter === "todos"
    ? denunciasHistory
    : denunciasHistory.filter(d => d.categoria === currentDenunciaFilter);

  if (list.length === 0) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:18px 14px;">
        <p style="font-size:calc(0.8rem * var(--font-scale)); color:var(--text-muted);">
          Nenhum protocolo encontrado para esta categoria.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(d => `
    <div class="app-card">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
        <span class="badge-pill" style="margin:0;">Protocolo #${d.protocolo}</span>
        <div style="display:flex; gap: 8px; align-items: center;">
            <span style="font-size:calc(0.68rem * var(--font-scale)); font-weight:600; color:var(--text-muted);">${d.categoria}</span>
            ${d.autorEmail === userEmail ? `
              <button type="button" class="btn-outline" style="padding: 2px 6px; width: auto; color: #dc2626; border-color: #fca5a5;" onclick="deleteDenuncia(${d.id})" title="Excluir denúncia">
                  ${ICONS.trash}
              </button>
            ` : ""}
        </div>
      </div>
      <h3 style="font-size:calc(0.84rem * var(--font-scale)); font-weight:700;">${d.tipo}</h3>
      <div class="ong-meta-row" style="margin-top:4px; font-size:calc(0.75rem * var(--font-scale)); color:var(--text-secondary);">
        ${ICONS.pin}
        <span>${d.local}</span>
      </div>
      ${d.descricao ? `<p style="font-size:calc(0.74rem * var(--font-scale)); color:var(--text-secondary); margin-top:5px; line-height:1.38;">${d.descricao}</p>` : ""}
      ${d.imagem ? `<img src="${d.imagem}" alt="Evidência fotográfica do protocolo ${d.protocolo}" class="attached-media-img" />` : ""}
      <div style="margin-top:8px; padding-top:6px; border-top:1px solid var(--border-color); display:flex; align-items:center; justify-content:space-between;">
        <span class="status-indicator" aria-label="Status do protocolo: ${d.status}">
          <span class="status-dot" aria-hidden="true"></span>
          <span class="status-symbol" aria-hidden="true">${ICONS.check}</span>
          <span>Status: ${d.status}</span>
        </span>
        <button type="button" class="pill-btn" style="padding:4px 10px; font-size:calc(0.68rem * var(--font-scale));" onclick="copyProtocolo('${d.protocolo}')">
          <span>Copiar nº</span>
        </button>
      </div>
    </div>
  `).join("");
}

function deleteDenuncia(id) {
    if (!currentUser) return;
    const index = denunciasHistory.findIndex(d => d.id === id);
    if (index === -1) return;

    if (denunciasHistory[index].autorEmail !== currentUser.email) {
        showToast("Você não tem permissão para excluir esta denúncia.");
        return;
    }

    if (confirm("Tem certeza que deseja excluir esta denúncia? O protocolo será cancelado.")) {
        denunciasHistory.splice(index, 1);
        setJsonStorage("cuidacao_denuncias", denunciasHistory);
        renderDenunciasHistory();
        showToast("Denúncia excluída com sucesso.");
    }
}

function handleDenunciaSubmit(e) {
  e.preventDefault();
  if (!currentUser) {
      showToast("Faça login para registrar uma ocorrência.");
      return;
  }
  const select = document.getElementById("denunciaSelectTipo");
  const selectedOpt = select.options[select.selectedIndex];
  const cat = (selectedOpt && selectedOpt.getAttribute("data-cat")) || "Outros";
  let tipo = select.value;

  if (tipo === "Outros") {
      const outroTexto = (document.getElementById("denunciaOutroInput")?.value || "").trim();
      if (!outroTexto) {
          showToast("Por favor, especifique a natureza da ocorrência.");
          document.getElementById("denunciaOutroInput")?.focus();
          return;
      }
      if (contemLinguagemInadequada(outroTexto)) {
          showToast("Ops! Linguagem inadequada detectada. Por favor, seja objetivo e respeitoso no relato.");
          return;
      }
      tipo = outroTexto;
  }

  const local = document.getElementById("denunciaLocalInput").value.trim();
  const descricao = document.getElementById("denunciaDescInput").value.trim();
  const imgPreview = document.getElementById("denunciaImgPreview");
  const imagem = imgPreview ? (imgPreview.getAttribute("data-attached") || "") : "";

  if(!descricao || !local) return;

  if (contemLinguagemInadequada(local) || contemLinguagemInadequada(descricao)) {
      showToast("Ops! Linguagem inadequada detectada. Por favor, seja objetivo e respeitoso no relato.");
      return;
  }

  const protocoloNum = Math.floor(100000 + Math.random() * 900000);
  const protocolo = `DEN-${protocoloNum}`;

  let parsedCoords = lastCapturedDenunciaCoords;
  if (!parsedCoords) {
    const m = local.match(/Lat:\s*(-?\d+\.\d+),\s*Lng:\s*(-?\d+\.\d+)/i);
    if (m) parsedCoords = [parseFloat(m[1]), parseFloat(m[2])];
  }
  denunciasHistory.unshift({
    id: Date.now(),
    protocolo,
    categoria: cat,
    tipo,
    local,
    coords: parsedCoords || null,
    descricao,
    imagem,
    status: "Protocolo Registrado",
    autorEmail: currentUser.email
  });
  lastCapturedDenunciaCoords = null;

  setJsonStorage("cuidacao_denuncias", denunciasHistory);
  renderDenunciasHistory();
  document.getElementById("denunciaLocalInput").value = "";
  document.getElementById("denunciaDescInput").value = "";
  const outroInput = document.getElementById("denunciaOutroInput");
  if (outroInput) outroInput.value = "";
  populateDenunciaOptions();
  clearSelectedImage("denunciaImagemInput", "denunciaImgPreviewWrap", "denunciaImgPreview");
  updateDenunciaCounter();
  closeDenunciaForm();
  showToast(`Ocorrência registrada sob o protocolo #${protocolo}.`);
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
10. MAPA DE SERVIÇOS (LEAFLET + AGRUPAMENTO + PAINEL DE 3 ESTADOS)
   ========================================================================== */
const DEFAULT_MAP_CENTER = [-23.9685, -46.2450];
let mapLocations = [];
let mapLocationsLoaded = false;
let mapLocationsLoadPromise = null;
let leafletMapInstance = null;
let leafletMarkersGroup = null;
let mapUserMarker = null;
let mapPharmacyLayer = null;
let mapGpsTracker = null;
let mapUserCoords = null;
let mapReferenceCoords = [...DEFAULT_MAP_CENTER];

let mapCurrentDomain = "all";
let mapCurrentCategory = "all";
let mapOnlyPopularPharmacy = false;
let mapPharmaciesVisible = true;
let mapOnlyOpenNow = false;
let mapCurrentRadius = 25000;
let mapSearchQuery = "";
let mapSearchTimer = null;
  // O mapa de ruas é mais legível no primeiro contato em telas pequenas.
  // A preferência do usuário continua sendo preservada quando ele alterna para satélite.
let mapStyle = getStorage("cuidacao_map_style", "streets") === "satellite" ? "satellite" : "streets";
let mapPanelState = "expanded";
let mapFiltersOpen = false;
let mapOverlayReturnTimer = null;
let mapPanelStateBeforeSearch = null;
let mapSearchLoadingTimer = null;
let mapPinsTransitionTimer = null;
let mapPinsEnterAfterRender = false;
let mapLocationRequestActive = false;
const MAP_PANEL_STORAGE_KEY = "cuidacao_map_panel_state_v2";
const MAP_OVERLAY_RETURN_DELAY = 360;
const MAP_NEARBY_LABEL_RADIUS_METERS = 300;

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
  if (!openingHours || typeof openingHours !== "object" || Object.keys(openingHours).length === 0) {
    return { open: null, text: "Horário sob consulta" };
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
    iconSize: [44, 40],
    iconAnchor: [22, 20],
    popupAnchor: [0, -24]
  });
}

function createMapLocationPopup(location) {
  const status = getMapLocationStatus(location.openingHours);
  const distanceStr = formatMapDistance(location.distanceMeters ?? getMapDistanceMeters(location.coords));
  const score = location.totalReviews > 0
    ? `<span class="map-card-rating"><span style="color:var(--brand-primary); display:inline-flex;">${ICONS.starFilled}</span> ${location.score.toFixed(1)} (${location.totalReviews})</span>`
    : "";

  const [lat, lng] = location.coords;
  const [origLat, origLng] = mapReferenceCoords;
  const routeUrl = `https://www.google.com/maps/dir/?api=1&origin=${origLat},${origLng}&destination=${lat},${lng}`;

  return `
    <div class="map-popup map-popup-card">
      <div class="map-card-heading">
        <span class="badge-pill">${escapeMapHtml(location.categoryName)}</span>
        <span class="map-card-status ${status.open === true ? "is-open" : status.open === false ? "is-closed" : "is-unknown"}">${escapeMapHtml(status.open === true ? "Aberto" : status.open === false ? "Fechado" : "Horário")}</span>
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
      <div class="map-card-footer">
        ${score}
        <span class="map-card-distance">${escapeMapHtml(distanceStr)}</span>
        <a class="map-popup-route" href="${escapeMapHtml(routeUrl)}" target="_blank" rel="noopener noreferrer">Ver rota →</a>
      </div>
    </div>
  `;
}

function bindMapLocationMarker(marker, location) {
  marker.mapLocationId = location.id;
  marker.bindPopup(createMapLocationPopup(location), { maxWidth: 310, className: "map-location-popup" });
  marker.on("popupopen", () => {
    if (window.matchMedia && window.matchMedia("(max-width: 767px)").matches && mapPanelState !== "collapsed") {
      setMapPanelState("collapsed");
    }
  });
  return marker;
}

function updateNearbyMapLabels() {
  if (!leafletMarkersGroup || typeof leafletMarkersGroup.getLayers !== "function") return;
  const userPoint = mapUserCoords && typeof L !== "undefined"
    ? L.latLng(mapUserCoords[0], mapUserCoords[1])
    : null;

  leafletMarkersGroup.getLayers().forEach(marker => {
    const markerElement = typeof marker.getElement === "function" ? marker.getElement() : marker._icon;
    const label = markerElement && markerElement.querySelector
      ? markerElement.querySelector(".map-pin-label, .pharmacy-pin__label")
      : null;
    if (!label) return;

    const isNearby = Boolean(
      userPoint && typeof marker.getLatLng === "function" &&
      userPoint.distanceTo(marker.getLatLng()) <= MAP_NEARBY_LABEL_RADIUS_METERS
    );
    label.classList.toggle("is-nearby", isNearby);
  });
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

  const filterBadge = document.getElementById("mapFilterBadge");
  const filterToggle = document.getElementById("mapFiltersToggle");
  if (filterBadge) {
    const hasActiveFilters = Boolean(
      mapCurrentDomain !== "all" ||
      mapCurrentCategory !== "all" ||
      mapOnlyPopularPharmacy ||
      mapOnlyOpenNow ||
      mapCurrentRadius !== 25000 ||
      mapSearchQuery
    );
    filterBadge.textContent = hasActiveFilters ? "Ativos" : "Todos";
    filterBadge.setAttribute("aria-label", hasActiveFilters ? "Há filtros ativos" : "Nenhum filtro ativo");
  }
  if (filterToggle) {
    filterToggle.classList.toggle("has-active-filter", Boolean(
      mapCurrentDomain !== "all" || mapCurrentCategory !== "all" || mapOnlyPopularPharmacy || mapOnlyOpenNow || mapCurrentRadius !== 25000 || mapSearchQuery
    ));
  }

  updateMapPharmacyToggleButton();
}

function toggleMapFilters() {
  const panel = document.getElementById("mapAdvancedFilters");
  const toggle = document.getElementById("mapFiltersToggle");
  const label = document.getElementById("mapFiltersToggleLabel");
  if (!panel) return;

  mapFiltersOpen = !mapFiltersOpen;
  panel.classList.toggle("is-open", mapFiltersOpen);
  panel.classList.toggle("is-collapsed", !mapFiltersOpen);
  if (toggle) toggle.setAttribute("aria-expanded", String(mapFiltersOpen));
  if (label) label.textContent = mapFiltersOpen ? "Fechar filtros" : "Filtros";
  if (mapFiltersOpen) keepMapOverlayVisible();
}

function isMapSearchActive() {
  const input = document.getElementById("mapLocationSearch");
  return Boolean(String(input?.value || mapSearchQuery || "").trim());
}

function keepMapOverlayVisible() {
  const overlay = document.getElementById("mapMapOverlay");
  if (!overlay) return;
  clearTimeout(mapOverlayReturnTimer);
  overlay.classList.remove("is-map-navigating");
  overlay.style.setProperty("opacity", "1", "important");
  overlay.style.setProperty("transform", "translateY(0)", "important");
  overlay.style.setProperty("visibility", "visible", "important");
  overlay.style.setProperty("display", "flex", "important");
}

function hideMapOverlayDuringNavigation() {
  keepMapOverlayVisible();
}

function showMapOverlayAfterNavigation() {
  keepMapOverlayVisible();
}

function bindMapNavigationAnimations() {
  if (!leafletMapInstance || leafletMapInstance.mapAnimationsBound) return;
  leafletMapInstance.mapAnimationsBound = true;
  // A sobreposição superior permanece disponível durante o arraste e o zoom.
  // As animações das folhas e dos filtros continuam independentes desse fluxo.
  keepMapOverlayVisible();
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
    zoomControl: false,
    scrollWheelZoom: true
  }).setView(DEFAULT_MAP_CENTER, 13);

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
  const mapStyleButton = document.getElementById("mapStyleToggle");
  if (mapStyleButton) mapStyleButton.textContent = mapStyle === "satellite" ? "Ver mapa de ruas" : "Ver satélite";

  if (typeof L.markerClusterGroup === "function") {
    leafletMarkersGroup = L.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 58,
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
  bindMapNavigationAnimations();

  window.addEventListener("resize", () => {
    if (leafletMapInstance) leafletMapInstance.invalidateSize();
  });

  renderMapPoints();
}

async function loadMapLocations() {
  if (mapLocationsLoaded) return mapLocations;
  if (mapLocationsLoadPromise) return mapLocationsLoadPromise;

  mapLocationsLoadPromise = (async () => {
    const normalize = item => {
      const coords = Array.isArray(item.coords)
        ? [Number(item.coords[0]), Number(item.coords[1])]
        : [Number(item.lat), Number(item.lng)];
      if (!Number.isFinite(coords[0]) || !Number.isFinite(coords[1])) return null;
      const categoryId = item.category_id || item.categoryId || 'cat-1';
      const domainByCategory = {
        'cat-1': 'health', 'cat-2': 'health', 'cat-3': 'health',
        'cat-4': 'environment', 'cat-5': 'environment', 'cat-6': 'animal', 'cat-7': 'ocorrencias'
      };
      return {
        id: item.id || ('map-' + coords.join('-')),
        name: item.name || item.nome || 'Local de atendimento',
        address: item.address || item.endereco || '',
        contact: item.contact || item.telefone || '',
        color: item.color || '#159947',
        domain: item.domain || domainByCategory[categoryId] || 'health',
        categoryId: categoryId,
        categoryName: item.category_name || item.categoryName || item.badge || 'Serviço',
        iconType: item.icon_type || item.iconType || (categoryId === 'cat-3' ? 'pill' : 'clinic'),
        coords: coords,
        isPharmacy: categoryId === 'cat-3' || item.isPharmacy === true,
        hasPopularPharmacy: Boolean(item.has_popular_pharmacy ?? item.hasPopularPharmacy),
        openingHours: item.opening_hours || item.openingHours || {},
        services: Array.isArray(item.services) ? item.services : [],
        score: Number(item.overall_score ?? item.score) || 0,
        totalReviews: Number(item.total_reviews ?? item.totalReviews) || 0,
        avgWaitTime: Number(item.avg_wait_time ?? item.avgWaitTime) || 0,
        avgAccessibility: Number(item.avg_accessibility ?? item.avgAccessibility) || 0,
        avgHumanizedCare: Number(item.avg_humanized_care ?? item.avgHumanizedCare) || 0
      };
    };

    let remoteLocations = [];
    try {
      const response = await fetch('map-locations.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const raw = await response.json();
      remoteLocations = raw
        .filter(item => (item.category_id || item.categoryId) !== "cat-3")
        .map(normalize)
        .filter(Boolean);
    } catch (_) {
      remoteLocations = [];
    }

    const pharmacyLocations = (Array.isArray(window.CUIDACAO_FARMACIAS_MOCK) ? window.CUIDACAO_FARMACIAS_MOCK : []).map(item => normalize({
      id: item.id,
      nome: item.nome,
      endereco: item.endereco,
      latitude: item.latitude,
      longitude: item.longitude,
      color: item.temFarmaciaPopular ? '#2563eb' : '#7c3aed',
      domain: 'health',
      category_id: 'cat-3',
      category_name: item.temFarmaciaPopular ? 'Farmácia Popular' : 'Farmácia',
      icon_type: 'pill',
      coords: [item.latitude, item.longitude],
      isPharmacy: true,
      has_popular_pharmacy: item.temFarmaciaPopular,
      services: item.temFarmaciaPopular ? ['Programa Farmácia Popular', 'Medicamentos de uso contínuo'] : ['Dispensação e orientação farmacêutica']
    })).filter(Boolean);

    const legacySource = typeof ongsLocations !== 'undefined' && Array.isArray(ongsLocations) ? ongsLocations : [];
    const legacyLocations = legacySource.filter(item => item.type !== 'popular').map(item => normalize({
      id: 'ong-' + item.id, name: item.name, address: item.address, contact: item.contact,
      color: item.color, domain: item.type === 'ambiental' ? 'environment' : item.type === 'animal' ? 'animal' : 'health',
      category_id: item.type === 'ambiental' ? 'cat-4' : item.type === 'animal' ? 'cat-6' : 'cat-1',
      category_name: item.badge, icon_type: item.type === 'ambiental' ? 'recycle' : item.type === 'animal' ? 'paw' : 'clinic',
      coords: item.coords, services: [item.atuacao], hours: item.hours
    })).filter(Boolean);

    const occurrenceLocations = denunciasHistory.filter(item => Array.isArray(item.coords) && item.coords.length === 2).map(item => normalize({
      id: 'den-' + item.id, name: item.tipo, address: item.local, color: '#f59e0b', domain: 'ocorrencias',
      category_id: 'cat-7', category_name: 'Ocorrência • #' + item.protocolo, icon_type: 'alert', coords: item.coords,
      services: [item.descricao || 'Ocorrência registrada pela comunidade.'], hours: 'Status: ' + item.status
    })).filter(Boolean);

    const sourceLocations = remoteLocations.length ? remoteLocations : legacyLocations;
    const merged = new Map();
    [...sourceLocations, ...pharmacyLocations, ...legacyLocations, ...occurrenceLocations].forEach(item => {
      if (item && !merged.has(String(item.id))) merged.set(String(item.id), item);
    });
    mapLocations = Array.from(merged.values());
    mapLocationsLoaded = true;
    renderMapPoints();
    return mapLocations;
  })().finally(() => {
    mapLocationsLoadPromise = null;
  });

  return mapLocationsLoadPromise;
}
function setMapPanelState(nextState) {
  const validStates = ["expanded", "collapsed"];
  mapPanelState = validStates.includes(nextState) ? nextState : "collapsed";

  const wrapper = document.getElementById("mapPanelWrapper");
  const sidePanel = document.getElementById("mapSidePanel");
  const toggleBtn = document.getElementById("mapPanelToggle");
  const sheetHandle = document.getElementById("mapSheetHandle");
  const stateLabel = document.getElementById("mapPanelStateLabel");

  const labels = window.matchMedia && window.matchMedia("(max-width: 767px)").matches
    ? {
        expanded: "Locais próximos",
        collapsed: "Ver lista de locais"
      }
    : {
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
  if (sheetHandle) {
    sheetHandle.setAttribute(
      "aria-label",
      mapPanelState === "collapsed" ? "Abrir lista de locais" : "Fechar lista de locais"
    );
  }
  if (stateLabel) {
    stateLabel.textContent = labels[mapPanelState];
  }

  document.querySelectorAll("[data-panel-state]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-panel-state") === mapPanelState);
  });
  setStorage(MAP_PANEL_STORAGE_KEY, mapPanelState);

  if (leafletMapInstance) {
    leafletMapInstance.invalidateSize();
    setTimeout(() => {
      if (leafletMapInstance) leafletMapInstance.invalidateSize();
    }, 310);
  }
}

function initMapPanel() {
  const toggleBtn = document.getElementById("mapPanelToggle");
  const sheetHandle = document.getElementById("mapSheetHandle");
  const defaultState = window.matchMedia && window.matchMedia("(max-width: 767px)").matches
    ? "collapsed"
    : "expanded";
  const isMobileMap = window.matchMedia && window.matchMedia("(max-width: 767px)").matches;
  const savedState = isMobileMap ? "collapsed" : getStorage(MAP_PANEL_STORAGE_KEY, defaultState);
  setMapPanelState(savedState);

  const togglePanel = () => {
    const order = ["collapsed", "expanded"];
    const nextIdx = (order.indexOf(mapPanelState) + 1) % order.length;
    setMapPanelState(order[nextIdx]);
  };

  if (toggleBtn && toggleBtn.dataset.mapPanelBound !== "true") {
    toggleBtn.dataset.mapPanelBound = "true";
    toggleBtn.addEventListener("click", togglePanel);
  }

  if (sheetHandle && sheetHandle.dataset.mapPanelBound !== "true") {
    sheetHandle.dataset.mapPanelBound = "true";
    sheetHandle.addEventListener("click", togglePanel);
  }

  const sidePanel = document.getElementById("mapSidePanel");
  if (sidePanel && sidePanel.dataset.mapPanelAreaBound !== "true") {
    sidePanel.dataset.mapPanelAreaBound = "true";
    sidePanel.addEventListener("click", event => {
      if (mapPanelState !== "collapsed") return;
      if (event.target.closest("#mapSheetHandle, #mapPanelToggle")) return;
      togglePanel();
    });
  }
}

function finishMapPinEntryAnimation() {
  const mapElement = document.getElementById("mobile-map");
  if (!mapElement) return;

  const enteringPins = mapElement.querySelectorAll(".map-pin-wrapper, .pharmacy-pin");
  if (!mapPinsEnterAfterRender) {
    mapElement.classList.remove("is-map-filtering");
    return;
  }

  mapPinsEnterAfterRender = false;
  enteringPins.forEach(pin => pin.classList.add("is-map-pin-entering"));
  requestAnimationFrame(() => {
    mapElement.classList.remove("is-map-filtering");
    setTimeout(() => enteringPins.forEach(pin => pin.classList.remove("is-map-pin-entering")), 260);
  });
}

function renderMapPoints(options = {}) {
  if (options.animatePins && leafletMapInstance) {
    const mapElement = document.getElementById("mobile-map");
    const visiblePins = mapElement
      ? mapElement.querySelectorAll(".map-pin-wrapper, .pharmacy-pin")
      : [];

    if (mapPinsTransitionTimer) clearTimeout(mapPinsTransitionTimer);
    mapPinsEnterAfterRender = true;
    if (mapElement) mapElement.classList.add("is-map-filtering");
    visiblePins.forEach(pin => pin.classList.add("is-map-pin-removing"));

    mapPinsTransitionTimer = setTimeout(() => {
      mapPinsTransitionTimer = null;
      renderMapPoints();
    }, visiblePins.length ? 500 : 0);
    return;
  }

  const container = document.getElementById("mapLocationsContainer");
  if (!container) return;
  updateMapFilterButtons();
  container.innerHTML = "";

  if (leafletMarkersGroup) leafletMarkersGroup.clearLayers();
  if (mapPharmacyLayer && leafletMapInstance) {
    leafletMapInstance.removeLayer(mapPharmacyLayer);
    mapPharmacyLayer = null;
  }
  if (!mapLocationsLoaded) {
    setMapLocationsMessage("Carregando locais do mapa...");
    finishMapPinEntryAnimation();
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
      const searchable = normalizeSearchText([
        location.name,
        location.categoryName,
        location.address,
        ...location.services
      ].join(" "));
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
    finishMapPinEntryAnimation();
    return;
  }

  const pharmacyLocations = filtered.filter(location => location.isPharmacy);
  if ((mapPharmaciesVisible || mapCurrentCategory === "cat-3") && pharmacyLocations.length && leafletMapInstance && window.CuidacaoPharmacyLayer) {
    const pharmacyData = pharmacyLocations.map(location => ({
      id: location.id,
      nome: location.name,
      endereco: location.address,
      latitude: location.coords[0],
      longitude: location.coords[1],
      temFarmaciaPopular: location.hasPopularPharmacy
    }));
    mapPharmacyLayer = window.CuidacaoPharmacyLayer.create(pharmacyData, {
      getUserPosition: () => mapUserCoords ? { lat: mapUserCoords[0], lng: mapUserCoords[1] } : null,
      isMockData: true
    });

    // A camada visual própria continua sendo usada para os popups, mas os
    // marcadores passam a compartilhar o mesmo agrupamento do restante do mapa.
    // Isso evita uma nuvem de pinos de farmácia sobre o mapa em telas pequenas.
    if (leafletMarkersGroup && typeof mapPharmacyLayer.getLayers === "function") {
      const locationsById = new Map(pharmacyLocations.map(location => [String(location.id), location]));
      mapPharmacyLayer.getLayers().forEach(marker => {
        const location = locationsById.get(String(marker.pharmacyId));
        if (location) {
          bindMapLocationMarker(marker, location);
        }
        leafletMarkersGroup.addLayer(marker);
      });
    } else {
      mapPharmacyLayer.addTo(leafletMapInstance);
    }
  }

  filtered.filter(location => !location.isPharmacy).forEach(location => {
    if (leafletMarkersGroup && typeof L !== "undefined") {
      const marker = L.marker(location.coords, {
        icon: createMapLocationIcon(location),
        title: location.name,
        alt: location.categoryName,
        keyboard: true,
        riseOnHover: true
      });
      bindMapLocationMarker(marker, location);
      leafletMarkersGroup.addLayer(marker);
    }
  });

  filtered.forEach(location => {
    const card = document.createElement("div");
    card.className = "app-card";
    card.style.cursor = "pointer";
    card.dataset.mapLocationId = location.id;
    const status = getMapLocationStatus(location.openingHours);
    const serviceSummary = location.services.slice(0, 3).map(escapeMapHtml).join(" · ");
    const [lat, lng] = location.coords;
    const [origLat, origLng] = mapReferenceCoords;
    const routeUrl = `https://www.google.com/maps/dir/?api=1&origin=${origLat},${origLng}&destination=${lat},${lng}`;
    const score = location.totalReviews > 0
      ? `<span class="map-card-rating"><span style="color:var(--brand-primary); display:inline-flex;">${ICONS.starFilled}</span> ${location.score.toFixed(1)} (${location.totalReviews})</span>`
      : "";
    card.innerHTML = `
      <div class="map-card-heading">
        <span class="badge-pill">${escapeMapHtml(location.categoryName)}</span>
        <span class="map-card-status ${status.open === true ? "is-open" : status.open === false ? "is-closed" : "is-unknown"}">${escapeMapHtml(status.open === true ? "Aberto" : status.open === false ? "Fechado" : "Horário")}</span>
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
      <div class="map-card-footer">${score}<span class="map-card-distance">${formatMapDistance(location.distanceMeters)}</span><a class="map-card-route" href="${escapeMapHtml(routeUrl)}" target="_blank" rel="noopener noreferrer">Ver rota →</a></div>
    `;
    const routeLink = card.querySelector(".map-card-route");
    if (routeLink) routeLink.addEventListener("click", event => event.stopPropagation());
    card.onclick = () => {
      if (leafletMapInstance) {
        leafletMapInstance.setView(location.coords, 16, { animate: true });
        let marker = leafletMarkersGroup?.getLayers().find(layer => layer.mapLocationId === location.id);
        if (!marker && mapPharmacyLayer) {
          marker = mapPharmacyLayer.getLayers().find(layer => String(layer.pharmacyId) === String(location.id));
        }
        if (marker) {
          if (leafletMarkersGroup && typeof leafletMarkersGroup.zoomToShowLayer === "function" && leafletMarkersGroup.hasLayer(marker)) {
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

  updateNearbyMapLabels();
  finishMapPinEntryAnimation();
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

function setMapSearchLoading(isLoading, finishDelay = 260) {
  const field = document.querySelector(".map-search-field");
  if (!field) return;
  clearTimeout(mapSearchLoadingTimer);
  if (isLoading) {
    field.classList.add("is-searching");
  } else {
    mapSearchLoadingTimer = setTimeout(() => {
      field.classList.remove("is-searching");
    }, finishDelay);
  }
}

function searchMapLocations(value) {
  clearTimeout(mapSearchTimer);
  const nextQuery = normalizeSearchText(value);
  setMapSearchLoading(true);
  if (nextQuery) keepMapOverlayVisible();
  mapSearchTimer = setTimeout(() => {
    mapSearchQuery = nextQuery;
    if (mapSearchQuery) {
      if (mapPanelStateBeforeSearch === null) mapPanelStateBeforeSearch = mapPanelState;
      setMapPanelState("expanded");
    } else if (mapPanelStateBeforeSearch !== null) {
      const previousState = mapPanelStateBeforeSearch;
      mapPanelStateBeforeSearch = null;
      setMapPanelState(previousState);
    }
    renderMapPoints({ animatePins: true });
    setMapSearchLoading(false, 620);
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

function updateMapUserLocation(fix, shouldCenter = false) {
  if (!leafletMapInstance || !fix) return;
  const lat = Number(fix.lat);
  const lng = Number(fix.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

  const isFirstLocationFix = !mapUserCoords;
  const locationRequestWasActive = mapLocationRequestActive;

  mapUserCoords = [lat, lng];
  mapReferenceCoords = [...mapUserCoords];
  if (!mapUserMarker) {
    mapUserMarker = L.marker(mapUserCoords, {
      icon: L.divIcon({
        className: '',
        html: '<div class="map-user-pulse-pin"></div>',
        iconSize: [23, 23],
        iconAnchor: [11, 11]
      }),
      title: 'Sua localização',
      keyboard: false,
      zIndexOffset: 1000
    }).addTo(leafletMapInstance);
  } else if (window.CuidacaoLiveGps && window.CuidacaoLiveGps.animateMarkerTo) {
    window.CuidacaoLiveGps.animateMarkerTo(mapUserMarker, { lat: lat, lng: lng }, { duration: 700 });
  } else {
    mapUserMarker.setLatLng(mapUserCoords);
  }

  if (shouldCenter || locationRequestWasActive) {
    leafletMapInstance.setView(mapUserCoords, 15, { animate: true });
  }

  // A localização muda a referência da ordenação. Abrimos a folha somente
  // depois da primeira posição válida, para que o usuário já veja os locais
  // ordenados pela distância real até ele.
  if (locationRequestWasActive || isFirstLocationFix) {
    mapLocationRequestActive = false;
    setMapPanelState("expanded");
  }

  renderMapPoints();
  updateNearbyMapLabels();
}

function centerMapOnMyLocation() {
  if (!leafletMapInstance) {
    setMapLocationFeedback('O mapa ainda está carregando.', { loading: false });
    return;
  }

  mapLocationRequestActive = true;
  setMapLocationFeedback(
    mapUserCoords ? 'Atualizando sua localização…' : 'Obtendo sua localização…',
    { loading: true }
  );

  // Se já houver uma posição anterior, a lista responde imediatamente com
  // essa referência enquanto o GPS busca uma atualização mais precisa.
  if (mapUserCoords) {
    setMapPanelState("expanded");
    leafletMapInstance.setView(mapUserCoords, 15, { animate: true });
    renderMapPoints();
  }

  if (window.CuidacaoLiveGps) {
    if (!mapGpsTracker) {
      mapGpsTracker = window.CuidacaoLiveGps.createTracker({
        onPosition: fix => {
          updateMapUserLocation(fix, !mapUserCoords);
          setMapLocationFeedback('Localização encontrada. Locais ordenados por proximidade.', { loading: false });
        },
        onError: error => {
          mapLocationRequestActive = false;
          const messages = {
            insecure: 'Abra o mapa em HTTPS para permitir a localização.',
            'permission-denied': 'Permita o acesso à localização nas configurações do navegador.',
            unsupported: 'Este aparelho não oferece localização.',
            timeout: 'A localização demorou. Tente novamente.',
            unavailable: 'Não foi possível encontrar sua localização.'
          };
          setMapLocationFeedback(messages[error.kind] || 'Não foi possível obter sua localização.', { loading: false });
        }
      });
    }
    const started = mapGpsTracker.start();
    if (!started && window.isSecureContext === false) {
      setMapLocationFeedback('Abra o mapa em HTTPS para permitir a localização.', { loading: false });
    }
    return;
  }

  if (!navigator.geolocation) {
    setMapLocationFeedback('Este aparelho não oferece localização.', { loading: false });
    return;
  }
  navigator.geolocation.getCurrentPosition(
    position => {
      updateMapUserLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy
      }, true);
      setMapLocationFeedback('Localização encontrada. Locais ordenados por proximidade.', { loading: false });
    },
    () => {
      mapLocationRequestActive = false;
      setMapLocationFeedback('Não foi possível obter sua localização. Verifique a permissão do aparelho.', { loading: false });
    },
    { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
  );
}
/* ==========================================================================
10. NAVEGAÇÃO ENTRE TELAS DO APLICATIVO
   ========================================================================== */
function openAppScreen(screenId) {
  if (typeof closeDenunciaForm === "function") closeDenunciaForm();
  if (typeof closeMuralForm === "function") closeMuralForm();
  if (typeof stopSpeaking === "function") stopSpeaking();
  if (!currentUser) {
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
    keepMapOverlayVisible();
    // Evita que o aviso da tela anterior fique sobre a folha de locais.
    const toast = document.getElementById("appToast");
    if (toast) toast.style.display = "none";
    setTimeout(() => {
      keepMapOverlayVisible();
      initMobileLeaflet();
      initMapPanel();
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
  updateCurrentAccountPrefs({ theme: mode });
  applyAppTheme(mode);
  const label = mode === "light" ? "Modo Claro salvo na sua conta." : mode === "dark" ? "Modo Escuro salvo na sua conta." : "Tema Automático salvo na sua conta.";
  showToast(label);
}

osDarkModeMatcher.addEventListener("change", () => {
  const prefs = getCurrentAccountPrefs();
  if (prefs.theme === "auto") applyAppTheme("auto");
});

/* ==========================================================================
12. ACESSIBILIDADE: ESCALA TIPOGRÁFICA
   ========================================================================== */
const fontLevels = ["small", "default", "large", "xlarge", "xxlarge"];
const fontNames = ["Compacto", "Padrão", "Ampliado", "Grande", "Máximo"];

function applyFontScaleByIndex(indexValue, persist = true) {
  const maxIdx = fontLevels.length - 1;
  const parsed = parseInt(indexValue, 10);
  const idx = Math.max(0, Math.min(maxIdx, Number.isNaN(parsed) ? 1 : parsed));
  document.documentElement.setAttribute("data-font", fontLevels[idx]);

  const slider = document.getElementById("fontSlider");
  if (slider) slider.value = String(idx);

  fontLevels.forEach((_, i) => {
    const lbl = document.getElementById("fontLbl-" + i);
    if (lbl) lbl.classList.toggle("active-label", i === idx);
  });

  if (persist) {
    updateCurrentAccountPrefs({ fontIdx: idx });
  }
}

function stepFontSize(delta) {
  const maxIdx = fontLevels.length - 1;
  const cur = parseInt(getCurrentAccountPrefs().fontIdx, 10);
  const base = Number.isNaN(cur) ? 1 : cur;
  const next = Math.max(0, Math.min(maxIdx, base + delta));
  applyFontScaleByIndex(next, true);
  showToast("Escala tipográfica salva na conta: " + fontNames[next]);
}

/* ==========================================================================
13. NOTIFICAÇÕES E TOAST FEEDBACK
   ========================================================================== */
function openNotificationsSheet() {
  renderNotificationsList();
  document.getElementById("notificationsSheet").classList.add("open");
}

function closeNotificationsSheet() {
  document.getElementById("notificationsSheet").classList.remove("open");
}

let toastTimer = null;
let mapLocationFeedbackTimer = null;

function setMapLocationFeedback(message, options = {}) {
  const status = document.getElementById("mapLocationStatus");
  const button = document.getElementById("mapLocationQuick");
  const label = document.getElementById("mapLocationQuickLabel");
  if (!status || !button || !label) return;

  clearTimeout(mapLocationFeedbackTimer);
  const loading = Boolean(options.loading);
  const text = String(message || "");
  status.textContent = text;
  status.hidden = !text;
  button.classList.toggle("is-locating", loading);
  button.setAttribute("aria-busy", String(loading));
  button.setAttribute("aria-label", text || "Minha localização");
  label.textContent = loading ? "Localizando…" : (text ? "Localização" : "Minha localização");

  if (!loading && text) {
    mapLocationFeedbackTimer = setTimeout(() => {
      status.hidden = true;
      status.textContent = "";
      button.classList.remove("is-locating");
      button.setAttribute("aria-busy", "false");
      button.setAttribute("aria-label", "Minha localização");
      label.textContent = "Minha localização";
    }, 3600);
  }
}

function showToast(message) {
  const toast = document.getElementById("appToast");
  const msgSpan = document.getElementById("appToastMsg");
  if (!toast || !msgSpan) {
    setMapLocationFeedback(message, { loading: false });
    return;
  }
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
  const mapOnlyMode = Boolean(document.getElementById("mobile-map")) && !document.querySelector(".nav-tab");
  if (mapOnlyMode) {
    const locationButton = document.getElementById("mapLocationQuick");
    if (locationButton && locationButton.dataset.locationBound !== "true") {
      locationButton.dataset.locationBound = "true";
      locationButton.addEventListener("click", centerMapOnMyLocation);
    }
    initMobileLeaflet();
    initMapPanel();
    loadMapLocations();
    return;
  }

  loadAnvisaCatalog();
  loadLiveHealthNews(false);
  setInterval(() => loadLiveHealthNews(false), 5 * 60 * 1000);
  if (currentUser) {
    saveAccountProfileRecord(currentUser);
    applyAccountPreferencesToUI(getCurrentAccountPrefs());
  } else {
    applyAccountPreferencesToUI(DEFAULT_ACCOUNT_PREFS);
  }

  syncUserInterfaceWithSession();
  updateNotificationBadge();
  renderNotificationsList();
  renderMedicamentosList();
  renderFarmaciaPopularResults();
  renderNewsCards();
  populateDenunciaOptions("ambiental");
  renderDenunciasHistory();
  renderCommunityFeed();
  initMapPanel();
  renderMapPoints();
  setupCharacterCounters();

  // Garante retorno à tela de Início após inicializar o seletor de denúncias
  if (currentUser) {
    openAppScreen("inicio");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const denForm = document.getElementById("denunciaFormView");
    if (denForm && denForm.style.display !== "none") {
      closeDenunciaForm();
    }
    const muralForm = document.getElementById("muralFormView");
    if (muralForm && muralForm.style.display !== "none") {
      closeMuralForm();
    }
  }
});


/* ==========================================================================
15. LEITURA EM VOZ ALTA (TTS pt-BR) E DITADO POR VOZ (ACESSIBILIDADE)
   ========================================================================== */
let activeTtsButton = null;

function stopSpeaking() {
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (err) {}
  }
  if (activeTtsButton) {
    activeTtsButton.classList.remove("active");
    const span = activeTtsButton.querySelector("span");
    const orig = activeTtsButton.getAttribute("data-orig-label");
    if (span && orig) span.textContent = orig;
    activeTtsButton = null;
  }
}

function speakText(text, btnEl) {
  if (!("speechSynthesis" in window)) {
    showToast("Leitura em voz alta não suportada neste navegador.");
    return;
  }
  if (activeTtsButton && activeTtsButton === btnEl) {
    stopSpeaking();
    return;
  }
  stopSpeaking();

  const utter = new SpeechSynthesisUtterance(String(text || "").trim());
  utter.lang = "pt-BR";
  utter.rate = 0.96;

  if (btnEl) {
    const span = btnEl.querySelector("span");
    if (span && !btnEl.getAttribute("data-orig-label")) {
      btnEl.setAttribute("data-orig-label", span.textContent);
    }
    if (span) span.textContent = "Parar";
    btnEl.classList.add("active");
    activeTtsButton = btnEl;
  }

  utter.onend = () => stopSpeaking();
  utter.onerror = () => stopSpeaking();
  window.speechSynthesis.speak(utter);
}

function speakMedicamento(medId, btnEl) {
  const med = medicamentosData.find(m => m.id === medId);
  if (!med) return;
  const msg = `${med.nome}, ${med.dosagem}. Receituário: ${med.receita}. Documentos necessários: ${med.docs}. Disponível em: ${med.locais}.`;
  speakText(msg, btnEl);
}

function speakCommunityPost(postId, btnEl) {
  const post = communityData.find(p => p.id === postId);
  if (!post) return;
  const msg = `Comunicado de ${post.autor}, área ${post.tema}. ${post.texto}`;
  speakText(msg, btnEl);
}

function speakCurrentNews(btnEl) {
  const title = document.getElementById("detailNewsTitle")?.textContent || "";
  const text = document.getElementById("detailNewsText")?.textContent || "";
  if (!title && !text) return;
  speakText(`${title}. ${text}`, btnEl);
}

let activeRecognition = null;
function startVoiceDictation(targetInputId, btnEl) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    showToast("Ditado direto indisponível aqui. Use o microfone do teclado do celular.");
    return;
  }
  const input = document.getElementById(targetInputId);
  if (!input) return;

  if (activeRecognition) {
    try { activeRecognition.stop(); } catch (err) {}
    activeRecognition = null;
    if (btnEl) btnEl.classList.remove("recording");
    return;
  }

  const recognition = new SpeechRec();
  recognition.lang = "pt-BR";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  activeRecognition = recognition;

  if (btnEl) btnEl.classList.add("recording");
  showToast("Ouvindo... pode falar agora.");

  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript || "";
    if (transcript) {
      const current = input.value.trim();
      const maxLen = parseInt(input.getAttribute("maxlength") || "400", 10);
      input.value = (current ? `${current} ${transcript}` : transcript).slice(0, maxLen);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      showToast("Texto transcrito por voz.");
    }
  };
  recognition.onerror = () => {
    showToast("Não foi possível captar o áudio. Tente novamente ou digite.");
  };
  recognition.onend = () => {
    activeRecognition = null;
    if (btnEl) btnEl.classList.remove("recording");
  };
  try {
    recognition.start();
  } catch (err) {
    activeRecognition = null;
    if (btnEl) btnEl.classList.remove("recording");
  }
}


function toggleFavoriteMed(medId) {
  if (!currentUser) {
    showToast("Faça login para salvar seus medicamentos.");
    return;
  }
  const prefs = getCurrentAccountPrefs();
  const favs = Array.isArray(prefs.favoriteMeds) ? [...prefs.favoriteMeds] : [];
  const idx = favs.indexOf(medId);
  if (idx >= 0) {
    favs.splice(idx, 1);
    updateCurrentAccountPrefs({ favoriteMeds: favs });
    showToast("Removido de Meus Remédios.");
  } else {
    favs.push(medId);
    updateCurrentAccountPrefs({ favoriteMeds: favs });
    showToast("Salvo em Meus Remédios na sua conta.");
  }
  renderMedicamentosList();
}
