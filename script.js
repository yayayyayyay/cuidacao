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
  fontSize: "normal",
  fontIdx: 1,
  letterSpacing: "normal",
  wordSpacing: "normal",
  lineHeight: "normal",
  highContrast: false,
  highlightLinks: false,
  readableFont: false,
  boldText: false,
  readingSpacing: false,
  largeTargets: false,
  reduceMotion: false,
  vlibras: false,
  syncAccessibilityOptIn: false,
  prefMedAlerts: true,
  prefOngAlerts: true,
  favoriteMeds: []
};

const FONT_SIZE_STEPS = ["normal", "large", "xlarge", "xxlarge"];
const FONT_SIZE_LABELS = {
  normal: "Normal",
  large: "Grande",
  xlarge: "Muito Grande",
  xxlarge: "Extra Grande"
};

function normalizeFontSizeValue(val, fallbackIdx) {
  const s = String(val || "").trim().toLowerCase();
  if (s === "default") return "normal";
  if (FONT_SIZE_STEPS.includes(s)) return s;
  if (typeof fallbackIdx === "number") {
    if (fallbackIdx >= 4) return "xxlarge";
    if (fallbackIdx === 3) return "xlarge";
    if (fallbackIdx === 2) return "large";
  }
  return "normal";
}

function fontSizeToIdx(size) {
  const norm = normalizeFontSizeValue(size);
  if (norm === "xxlarge") return 4;
  if (norm === "xlarge") return 3;
  if (norm === "large") return 2;
  return 1;
}

function normalizeServerA11yPrefs(raw) {
  if (!raw || typeof raw !== "object") return {};
  const out = {};
  if (raw.fontSize) {
    out.fontSize = normalizeFontSizeValue(raw.fontSize);
    out.fontIdx = fontSizeToIdx(out.fontSize);
  }
  if (["normal", "wide", "xwide"].includes(raw.letterSpacing)) out.letterSpacing = raw.letterSpacing;
  if (["normal", "wide", "xwide"].includes(raw.wordSpacing)) out.wordSpacing = raw.wordSpacing;
  if (["normal", "comfortable", "relaxed"].includes(raw.lineHeight)) out.lineHeight = raw.lineHeight;
  if (["light", "dark", "high-contrast"].includes(raw.theme)) {
    out.theme = raw.theme;
    out.highContrast = raw.theme === "high-contrast" || Boolean(raw.highContrast);
  } else if (typeof raw.highContrast === "boolean") {
    out.highContrast = raw.highContrast;
    if (raw.highContrast) out.theme = "high-contrast";
  }
  if (typeof raw.highlightLinks === "boolean") out.highlightLinks = raw.highlightLinks;
  if (typeof raw.readableFont === "boolean") out.readableFont = raw.readableFont;
  if (typeof raw.boldText === "boolean") out.boldText = raw.boldText;
  if (typeof raw.largeTargets === "boolean") out.largeTargets = raw.largeTargets;
  if (typeof raw.reduceMotion === "boolean") out.reduceMotion = raw.reduceMotion;
  if (typeof raw.vlibras === "boolean") out.vlibras = raw.vlibras;
  return out;
}

function buildServerAccessibilityPayload(prefs) {
  const p = Object.assign({}, DEFAULT_ACCOUNT_PREFS, prefs || {});
  const theme = ["light", "dark", "high-contrast"].includes(p.theme)
    ? p.theme
    : (p.highContrast ? "high-contrast" : "light");
  return {
    fontSize: normalizeFontSizeValue(p.fontSize, p.fontIdx),
    letterSpacing: ["normal", "wide", "xwide"].includes(p.letterSpacing) ? p.letterSpacing : "normal",
    wordSpacing: ["normal", "wide", "xwide"].includes(p.wordSpacing) ? p.wordSpacing : "normal",
    lineHeight: ["normal", "comfortable", "relaxed"].includes(p.lineHeight) ? p.lineHeight : "normal",
    theme,
    highContrast: theme === "high-contrast" || Boolean(p.highContrast),
    highlightLinks: Boolean(p.highlightLinks),
    reduceMotion: Boolean(p.reduceMotion),
    readableFont: Boolean(p.readableFont),
    boldText: Boolean(p.boldText),
    largeTargets: Boolean(p.largeTargets),
    vlibras: Boolean(p.vlibras)
  };
}

let a11ySyncTimer = null;
function setA11ySyncStatus(text, isError = false) {
  const el = document.getElementById("a11ySyncStatus");
  if (!el) return;
  el.textContent = text;
  el.style.color = isError ? "#dc2626" : "var(--brand-primary)";
}

function persistAccessibilityPrefsToServer(prefs, immediate = false, forceOptOutSync = false) {
  const optIn = Boolean(prefs && prefs.syncAccessibilityOptIn);
  if (!currentUser || !currentUser.token) {
    setA11ySyncStatus("Salvo neste dispositivo");
    return;
  }
  if (!optIn && !forceOptOutSync) {
    setA11ySyncStatus("Salvo apenas neste dispositivo (LGPD)");
    return;
  }
  const runSave = async () => {
    setA11ySyncStatus(optIn ? "Salvando na conta..." : "Removendo sincronia na nuvem...");
    try {
      const payload = optIn
        ? Object.assign(buildServerAccessibilityPayload(prefs), { syncAccessibilityOptIn: true })
        : { syncAccessibilityOptIn: false };
      const res = await apiRequest("/api/v1/auth/preferences", {
        method: "PUT",
        body: JSON.stringify(payload)
      });
      if (res.ok && res.data) {
        currentUser.sync_accessibility_opt_in = optIn;
        setJsonStorage("cuidacao_user_session", currentUser);
        if (optIn && res.data.accessibility_prefs) {
          saveAccountProfileRecord(currentUser, Object.assign(normalizeServerA11yPrefs(res.data.accessibility_prefs), { syncAccessibilityOptIn: true }));
          setA11ySyncStatus("Sincronizado na sua conta");
        } else {
          setA11ySyncStatus("Salvo apenas neste dispositivo (LGPD)");
        }
      } else {
        setA11ySyncStatus("Salvo localmente (sem sincronia)", true);
      }
    } catch (_) {
      setA11ySyncStatus("Salvo localmente (offline)", true);
    }
  };
  clearTimeout(a11ySyncTimer);
  if (immediate) {
    runSave();
  } else {
    a11ySyncTimer = setTimeout(runSave, 180);
  }
}

function handleSyncA11yOptInChange(enabled) {
  const nextOptIn = Boolean(enabled);
  updateCurrentAccountPrefs({ syncAccessibilityOptIn: nextOptIn });
  const full = currentUser ? getCurrentAccountPrefs() : Object.assign({}, DEFAULT_ACCOUNT_PREFS, { syncAccessibilityOptIn: nextOptIn });
  full.syncAccessibilityOptIn = nextOptIn;
  applyAccountPreferencesToUI(full);
  persistAccessibilityPrefsToServer(full, true, !nextOptIn);
  showToast(
    nextOptIn
      ? "Sincronização de acessibilidade na nuvem ativada (Art. 11 LGPD)."
      : "Sincronização na nuvem desativada. Preferências mantidas apenas neste dispositivo."
  );
}

async function syncProfileFromServer() {
  if (!currentUser || !currentUser.token) return;
  try {
    const res = await apiRequest("/api/v1/auth/me", { method: "GET" });
    if (res.ok && res.data && res.data.user) {
      const u = res.data.user;
      currentUser.id = u.id || currentUser.id;
      currentUser.nome = u.name || currentUser.nome;
      currentUser.bairro = u.neighborhood || currentUser.bairro;
      currentUser.email = u.email || currentUser.email;
      currentUser.role = u.role || currentUser.role;
      currentUser.privacy_consent_version = u.privacy_consent_version || currentUser.privacy_consent_version || "2026-12-lgpd-v1";
      currentUser.privacy_consent_at = u.privacy_consent_at || currentUser.privacy_consent_at || "";
      currentUser.adult_declared = Boolean(u.adult_declared);
      const serverOptIn = Boolean(u.sync_accessibility_opt_in || u.syncAccessibilityOptIn);
      currentUser.sync_accessibility_opt_in = serverOptIn;
      if (serverOptIn) {
        const serverPrefs = Object.assign(normalizeServerA11yPrefs(u.accessibility_prefs), { syncAccessibilityOptIn: true });
        saveAccountProfileRecord(currentUser, serverPrefs);
        setA11ySyncStatus("Sincronizado na sua conta");
      } else {
        saveAccountProfileRecord(currentUser, { syncAccessibilityOptIn: false });
        setA11ySyncStatus("Salvo apenas neste dispositivo (LGPD)");
      }
      setJsonStorage("cuidacao_user_session", currentUser);
      syncUserInterfaceWithSession();
      applyAccountPreferencesToUI(getCurrentAccountPrefs());
    }
  } catch (_) {}
}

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
    id: user.id || existing.id || "",
    nome: user.nome,
    documento: user.documento,
    bairro: user.bairro,
    email: user.email,
    role: user.role || existing.role || "citizen",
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
  const fontSize = normalizeFontSizeValue(p.fontSize, p.fontIdx);
  const letterSpacing = ["normal", "wide", "xwide"].includes(p.letterSpacing) ? p.letterSpacing : "normal";
  const wordSpacing = ["normal", "wide", "xwide"].includes(p.wordSpacing) ? p.wordSpacing : "normal";
  const lineHeight = ["normal", "comfortable", "relaxed"].includes(p.lineHeight) ? p.lineHeight : "normal";
  const theme = ["light", "dark", "high-contrast"].includes(p.theme)
    ? p.theme
    : (p.highContrast ? "high-contrast" : "light");

  applyAppTheme(theme);

  const root = document.documentElement;
  root.setAttribute("data-font", fontSize);
  root.setAttribute("data-letter-spacing", letterSpacing);
  root.setAttribute("data-word-spacing", wordSpacing);
  root.setAttribute("data-line-height", lineHeight);
  root.setAttribute("data-high-contrast", theme === "high-contrast" || p.highContrast ? "true" : "false");
  root.setAttribute("data-highlight-links", p.highlightLinks ? "true" : "false");
  root.setAttribute("data-readable-font", p.readableFont ? "true" : "false");
  root.setAttribute("data-bold-text", p.boldText ? "true" : "false");
  root.setAttribute("data-large-targets", p.largeTargets ? "true" : "false");
  root.setAttribute("data-reduce-motion", p.reduceMotion ? "true" : "false");

  document.querySelectorAll("[data-a11y-fontsize]").forEach(btn => {
    const active = btn.getAttribute("data-a11y-fontsize") === fontSize;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
  document.querySelectorAll("[data-a11y-letter]").forEach(btn => {
    const active = btn.getAttribute("data-a11y-letter") === letterSpacing;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
  document.querySelectorAll("[data-a11y-word]").forEach(btn => {
    const active = btn.getAttribute("data-a11y-word") === wordSpacing;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
  document.querySelectorAll("[data-a11y-line]").forEach(btn => {
    const active = btn.getAttribute("data-a11y-line") === lineHeight;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  const bindChk = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.checked = Boolean(val);
  };
  bindChk("prefHighlightLinks", p.highlightLinks);
  bindChk("prefReadableFont", p.readableFont);
  bindChk("prefBoldText", p.boldText);
  bindChk("prefLargeTargets", p.largeTargets);
  bindChk("prefReduceMotion", p.reduceMotion);
  bindChk("prefVLibras", p.vlibras);
  bindChk("prefSyncA11yCloud", Boolean(p.syncAccessibilityOptIn));
  bindChk("prefMedAlerts", p.prefMedAlerts);
  bindChk("prefOngAlerts", p.prefOngAlerts);

  toggleVLibrasWidget(Boolean(p.vlibras));
}

function setA11yOption(key, value) {
  const patch = {};
  patch[key] = value;
  if (key === "fontSize") {
    patch.fontSize = normalizeFontSizeValue(value);
    patch.fontIdx = fontSizeToIdx(patch.fontSize);
  }
  updateCurrentAccountPrefs(patch);
  const full = currentUser ? getCurrentAccountPrefs() : Object.assign({}, DEFAULT_ACCOUNT_PREFS, patch);
  applyAccountPreferencesToUI(full);
  persistAccessibilityPrefsToServer(full);
  showToast("Preferência de acessibilidade atualizada.");
}

function saveAccountAccessibilityPrefs() {
  const readChk = (id) => Boolean(document.getElementById(id)?.checked);
  const next = {
    highlightLinks: readChk("prefHighlightLinks"),
    readableFont: readChk("prefReadableFont"),
    boldText: readChk("prefBoldText"),
    largeTargets: readChk("prefLargeTargets"),
    reduceMotion: readChk("prefReduceMotion"),
    vlibras: readChk("prefVLibras")
  };
  updateCurrentAccountPrefs(next);
  const full = getCurrentAccountPrefs();
  applyAccountPreferencesToUI(full);
  persistAccessibilityPrefsToServer(full);
  showToast("Acessibilidade salva na sua conta.");
}

function resetAccessibilityPrefs() {
  const resetPatch = {
    theme: "light",
    fontSize: "normal",
    fontIdx: 1,
    letterSpacing: "normal",
    wordSpacing: "normal",
    lineHeight: "normal",
    highContrast: false,
    highlightLinks: false,
    readableFont: false,
    boldText: false,
    readingSpacing: false,
    largeTargets: false,
    reduceMotion: false,
    vlibras: false
  };
  updateCurrentAccountPrefs(resetPatch);
  const full = currentUser ? getCurrentAccountPrefs() : Object.assign({}, DEFAULT_ACCOUNT_PREFS);
  applyAccountPreferencesToUI(full);
  persistAccessibilityPrefsToServer(full, true);
  showToast("Acessibilidade restaurada para o padrão.");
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

function handleBairroSelectChange(selectId, wrapId, inputId) {
  const select = document.getElementById(selectId);
  const wrap = document.getElementById(wrapId);
  const input = document.getElementById(inputId);
  if (!select || !wrap || !input) return;
  const isOutros = select.value === "Outros" || select.value === "Outro";
  wrap.style.display = isOutros ? "block" : "none";
  input.required = isOutros && selectId !== "denunciaBairroFilter" && selectId !== "muralBairroFilter";
  if (isOutros) {
    input.focus();
  } else {
    input.value = "";
  }
}

function getBairroSelectValue(selectId, inputId) {
  const select = document.getElementById(selectId);
  const input = document.getElementById(inputId);
  if (!select) return "";
  if (select.value === "Outros" || select.value === "Outro") {
    return (input ? input.value : "").trim();
  }
  return select.value.trim();
}

function setBairroSelectValue(selectId, wrapId, inputId, value) {
  const select = document.getElementById(selectId);
  const wrap = document.getElementById(wrapId);
  const input = document.getElementById(inputId);
  if (!select) return;
  const targetNorm = normalizeSearchText(value);
  let matched = "";
  if (targetNorm) {
    for (const opt of Array.from(select.options)) {
      if (opt.value && opt.value !== "Outros" && opt.value !== "Outro" && normalizeSearchText(opt.value) === targetNorm) {
        matched = opt.value;
        break;
      }
    }
  }
  if (matched) {
    select.value = matched;
    if (wrap) wrap.style.display = "none";
    if (input) {
      input.value = "";
      input.required = false;
    }
  } else if (value && String(value).trim()) {
    select.value = "Outros";
    if (wrap) wrap.style.display = "block";
    if (input) {
      input.value = String(value).trim();
      input.required = selectId !== "denunciaBairroFilter" && selectId !== "muralBairroFilter";
    }
  } else {
    select.selectedIndex = 0;
    if (wrap) wrap.style.display = "none";
    if (input) {
      input.value = "";
      input.required = false;
    }
  }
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
    if (nEl) nEl.value = currentUser.nome || "";
    setBairroSelectValue("editProfileBairroSelect", "editProfileBairroOutroWrap", "editProfileBairro", currentUser.bairro || "Perequê");
    if (nEl) nEl.focus();
  }
}

async function handleProfileSave(e) {
  e.preventDefault();
  if (!currentUser) return;
  const nome = (document.getElementById("editProfileName")?.value || "").trim();
  const bairro = getBairroSelectValue("editProfileBairroSelect", "editProfileBairro");
  if (!nome || !bairro) {
    showToast("Preencha nome e bairro.");
    return;
  }
  if (contemLinguagemInadequada(nome) || contemLinguagemInadequada(bairro)) {
    showToast("Ops! Linguagem inadequada detectada no perfil. Use um nome respeitoso.");
    return;
  }

  if (currentUser.token) {
    try {
      const res = await apiRequest("/api/v1/auth/profile", {
        method: "PUT",
        body: JSON.stringify({ name: nome, neighborhood: bairro })
      });
      if (res.ok && res.data && res.data.user) {
        currentUser.nome = res.data.user.name || nome;
        currentUser.bairro = res.data.user.neighborhood || bairro;
      } else {
        currentUser.nome = nome;
        currentUser.bairro = bairro;
      }
    } catch (_) {
      currentUser.nome = nome;
      currentUser.bairro = bairro;
    }
  } else {
    currentUser.nome = nome;
    currentUser.bairro = bairro;
  }

  setJsonStorage("cuidacao_user_session", currentUser);
  saveAccountProfileRecord(currentUser);
  syncUserInterfaceWithSession();
  toggleEditProfileForm(false);
  showToast("Perfil da conta salvo no servidor.");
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

const ADMIN_EMAILS = ["admin@cuidacao.org.br"];
const ADMIN_MEDS_STATE_KEY = "cuidacao_admin_meds_state_v1";
const ADMIN_FARMACIAS_KEY = "cuidacao_admin_farmacias_v1";
// Same-origin inteligente: quando acessado diretamente no Render (ou servidor Python local com porta),
// usa caminho relativo "" (sem preflight CORS); no Netlify ou APK Capacitor, aponta para o Render.
const CUIDACAO_API_BASE = (() => {
  try {
    if (typeof window !== "undefined" && window.location) {
      const host = String(window.location.hostname || "").toLowerCase();
      const port = String(window.location.port || "");
      if (
        host === "cuidacao-api.onrender.com" ||
        host.endsWith(".onrender.com") ||
        ((host === "127.0.0.1" || host === "localhost") && port !== "")
      ) {
        return "";
      }
    }
  } catch (_) {}
  return "https://cuidacao-api.onrender.com";
})();

function isCurrentUserAdmin() {
  if (!currentUser) return false;
  const mail = String(currentUser.email || currentUser.documento || "").trim().toLowerCase();
  return currentUser.role === "admin" || ADMIN_EMAILS.includes(mail);
}

function getCurrentUserId() {
  if (!currentUser) return "";
  if (currentUser.id) return String(currentUser.id);
  const mail = String(currentUser.email || currentUser.documento || "").trim().toLowerCase();
  return mail ? `local:${mail}` : "";
}

function canManageItem(item) {
  if (!currentUser || !item) return false;
  if (isCurrentUserAdmin()) return true;
  const myId = getCurrentUserId();
  if (item.autor_id && myId && String(item.autor_id) === myId) return true;
  const myEmail = String(currentUser.email || currentUser.documento || "").trim().toLowerCase();
  const itemEmail = String(item.autorEmail || item.author_email || "").trim().toLowerCase();
  if (myEmail && itemEmail && myEmail === itemEmail) return true;
  return false;
}

async function apiRequest(path, options = {}) {
  const headers = Object.assign({ "Content-Type": "application/json" }, options.headers || {});
  if (currentUser && currentUser.token) {
    headers["Authorization"] = `Bearer ${currentUser.token}`;
  }
  if (currentUser && currentUser.csrfToken) {
    headers["X-CSRF-Token"] = currentUser.csrfToken;
  }
  const resp = await fetch(
    `${CUIDACAO_API_BASE}${path}`,
    Object.assign(
      { credentials: CUIDACAO_API_BASE === "" ? "same-origin" : "omit" },
      options,
      { headers }
    )
  );
  let data = null;
  try {
    data = await resp.json();
  } catch (_) {}
  return { ok: resp.ok, status: resp.status, data };
}

function mapBackendReportToLocal(item) {
  const catMap = { ambiental: "Ambiental", animal: "Proteção Animal", outros: "Outros" };
  const statusMap = {
    recebida: "Protocolo Registrado",
    em_analise: "Em análise técnica",
    encaminhada: "Equipe técnica acionada",
    em_atendimento: "Em atendimento",
    concluida: "Concluído"
  };
  const latNum = item.latitude !== null && item.latitude !== undefined ? Number(item.latitude) : NaN;
  const lngNum = item.longitude !== null && item.longitude !== undefined ? Number(item.longitude) : NaN;
  let coords = (Number.isFinite(latNum) && Number.isFinite(lngNum)) ? [latNum, lngNum] : null;
  if (!coords && typeof resolveBairroFallbackCoords === "function") {
    coords = resolveBairroFallbackCoords(item.neighborhood || item.location || "") || [-23.9932, -46.2564];
  }
  return {
    id: item.id || Date.now(),
    backendId: item.id,
    protocolo: item.protocol,
    categoria: catMap[item.category] || item.category || "Outros",
    tipo: item.incident_type || "Ocorrência",
    local: item.location || "",
    bairro: item.neighborhood || "",
    coords,
    descricao: item.description || "",
    imagem: "",
    isAnonymous: Boolean(item.is_anonymous || item.isAnonymous),
    status: item.status_label || statusMap[item.status] || item.status || "Protocolo Registrado",
    autor_id: item.autor_id || item.user_id || "",
    autorEmail: item.author_email || "",
    autorNome: item.author_name || ""
  };
}

async function syncBackendDenuncias() {
  if (!currentUser || !currentUser.token) return;
  try {
    const { ok, data } = await apiRequest("/api/v1/reports", { method: "GET" });
    if (!ok || !data || !Array.isArray(data.data)) return;
    const prevImgByProto = new Map();
    denunciasHistory.forEach(local => {
      if (local && local.protocolo && local.imagem) {
        prevImgByProto.set(local.protocolo, local.imagem);
      }
    });
    // Fonte única de verdade: SQLite via /api/v1/reports (remove itens estáticos locais órfãos)
    denunciasHistory = data.data.map(item => {
      const mapped = mapBackendReportToLocal(item);
      if (!mapped.imagem && prevImgByProto.has(mapped.protocolo)) {
        mapped.imagem = prevImgByProto.get(mapped.protocolo);
      }
      return mapped;
    });
    setJsonStorage("cuidacao_denuncias", denunciasHistory);
    renderDenunciasHistory();
    if (typeof renderMapPoints === "function") {
      renderMapPoints(currentMapFilter);
    }
  } catch (_) {}
}

async function syncBackendMural() {
  try {
    const { ok, data } = await apiRequest("/api/v1/mural", { method: "GET" });
    if (!ok || !data || !Array.isArray(data.data) || data.data.length === 0) return;
    const byKey = new Map();
    data.data.forEach(p => {
      const normalized = {
        id: p.id,
        backendId: p.id,
        autor_id: p.autor_id || p.user_id || "",
        autor: p.autor || "Morador",
        autorEmail: p.autorEmail || "",
        tema: p.tema || "Ação Comunitária",
        bairro: p.bairro || "",
        texto: p.texto || "",
        imagem: p.imagem || "",
        curtidas: Number(p.curtidas) || 0,
        apoiadores: Array.isArray(p.apoiadores) ? p.apoiadores : [],
        feedbacks: Array.isArray(p.feedbacks) ? p.feedbacks : []
      };
      byKey.set(`b:${p.id}`, normalized);
    });
    communityData.forEach(local => {
      const k = local.backendId ? `b:${local.backendId}` : `l:${local.id}`;
      if (!byKey.has(k)) byKey.set(k, local);
    });
    communityData = Array.from(byKey.values());
    saveCommunityState();
    renderCommunityFeed();
  } catch (_) {}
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
    coords: resolveBairroFallbackCoords(bairro.trim(), cep.trim()) || [-23.9932, -46.2568],
    beneficios: beneficios.trim()
  };
  farmaciaPopularData.unshift(nova);
  saveAdminFarmaciasState();
  renderFarmaciaPopularResults();
  if (leafletMapInstance) renderMapPoints(currentMapFilter);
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

  const newBairro = bairro.trim() || cur.bairro;
  const newCep = cep.trim() || cur.cep;
  farmaciaPopularData[idx] = Object.assign({}, cur, {
    nome: nome.trim() || cur.nome,
    endereco: endereco.trim() || cur.endereco,
    bairro: newBairro,
    cep: newCep,
    telefone: telefone.trim() || cur.telefone,
    horario: horario.trim() || cur.horario,
    coords: cur.coords || resolveBairroFallbackCoords(newBairro, newCep) || [-23.9932, -46.2568],
    beneficios: beneficios.trim() || cur.beneficios
  });
  saveAdminFarmaciasState();
  renderFarmaciaPopularResults();
  if (leafletMapInstance) renderMapPoints(currentMapFilter);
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
  if (leafletMapInstance) renderMapPoints(currentMapFilter);
  showToast(`Farmácia "${fp.nome}" removida.`);
}

async function adminChangeDenunciaStatus(id) {
  if (!isCurrentUserAdmin()) return;
  const d = denunciasHistory.find(item => item.id === id);
  if (!d) return;
  const novoStatus = prompt(
    "Novo status da denúncia (ex: Protocolo registrado, Em análise, Equipe técnica acionada, Concluída):",
    d.status
  );
  if (!novoStatus || !novoStatus.trim()) return;
  d.status = novoStatus.trim();
  if (d.protocolo && currentUser && currentUser.token) {
    const norm = normalizeSearchText(d.status);
    const code = norm.includes("conclu") ? "concluida"
      : norm.includes("atendimento") ? "em_atendimento"
      : norm.includes("encaminh") || norm.includes("equipe") ? "encaminhada"
      : norm.includes("analise") ? "em_analise"
      : "recebida";
    try {
      await apiRequest(`/api/v1/reports/${encodeURIComponent(d.protocolo)}`, {
        method: "PATCH",
        body: JSON.stringify({ status: code })
      });
    } catch (_) {}
  }
  setJsonStorage("cuidacao_denuncias", denunciasHistory);
  renderDenunciasHistory();
  showToast(`Status atualizado para "${d.status}".`);
}

const DEMO_ACCOUNT_DEFAULT = {
  nome: "Morador CuidAção",
  documento: "morador@cuidacao.org.br",
  email: "morador@cuidacao.org.br",
  bairro: "Vicente de Carvalho",
  password: "cuidacao2026"
};

function ensureDemoAccountSaved() {
  const profiles = getAllAccountProfiles();
  if (!profiles[DEMO_ACCOUNT_DEFAULT.email]) {
    saveAccountProfileRecord(DEMO_ACCOUNT_DEFAULT, Object.assign({}, DEFAULT_ACCOUNT_PREFS));
  }
}

async function fetchAuthWithTimeout(url, bodyObj, timeoutMs = 25000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const isSameOrigin = CUIDACAO_API_BASE === "";
    return await fetch(url, {
      method: "POST",
      mode: isSameOrigin ? "same-origin" : "cors",
      credentials: isSameOrigin ? "same-origin" : "omit",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyObj),
      signal: controller.signal
    });
  } finally {
    clearTimeout(timer);
  }
}

async function handleLoginSubmit(e) {
  e.preventDefault();

  const identifier = document.getElementById("loginIdentifier").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!identifier || !password) {
    showToast("Preencha suas credenciais para acessar.");
    return;
  }

  const submitBtn = e.target ? e.target.querySelector('button[type="submit"]') : null;
  const origBtnText = submitBtn ? submitBtn.textContent : "";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Conectando...";
  }

  // Autentica SEMPRE primeiro na API oficial no Render (CUIDACAO_API_BASE), sem depender do localStorage
  try {
    const resp = await fetchAuthWithTimeout(
      `${CUIDACAO_API_BASE}/api/v1/auth/login`,
      { email: identifier, password },
      25000
    );
    const ct = resp.headers.get("content-type") || "";
    if (ct.includes("application/json")) {
      const data = await resp.json();
      if (resp.ok && data && data.user) {
        const userEmail = data.user.email || identifier;
        const isAdminRole = data.user.role === "admin" || ADMIN_EMAILS.includes(String(userEmail).trim().toLowerCase());
        currentUser = {
          id: data.user.id || `local:${String(userEmail).toLowerCase()}`,
          nome: data.user.name || identifier,
          documento: userEmail,
          bairro: data.user.neighborhood || "Guarujá",
          email: userEmail,
          role: isAdminRole ? "admin" : (data.user.role || "citizen"),
          token: data.token || "",
          csrfToken: data.csrfToken || "",
          privacy_consent_version: data.user.privacy_consent_version || "2026-12-lgpd-v1",
          privacy_consent_at: data.user.privacy_consent_at || "",
          adult_declared: Boolean(data.user.adult_declared),
          sync_accessibility_opt_in: Boolean(data.user.sync_accessibility_opt_in || data.user.syncAccessibilityOptIn),
          password
        };
        const loginOptIn = Boolean(currentUser.sync_accessibility_opt_in);
        const serverPrefs = loginOptIn
          ? Object.assign(normalizeServerA11yPrefs(data.user.accessibility_prefs), { syncAccessibilityOptIn: true })
          : { syncAccessibilityOptIn: false };
        saveAccountProfileRecord(currentUser, serverPrefs);
        setJsonStorage("cuidacao_user_session", currentUser);
        setA11ySyncStatus(loginOptIn ? "Sincronizado na sua conta" : "Salvo apenas neste dispositivo (LGPD)");
        completeAuthentication(`Bem-vindo(a), ${currentUser.nome}.`);
        return;
      }
      if (resp.status === 404 || resp.status === 401 || resp.status === 400 || resp.status === 429) {
        showToast(data.message || data.error || 'Conta não encontrada, se ainda não criou, crie uma na aba "Criar Conta"');
        return;
      }
    }
  } catch (_) {
    // Fallback offline apenas se a API no Render estiver inacessível (sem internet)
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = origBtnText || "Acessar Plataforma";
    }
  }

  ensureDemoAccountSaved();
  const profiles = getAllAccountProfiles();
  const key = identifier.toLowerCase();
  const existingProfile = profiles[key];

  if (!existingProfile || !existingProfile.password) {
    showToast("Sem conexão com o servidor no momento. Verifique sua internet e tente novamente.");
    return;
  }

  if (existingProfile.password !== password) {
    showToast("Senha incorreta para esta conta.");
    return;
  }

  const localIsAdmin = existingProfile.role === "admin" || ADMIN_EMAILS.includes(String(existingProfile.email || "").trim().toLowerCase());
  currentUser = {
    id: existingProfile.id || `local:${String(existingProfile.email || key).toLowerCase()}`,
    nome: existingProfile.nome,
    documento: existingProfile.documento,
    bairro: existingProfile.bairro,
    email: existingProfile.email,
    role: localIsAdmin ? "admin" : "citizen",
    token: existingProfile.token || "",
    csrfToken: existingProfile.csrfToken || "",
    password: existingProfile.password
  };

  saveAccountProfileRecord(currentUser);
  setJsonStorage("cuidacao_user_session", currentUser);
  completeAuthentication(`Bem-vindo(a), ${currentUser.nome} (modo offline).`);
}

let pendingRegisterPayload = null;

function clearRegisterTermsHighlight() {
  const box = document.getElementById("registerTermsAgreeBox");
  if (box) box.classList.remove("terms-check-highlight");
}

function resetRegisterFormFields() {
  const nameEl = document.getElementById("regName");
  const docEl = document.getElementById("regDoc");
  const passEl = document.getElementById("regPassword");
  const bairroSel = document.getElementById("regBairro");
  const outroEl = document.getElementById("regBairroOutro");
  const outroWrap = document.getElementById("regBairroOutroWrap");
  const privEl = document.getElementById("regPrivacyConsent");
  const adultEl = document.getElementById("regAdultDeclared");
  const agreeChk = document.getElementById("registerTermsAgreeCheck");
  if (nameEl) nameEl.value = "";
  if (docEl) docEl.value = "";
  if (passEl) passEl.value = "";
  if (bairroSel) bairroSel.selectedIndex = 0;
  if (outroEl) outroEl.value = "";
  if (outroWrap) outroWrap.style.display = "none";
  if (privEl) privEl.value = "false";
  if (adultEl) adultEl.value = "false";
  if (agreeChk) agreeChk.checked = false;
  clearRegisterTermsHighlight();
}

function openRegisterTermsModal() {
  const agreeChk = document.getElementById("registerTermsAgreeCheck");
  if (agreeChk) agreeChk.checked = false;
  clearRegisterTermsHighlight();
  const sheet = document.getElementById("registerTermsSheet");
  if (sheet) sheet.classList.add("open");
}

function closeRegisterTermsModalOnly() {
  const sheet = document.getElementById("registerTermsSheet");
  if (sheet) sheet.classList.remove("open");
}

function rejectRegisterTerms() {
  pendingRegisterPayload = null;
  closeRegisterTermsModalOnly();
  resetRegisterFormFields();
  switchAuthTab("login");
  showToast("Cadastro cancelado. É necessário aceitar os Termos e Condições para criar uma conta.");
}

async function handleRegisterSubmit(e) {
  e.preventDefault();
  const nome = (document.getElementById("regName")?.value || "").trim();
  const doc = (document.getElementById("regDoc")?.value || "").trim();
  const bairro = getBairroSelectValue("regBairro", "regBairroOutro");
  const regPass = (document.getElementById("regPassword")?.value || "").trim();

  if (!nome) {
    showToast("Informe seu nome completo para criar a conta.");
    document.getElementById("regName")?.focus();
    return;
  }
  if (!doc || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(doc)) {
    showToast("Informe um endereço de e-mail válido.");
    document.getElementById("regDoc")?.focus();
    return;
  }
  if (!bairro) {
    showToast("Selecione ou informe o seu bairro de residência.");
    document.getElementById("regBairro")?.focus();
    return;
  }
  if (regPass.length < 6) {
    showToast("A senha deve ter pelo menos 6 caracteres.");
    document.getElementById("regPassword")?.focus();
    return;
  }
  if (contemLinguagemInadequada(nome) || contemLinguagemInadequada(doc) || contemLinguagemInadequada(bairro)) {
    showToast("Ops! Linguagem inadequada detectada no cadastro. Use dados respeitosos.");
    return;
  }

  pendingRegisterPayload = { nome, doc, bairro, regPass };
  openRegisterTermsModal();
}

async function confirmRegisterTermsAccept() {
  const agreeChk = document.getElementById("registerTermsAgreeCheck");
  const agreeBox = document.getElementById("registerTermsAgreeBox");
  if (!agreeChk || !agreeChk.checked) {
    if (agreeBox) agreeBox.classList.add("terms-check-highlight");
    agreeChk?.focus();
    showToast("Marque a caixa de confirmação para aceitar os Termos de Uso e a Política de Privacidade (LGPD).");
    return;
  }
  if (!pendingRegisterPayload) {
    closeRegisterTermsModalOnly();
    return;
  }

  const { nome, doc, bairro, regPass } = pendingRegisterPayload;
  const privEl = document.getElementById("regPrivacyConsent");
  const adultEl = document.getElementById("regAdultDeclared");
  if (privEl) privEl.value = "true";
  if (adultEl) adultEl.value = "true";

  const acceptBtn = document.getElementById("btnAcceptRegisterTerms");
  const rejectBtn = document.getElementById("btnRejectRegisterTerms");
  const origBtnText = acceptBtn ? acceptBtn.textContent : "";
  if (acceptBtn) {
    acceptBtn.disabled = true;
    acceptBtn.textContent = "Criando conta...";
  }
  if (rejectBtn) rejectBtn.disabled = true;

  let backendUser = null;
  let backendToken = "";
  let backendCsrf = "";
  let reachedBackend = false;

  // Cadastra SEMPRE primeiro na API oficial no Render (CUIDACAO_API_BASE)
  try {
    const resp = await fetchAuthWithTimeout(
      `${CUIDACAO_API_BASE}/api/v1/auth/register`,
      { name: nome, email: doc, neighborhood: bairro, password: regPass, privacyConsent: true, adultDeclared: true },
      25000
    );
    const ct = resp.headers.get("content-type") || "";
    if (ct.includes("application/json")) {
      reachedBackend = true;
      const data = await resp.json();
      if (!resp.ok) {
        closeRegisterTermsModalOnly();
        pendingRegisterPayload = null;
        showToast(data.message || data.error || "Não foi possível concluir o cadastro.");
        if (resp.status === 409) switchAuthTab("login");
        return;
      }
      if (data) {
        backendUser = data.user || null;
        backendToken = data.token || "";
        backendCsrf = data.csrfToken || "";
      }
    }
  } catch (_) {
    // Fallback offline apenas se sem internet
  } finally {
    if (acceptBtn) {
      acceptBtn.disabled = false;
      acceptBtn.textContent = origBtnText || "Aceitar e Criar Conta";
    }
    if (rejectBtn) rejectBtn.disabled = false;
  }

  if (!reachedBackend) {
    const profiles = getAllAccountProfiles();
    if (profiles[doc.toLowerCase()] && profiles[doc.toLowerCase()].password) {
      closeRegisterTermsModalOnly();
      pendingRegisterPayload = null;
      showToast("Já existe uma conta cadastrada com este e-mail. Faça login.");
      switchAuthTab("login");
      return;
    }
  }

  pendingRegisterPayload = null;
  closeRegisterTermsModalOnly();
  resetRegisterFormFields();

  const isAdminEmail = ADMIN_EMAILS.includes(doc.toLowerCase());
  currentUser = {
    id: (backendUser && backendUser.id) || `local:${doc.toLowerCase()}`,
    nome: (backendUser && backendUser.name) || nome,
    documento: doc,
    bairro: (backendUser && backendUser.neighborhood) || bairro,
    email: doc,
    role: (backendUser && backendUser.role) || (isAdminEmail ? "admin" : "citizen"),
    token: backendToken,
    csrfToken: backendCsrf,
    privacy_consent_version: (backendUser && backendUser.privacy_consent_version) || "2026-12-lgpd-v1",
    privacy_consent_at: (backendUser && backendUser.privacy_consent_at) || new Date().toISOString(),
    adult_declared: true,
    sync_accessibility_opt_in: false,
    password: regPass
  };

  const initialPrefs = Object.assign(
    {},
    DEFAULT_ACCOUNT_PREFS,
    { syncAccessibilityOptIn: false }
  );
  saveAccountProfileRecord(currentUser, initialPrefs);
  setJsonStorage("cuidacao_user_session", currentUser);
  setA11ySyncStatus("Salvo apenas neste dispositivo (LGPD)");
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
  if (typeof renderFarmaciaPopularResults === "function") renderFarmaciaPopularResults();
  if (typeof syncBackendDenuncias === "function") syncBackendDenuncias();
  if (typeof syncBackendMural === "function") syncBackendMural();
  openAppScreen("inicio");
  if (toastMsg) showToast(toastMsg);
}

function handleLogout() {
  currentUser = null;
  setStorage("cuidacao_user_session", "");
  toggleEditProfileForm(false);
  const navAdmin = document.getElementById("navAdminUsers");
  if (navAdmin) navAdmin.style.display = "none";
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
  const navAdmin = document.getElementById("navAdminUsers");
  if (!currentUser) {
    if (overlay) overlay.classList.remove("hidden");
    if (navAdmin) navAdmin.style.display = "none";
    return;
  }

  if (overlay) overlay.classList.add("hidden");
  if (navAdmin) navAdmin.style.display = isCurrentUserAdmin() ? "flex" : "none";

  const firstName = currentUser.nome.split(" ")[0];
  const welcomeEl = document.getElementById("welcomeHeaderTitle");
  if (welcomeEl) {
    welcomeEl.textContent = `Olá, ${firstName}! Como podemos cuidar de você hoje?`;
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
  const adminBadgeEl = document.getElementById("settingsAdminBadge");
  const headerAvatarEl = document.getElementById("headerUserAvatar");
  const headerNameEl = document.getElementById("headerUserName");

  if (avatarEl) avatarEl.textContent = initials || "MC";
  if (nameEl) nameEl.textContent = currentUser.nome;
  if (metaEl) metaEl.textContent = `${currentUser.bairro} • ${currentUser.email || currentUser.documento}`;

  const consentMetaEl = document.getElementById("lgpdConsentMeta");
  if (consentMetaEl) {
    const ver = currentUser.privacy_consent_version || "2026-12-lgpd-v1";
    const dt = currentUser.privacy_consent_at ? formatAdminDatePtBr(currentUser.privacy_consent_at) : "registrado";
    consentMetaEl.textContent = `Versão ${ver} (${dt}) • DPO: privacidade@cuidacao.org.br`;
  }
  if (adminBadgeEl) adminBadgeEl.style.display = isCurrentUserAdmin() ? "inline-flex" : "none";
  if (headerAvatarEl) headerAvatarEl.textContent = initials || "MC";
  if (headerNameEl) headerNameEl.textContent = firstName || "Perfil";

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
let currentMedLimit = 36;
let medSearchDebounceTimer = null;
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
    applyAdminMedsState();
    renderMedicamentosList();
  } catch (_) {
    // Mantém catálogo base SUS/RENAME caso o arquivo JSON ainda não esteja presente
  } finally {
    anvisaCatalogLoading = false;
  }
}

function loadMoreMedicamentos() {
  currentMedLimit += 36;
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
  const adminMedBar = isCurrentUserAdmin() ? `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; padding:10px 12px; border-radius:12px; background:rgba(21,153,71,0.12); border:1px solid var(--brand-primary);">
      <span style="font-size:calc(0.73rem * var(--font-scale)); font-weight:700; color:var(--brand-primary);">Modo Administrador • Medicamentos</span>
      <button type="button" class="pill-btn active" onclick="adminAddMedicamento()">+ Novo Medicamento</button>
    </div>
  ` : "";
  const summaryBanner = adminMedBar + `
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
            ${isCurrentUserAdmin() ? `
              <button type="button" class="pill-btn" onclick="event.stopPropagation(); adminEditMedicamento(${med.id})">Editar</button>
              <button type="button" class="pill-btn" style="color:#dc2626; border-color:#fca5a5;" onclick="event.stopPropagation(); adminDeleteMedicamento(${med.id})">Excluir</button>
            ` : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");

  const remaining = filtered.length - visibleItems.length;
  const loadMoreBtn = remaining > 0 ? `
    <div style="margin-top:16px; display:flex; justify-content:center;">
      <button
        type="button"
        class="btn-main"
        style="max-width:440px;"
        onclick="loadMoreMedicamentos()"
      >
        Carregar mais medicamentos (+${Math.min(36, remaining)} de ${remaining.toLocaleString("pt-BR")} restantes)
      </button>
    </div>
  ` : "";

  container.innerHTML = summaryBanner + `<div class="cards-desktop-grid">${cardsHtml}</div>` + loadMoreBtn;
}

function searchMedicamentos(query) {
  currentMedQuery = query;
  currentMedLimit = 36;
  clearTimeout(medSearchDebounceTimer);
  medSearchDebounceTimer = setTimeout(() => {
    renderMedicamentosList();
  }, 180);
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
  currentMedLimit = 36;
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
let activeProximitySearch = null;
let fpAddressDebounceTimer = null;

// Coordenadas de referência por bairro/distrito de Guarujá (fallback seguro caso Nominatim falhe)
const GUARUJA_BAIRRO_COORDS = {
  "centro": [-23.9935, -46.2564],
  "pitangueiras": [-23.9942, -46.2572],
  "centro / pitangueiras": [-23.9936, -46.2564],
  "enseada": [-23.9825, -46.2280],
  "asturias": [-24.0020, -46.2695],
  "tombo": [-24.0110, -46.2718],
  "guaiuba": [-24.0165, -46.2865],
  "vicente de carvalho": [-23.9410, -46.2880],
  "paecara": [-23.9402, -46.2845],
  "parque estuario": [-23.9372, -46.2778],
  "vila auralia": [-23.9445, -46.2870],
  "vila aurea": [-23.9445, -46.2870],
  "monteiro da cruz": [-23.9360, -46.2795],
  "jardim boa esperanca": [-23.9495, -46.2740],
  "jardim conceicaozinha": [-23.9522, -46.2845],
  "santa rosa": [-23.9798, -46.2692],
  "santo antonio": [-23.9875, -46.2512],
  "vila maia": [-23.9896, -46.2630],
  "vila ligia": [-23.9830, -46.2640],
  "vila julia": [-23.9760, -46.2585],
  "morrinhos": [-23.9660, -46.2685],
  "pernambuco": [-23.9635, -46.1980],
  "balneario praia do pernambuco": [-23.9648, -46.1972],
  "mar casado": [-23.9672, -46.2015],
  "pereque": [-23.9362, -46.1835],
  "balneario praia do pereque": [-23.9366, -46.1838],
  "praia do pereque": [-23.9362, -46.1835],
  "jardim virginia": [-23.9788, -46.2195],
  "jardim dos passaros": [-23.9742, -46.2638],
  "vila baiana": [-23.9720, -46.2455],
  "enseada / santa rosa": [-23.9810, -46.2490],
  "sao miguel": [-23.9690, -46.2280]
};

const GUARUJA_CEP_PREFIX_COORDS = {
  "11410": [-23.9936, -46.2564],
  "11420": [-24.0020, -46.2695],
  "11421": [-24.0110, -46.2718],
  "11425": [-23.9985, -46.2630],
  "11430": [-23.9895, -46.2635],
  "11431": [-23.9825, -46.2655],
  "11432": [-23.9790, -46.2690],
  "11435": [-23.9742, -46.2638],
  "11440": [-23.9828, -46.2294],
  "11441": [-23.9800, -46.2355],
  "11442": [-23.9768, -46.2430],
  "11443": [-23.9755, -46.2245],
  "11444": [-23.9665, -46.2030],
  "11445": [-23.9635, -46.1980],
  "11446": [-23.9366, -46.1838],
  "11450": [-23.9408, -46.2882],
  "11451": [-23.9435, -46.2860],
  "11452": [-23.9455, -46.2820],
  "11453": [-23.9475, -46.2790],
  "11454": [-23.9495, -46.2755],
  "11460": [-23.9385, -46.2825],
  "11461": [-23.9372, -46.2785],
  "11462": [-23.9418, -46.2795],
  "11463": [-23.9440, -46.2770],
  "11464": [-23.9465, -46.2740],
  "11470": [-23.9502, -46.2740],
  "11471": [-23.9518, -46.2815],
  "11472": [-23.9535, -46.2850],
  "11495": [-23.9660, -46.2685]
};

function haversineDistanceMeters(lat1, lng1, lat2, lng2) {
  const R = 6371008.8;
  const toRad = d => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatEstimatedDistance(meters) {
  if (!Number.isFinite(meters) || meters < 0) return "";
  if (meters < 1000) {
    const rounded = Math.max(50, Math.round(meters / 10) * 10);
    return `~${rounded} m`;
  }
  return `~${(meters / 1000).toFixed(1).replace(".", ",")} km`;
}

function resolveBairroFallbackCoords(bairroText, cepDigits = "") {
  const norm = normalizeSearchText(bairroText);
  if (norm) {
    if (GUARUJA_BAIRRO_COORDS[norm]) return GUARUJA_BAIRRO_COORDS[norm];
    for (const [key, coords] of Object.entries(GUARUJA_BAIRRO_COORDS)) {
      if (norm.includes(key) || key.includes(norm)) {
        return coords;
      }
    }
  }
  const cleanCep = String(cepDigits || "").replace(/\D/g, "");
  if (cleanCep.length >= 5) {
    const p5 = cleanCep.slice(0, 5);
    if (GUARUJA_CEP_PREFIX_COORDS[p5]) return GUARUJA_CEP_PREFIX_COORDS[p5];
  }
  return null;
}

function getPharmacyCoords(fp) {
  if (fp && Array.isArray(fp.coords) && fp.coords.length === 2 && Number.isFinite(Number(fp.coords[0])) && Number.isFinite(Number(fp.coords[1]))) {
    return [Number(fp.coords[0]), Number(fp.coords[1])];
  }
  return resolveBairroFallbackCoords(fp?.bairro || "", fp?.cep || "") || [-23.9936, -46.2564];
}

function isSameNeighborhoodOrDistrict(itemBairro, targetBairro) {
  const a = normalizeSearchText(itemBairro);
  const b = normalizeSearchText(targetBairro);
  if (!a || !b) return false;
  if (a === b || a.includes(b) || b.includes(a)) return true;
  const vicenteGroup = ["vicente de carvalho", "paecara", "parque estuario", "vila aurea", "monteiro da cruz", "jardim boa esperanca"];
  if (vicenteGroup.some(v => b.includes(v)) && vicenteGroup.some(v => a.includes(v))) {
    return true;
  }
  return false;
}

function normalizeAddressInputText(rawText) {
  return String(rawText || "")
    .replace(/\s+/g, " ")
    .replace(/\s*,\s*/g, ", ")
    .replace(/(?:,\s*){2,}/g, ", ")
    .replace(/^[\s,]+|[\s,]+$/g, "")
    .trim();
}

function extractHouseNumberFromText(rawText) {
  const text = normalizeAddressInputText(rawText);
  if (!text) return "";
  const prefixMatch = text.match(/\b(?:n\s*[º°o]\.?|n\.|num(?:ero)?\.?|número\.?)\s*(\d{1,5}[a-zA-Z]?)\b/i);
  if (prefixMatch) return prefixMatch[1];
  const parts = text.split(",").map(p => p.trim()).filter(Boolean);
  for (const part of parts) {
    if (/^(?:cep\s*)?\d{5}-?\d{3}$/i.test(part)) continue;
    if (/^\d{1,5}[a-zA-Z]?$/.test(part)) return part;
  }
  const first = parts[0] || "";
  const trailing = first.match(/^(.*\D)\s+(\d{1,5}[a-zA-Z]?)$/);
  if (trailing && trailing[1].trim().split(/\s+/).length >= 2) {
    return trailing[2];
  }
  return "";
}

async function geocodeSuggestViaApi(rawText) {
  const normalized = normalizeAddressInputText(rawText);
  if (normalized.length < 3) return [];
  const url = `${CUIDACAO_API_BASE}/api/v1/geocode/suggest?q=${encodeURIComponent(normalized)}`;
  const data = await fetchJsonWithTimeout(url, 6500);
  if (!data || data.status !== "success" || !Array.isArray(data.suggestions)) {
    return [];
  }
  return data.suggestions;
}

async function geocodeSearchViaApi(rawText, magicKey = "") {
  const normalized = normalizeAddressInputText(rawText);
  if (normalized.length < 3) return null;
  const params = new URLSearchParams({ q: normalized });
  if (magicKey) params.set("magicKey", magicKey);
  const url = `${CUIDACAO_API_BASE}/api/v1/geocode/search?${params.toString()}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7500);
  try {
    const resp = await fetch(url, { signal: controller.signal });
    if (resp.status === 404) {
      return { notFound: true };
    }
    if (!resp.ok) return null;
    const data = await resp.json();
    if (data && data.status === "success" && data.result) {
      const lat = Number(data.result.lat);
      const lng = Number(data.result.lng);
      if (Number.isFinite(lat) && Number.isFinite(lng)) {
        return Object.assign({}, data.result, { lat, lng });
      }
    }
    return null;
  } catch (_) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function geocodeAddressViaNominatim(queryText, bairroHint = "", cepDigits = "") {
  const cleanedQuery = String(queryText || "").trim();
  const candidates = [];
  if (cleanedQuery) {
    candidates.push(cleanedQuery);
    if (!normalizeSearchText(cleanedQuery).includes("guaruja")) {
      candidates.push(`${cleanedQuery}, Guarujá, SP, Brasil`);
    }
  }
  if (bairroHint) {
    candidates.push(`${bairroHint}, Guarujá, SP, Brasil`);
  }

  for (const q of candidates) {
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&accept-language=pt-BR&q=${encodeURIComponent(q)}`;
      const results = await fetchJsonWithTimeout(url, 5500);
      if (Array.isArray(results) && results.length > 0) {
        const lat = Number(results[0].lat);
        const lng = Number(results[0].lon);
        if (Number.isFinite(lat) && Number.isFinite(lng)) {
          return { coords: [lat, lng], source: "nominatim", displayName: results[0].display_name || q };
        }
      }
    } catch (_) {
      // Tenta próximo candidato ou fallback
    }
  }

  const fallbackCoords = resolveBairroFallbackCoords(bairroHint || cleanedQuery, cepDigits);
  if (fallbackCoords) {
    return { coords: fallbackCoords, source: "fallback", displayName: bairroHint || cleanedQuery };
  }
  return null;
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

  let results = [];
  let isProximityMode = false;

  if (activeProximitySearch && Array.isArray(activeProximitySearch.coords)) {
    isProximityMode = true;
    const [refLat, refLng] = activeProximitySearch.coords;
    const targetBairro = activeProximitySearch.bairro || "";

    const withDist = sourceList.map(item => {
      const [lat, lng] = getPharmacyCoords(item);
      const dist = haversineDistanceMeters(refLat, refLng, lat, lng);
      const exactBairro = Boolean(targetBairro) && (
        normalizeSearchText(item.bairro) === normalizeSearchText(targetBairro) ||
        normalizeSearchText(item.bairro).includes(normalizeSearchText(targetBairro)) ||
        normalizeSearchText(targetBairro).includes(normalizeSearchText(item.bairro))
      );
      const sameDistrict = isSameNeighborhoodOrDistrict(item.bairro, targetBairro);
      return { item, dist, exactBairro, sameDistrict };
    });

    withDist.sort((a, b) => {
      // Prioriza farmácias no mesmo bairro dentro do raio próximo, depois menor distância Haversine
      const aCloseBairro = a.exactBairro && a.dist <= 3000 ? 0 : (a.sameDistrict && a.dist <= 3000 ? 1 : 2);
      const bCloseBairro = b.exactBairro && b.dist <= 3000 ? 0 : (b.sameDistrict && b.dist <= 3000 ? 1 : 2);
      if (aCloseBairro !== bCloseBairro) return aCloseBairro - bCloseBairro;
      return a.dist - b.dist;
    });

    const within3Km = withDist.filter(entry => entry.dist <= 3000);
    if (within3Km.length >= 3) {
      results = within3Km.slice(0, 8);
    } else {
      results = withDist.slice(0, 8);
    }
  } else {
    const filtered = sourceList.filter(item => {
      if (dynamicCepUnit && item.id === dynamicCepUnit.id) return true;
      if (!qNorm) return true;

      const itemCepDigits = item.cep.replace(/\D/g, "");
      const haystack = normalizeSearchText(
        `${item.nome} ${item.endereco} ${item.bairro} ${item.cidade} ${item.uf} ${item.cep} ${itemCepDigits}`
      );
      const textMatch = haystack.includes(qNorm);
      const cepPrefixMatch = cleanDigits.length >= 4 && itemCepDigits.startsWith(cleanDigits.slice(0, 5));
      return textMatch || cepPrefixMatch;
    });
    results = filtered.map(item => ({ item, dist: null, exactBairro: false, sameDistrict: false }));
  }

  if (countLabel) {
    countLabel.textContent = isProximityMode
      ? `${results.length} unidade(s) próxima(s)`
      : `${results.length} unidade(s)`;
  }

  if (results.length === 0) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:18px 12px;">
        <p style="font-size:calc(0.8rem * var(--font-scale)); font-weight:600; color:var(--text-secondary);">
          Nenhuma unidade localizada para "${currentFpQuery}".
        </p>
        <span style="font-size:calc(0.72rem * var(--font-scale)); color:var(--text-muted);">
          Clique em "Buscar" para localizar as farmácias mais próximas desse endereço ou informe um CEP de 8 dígitos.
        </span>
      </div>
    `;
    return;
  }

  const adminFpBar = isCurrentUserAdmin() ? `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; padding:10px 12px; border-radius:12px; background:rgba(21,153,71,0.12); border:1px solid var(--brand-primary);">
      <span style="font-size:calc(0.73rem * var(--font-scale)); font-weight:700; color:var(--brand-primary);">Modo Administrador • Farmácias</span>
      <button type="button" class="pill-btn active" onclick="adminAddFarmacia()">+ Nova Farmácia</button>
    </div>
  ` : "";

  const fpCardsHtml = results.map(({ item: fp, dist }) => {
    const distLabel = Number.isFinite(dist) ? formatEstimatedDistance(dist) : "";
    return `
      <div class="app-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px; flex-wrap:wrap;">
          <span class="badge-pill" style="margin:0;">Farmácia Popular Credenciada</span>
          <div style="display:flex; align-items:center; gap:6px;">
            ${distLabel ? `<span class="fp-distance-badge" title="Distância estimada até o endereço pesquisado">${distLabel}</span>` : ""}
            <span style="font-size:calc(0.69rem * var(--font-scale)); font-weight:600; color:var(--text-muted);">CEP ${fp.cep}</span>
          </div>
        </div>
        <h3 style="font-size:calc(0.86rem * var(--font-scale)); font-weight:700; color:var(--text-primary); margin-top:4px;">
          ${fp.nome}
        </h3>
        <div class="ong-meta-list">
          <div class="ong-meta-row">
            ${ICONS.pin}
            <span>${fp.endereco} — ${fp.bairro}, ${fp.cidade}/${fp.uf}</span>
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
        <div style="display:flex; justify-content:flex-end; margin-top:10px; flex-wrap:wrap; gap:6px;">
          <button
            type="button"
            class="pill-btn active"
            onclick="focusFarmaciaPopularOnMap(${fp.id})"
          >
            ${ICONS.pin}
            <span>Visualizar no Mapa</span>
          </button>
          ${isCurrentUserAdmin() ? `
            <button type="button" class="pill-btn" onclick="adminEditFarmacia(${fp.id})">Editar</button>
            <button type="button" class="pill-btn" style="color:#dc2626; border-color:#fca5a5;" onclick="adminDeleteFarmacia(${fp.id})">Excluir</button>
          ` : ""}
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = adminFpBar + `<div class="cards-desktop-grid">${fpCardsHtml}</div>`;
}

async function lookupCepViaApi(cepDigits) {
  const statusBox = document.getElementById("fpCepApiStatus");
  const requestId = ++latestCepRequestId;

  if (statusBox) {
    statusBox.style.display = "block";
    statusBox.textContent = `Consultando CEP ${formatCepDigits(cepDigits)} e calculando farmácias mais próximas...`;
  }

  const resolved = await fetchCepDetails(cepDigits);
  if (requestId !== latestCepRequestId) return;

  if (resolved && resolved.notFound) {
    activeCepResolved = null;
    dynamicCepUnit = null;
    activeProximitySearch = null;
    if (statusBox) {
      statusBox.textContent = `CEP ${formatCepDigits(cepDigits)} não localizado na base nacional. Verifique os 8 números informados.`;
    }
    renderFarmaciaPopularResults();
    return;
  }

  if (resolved) {
    activeCepResolved = resolved;
    const bairro = resolved.bairro || "";
    const cidade = resolved.cidade || "Guarujá";
    const uf = resolved.uf || "SP";
    const logradouro = resolved.logradouro || "CEP geral do município";

    const nominatimQuery = [resolved.logradouro, resolved.bairro, `${cidade}, ${uf}, Brasil`]
      .filter(Boolean)
      .join(", ");

    let geoCoords = resolved.coords || null;
    let geoSource = geoCoords ? "brasilapi" : "";
    if (!geoCoords) {
      const geo = await geocodeAddressViaNominatim(nominatimQuery, bairro, cepDigits);
      if (requestId !== latestCepRequestId) return;
      if (geo && geo.coords) {
        geoCoords = geo.coords;
        geoSource = geo.source;
      }
    }

    if (geoCoords) {
      activeProximitySearch = {
        coords: geoCoords,
        bairro,
        label: `${logradouro}${bairro ? ` — ${bairro}` : ""}, ${cidade}/${uf}`,
        source: geoSource
      };
    } else {
      activeProximitySearch = null;
    }

    if (statusBox) {
      const geoNote = geoSource === "fallback"
        ? " (proximidade estimada pela região/bairro)"
        : " (ordenadas por distância real)";
      statusBox.innerHTML = `
        <strong>Endereço identificado (${resolved.cep}):</strong><br>
        ${logradouro}${bairro ? ` — ${bairro}` : ""}, ${cidade}/${uf}<br>
        <span style="font-size:calc(0.7rem * var(--font-scale)); color:var(--brand-primary);">Exibindo apenas as farmácias mais próximas${geoNote}.</span>
      `;
    }

    const hasCityMatch = farmaciaPopularData.some(
      f => normalizeSearchText(f.cidade) === normalizeSearchText(cidade)
    );

    if (!hasCityMatch) {
      dynamicCepUnit = {
        id: 999,
        nome: `Rede Credenciada Farmácia Popular — ${bairro || cidade}`,
        endereco: `Região de ${logradouro}${bairro ? ` — ${bairro}` : ""}`,
        bairro: bairro || cidade,
        cidade: cidade,
        uf: uf,
        cep: resolved.cep,
        telefone: "136 (Ouvidoria SUS)",
        horario: "Seg a Sáb, 08h às 20h",
        coords: geoCoords || [-23.9750, -46.2550],
        beneficios: "Atendimento pelo Programa Farmácia Popular mediante CPF, documento com foto e receita médica"
      };
    } else {
      dynamicCepUnit = null;
    }

    renderFarmaciaPopularResults();
  } else {
    activeCepResolved = null;
    dynamicCepUnit = null;
    const fallbackCoords = resolveBairroFallbackCoords("", cepDigits);
    if (fallbackCoords) {
      activeProximitySearch = {
        coords: fallbackCoords,
        bairro: "",
        label: `CEP ${formatCepDigits(cepDigits)}`,
        source: "fallback"
      };
      if (statusBox) {
        statusBox.textContent = `Sem resposta do ViaCEP agora — exibindo farmácias mais próximas da faixa de CEP ${formatCepDigits(cepDigits)}.`;
      }
    } else {
      activeProximitySearch = null;
      if (statusBox) {
        statusBox.textContent = "Não foi possível consultar o servidor de CEP agora. Verifique sua conexão e tente novamente.";
      }
    }
    renderFarmaciaPopularResults();
  }
}

async function lookupAddressProximity(addressQuery) {
  const trimmed = String(addressQuery || "").trim();
  const statusBox = document.getElementById("fpCepApiStatus");
  if (!trimmed) {
    activeProximitySearch = null;
    if (statusBox) statusBox.style.display = "none";
    renderFarmaciaPopularResults();
    return;
  }

  const requestId = ++latestCepRequestId;
  if (statusBox) {
    statusBox.style.display = "block";
    statusBox.textContent = `Calculando farmácias mais próximas de "${trimmed}"...`;
  }

  const geo = await geocodeAddressViaNominatim(`${trimmed}, Guarujá, SP`, trimmed, "");
  if (requestId !== latestCepRequestId) return;

  if (geo && geo.coords) {
    activeProximitySearch = {
      coords: geo.coords,
      bairro: trimmed,
      label: trimmed,
      source: geo.source
    };
    if (statusBox) {
      statusBox.innerHTML = `
        <strong>Localização de referência:</strong> ${trimmed} — Guarujá/SP<br>
        <span style="font-size:calc(0.7rem * var(--font-scale)); color:var(--brand-primary);">Exibindo apenas as farmácias mais próximas (ordenadas por distância).</span>
      `;
    }
  } else {
    activeProximitySearch = null;
    if (statusBox) {
      statusBox.textContent = `Buscando correspondências por texto para "${trimmed}".`;
    }
  }
  renderFarmaciaPopularResults();
}

function searchFarmaciaPopularLive(val) {
  currentFpQuery = val;
  const statusBox = document.getElementById("fpCepApiStatus");
  const digits = String(val || "").replace(/\D/g, "");
  clearTimeout(fpAddressDebounceTimer);

  if (!String(val || "").trim()) {
    latestCepRequestId++;
    activeCepResolved = null;
    dynamicCepUnit = null;
    activeProximitySearch = null;
    if (statusBox) statusBox.style.display = "none";
    renderFarmaciaPopularResults();
    return;
  }

  if (digits.length === 8) {
    lookupCepViaApi(digits);
    return;
  }

  latestCepRequestId++;
  activeCepResolved = null;
  dynamicCepUnit = null;

  // Se o texto corresponde a um bairro conhecido, já aplica proximidade imediatamente
  const knownCoords = resolveBairroFallbackCoords(val);
  if (knownCoords) {
    activeProximitySearch = {
      coords: knownCoords,
      bairro: val.trim(),
      label: val.trim(),
      source: "fallback"
    };
    if (statusBox) {
      statusBox.style.display = "block";
      statusBox.innerHTML = `<strong>Proximidade:</strong> ${val.trim()} — Guarujá/SP`;
    }
    renderFarmaciaPopularResults();
    return;
  }

  activeProximitySearch = null;
  if (statusBox) statusBox.style.display = "none";
  renderFarmaciaPopularResults();

  // Para endereços digitados (ex.: "Av. Oswaldo Cruz"), geocodifica após pausa curta
  if (String(val).trim().length >= 5) {
    fpAddressDebounceTimer = setTimeout(() => {
      lookupAddressProximity(val);
    }, 650);
  }
}

function handleFarmaciaPopularSearch(e) {
  e.preventDefault();
  const input = document.getElementById("fpSearchInput");
  if (!input) return;
  const val = input.value.trim();
  const digits = val.replace(/\D/g, "");
  clearTimeout(fpAddressDebounceTimer);
  currentFpQuery = val;

  document.querySelectorAll("[data-fpquick]").forEach(b => b.classList.remove("active"));
  if (!val) {
    const allBtn = document.querySelector('[data-fpquick="todos"]');
    quickFilterFarmaciaPopular("", allBtn);
    return;
  }
  if (digits.length === 8) {
    lookupCepViaApi(digits);
  } else {
    lookupAddressProximity(val);
  }
}

function quickFilterFarmaciaPopular(term, btnEl) {
  latestCepRequestId++;
  clearTimeout(fpAddressDebounceTimer);
  activeCepResolved = null;
  dynamicCepUnit = null;
  const outroWrap = document.getElementById("fpBairroOutroWrap");
  const outroInput = document.getElementById("fpBairroOutroInput");
  const input = document.getElementById("fpSearchInput");
  const statusBox = document.getElementById("fpCepApiStatus");

  document.querySelectorAll("[data-fpquick]").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");

  if (term === "Outros") {
    if (outroWrap) outroWrap.style.display = "block";
    if (outroInput) outroInput.focus();
    return;
  }

  if (outroWrap) outroWrap.style.display = "none";
  if (outroInput) outroInput.value = "";
  currentFpQuery = term;
  if (input) input.value = term;

  if (!term) {
    activeProximitySearch = null;
    if (statusBox) statusBox.style.display = "none";
    renderFarmaciaPopularResults();
    return;
  }

  const coords = resolveBairroFallbackCoords(term);
  if (coords) {
    activeProximitySearch = {
      coords,
      bairro: term,
      label: term,
      source: "fallback"
    };
    if (statusBox) {
      statusBox.style.display = "block";
      statusBox.innerHTML = `<strong>Bairro selecionado:</strong> ${term} — exibindo as farmácias mais próximas.`;
    }
  } else {
    activeProximitySearch = null;
    if (statusBox) statusBox.style.display = "none";
  }
  renderFarmaciaPopularResults();
}

function handleFpBairroOutroInput(val) {
  currentFpQuery = val;
  const input = document.getElementById("fpSearchInput");
  if (input) input.value = val;
  searchFarmaciaPopularLive(val);
}

function searchFpBairroOutroProximity() {
  const outroInput = document.getElementById("fpBairroOutroInput");
  if (!outroInput) return;
  const val = outroInput.value.trim();
  if (!val) {
    showToast("Digite o nome do seu bairro para buscar.");
    outroInput.focus();
    return;
  }
  currentFpQuery = val;
  lookupAddressProximity(val);
}

function focusFarmaciaPopularOnMap(id) {
  const allUnits = dynamicCepUnit ? [dynamicCepUnit, ...farmaciaPopularData] : farmaciaPopularData;
  const unit = allUnits.find(u => u.id === id);
  if (!unit) return;

  openAppScreen("mapa");
  mapShowPharmacies = true;
  const phBtn = document.getElementById("btnMapTogglePharmacies");
  if (phBtn) {
    phBtn.classList.add("active");
    phBtn.setAttribute("aria-pressed", "true");
  }
  const popFilterBtn = document.querySelector('[data-mapfilter="popular"]');
  filterMapPoints("popular", popFilterBtn);

  setTimeout(() => {
    const coords = getPharmacyCoords(unit);
    if (leafletMapInstance && coords) {
      leafletMapInstance.invalidateSize();
      leafletMapInstance.setView(coords, 16, { animate: true });
    }
    showToast(`Localização destacada: ${unit.nome}`);
  }, 260);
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
    autor_id: "sistema:rede-animal",
    autor: "Rede Proteção Animal Litoral",
    autorEmail: "rede@animal.org",
    tema: "Proteção Animal",
    bairro: "Perequê",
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
    autor_id: "sistema:vila-maia",
    autor: "Associação de Moradores Vila Maia",
    autorEmail: "vila@maia.org",
    tema: "Preservação Ambiental",
    bairro: "Vila Maia",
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

let liveNewsSourceLabel = "Metrópoles Saúde";

async function fetchMetropolesSaudeItems(forceRefresh = false) {
  // 1. Proxy oficial em cache no backend (/api/v1/news) — rápido e sem bloqueio CORS
  try {
    const proxyUrl = `${CUIDACAO_API_BASE}/api/v1/news${forceRefresh ? "?refresh=1" : ""}`;
    const data = await fetchJsonWithTimeout(proxyUrl, 9000);
    if (data && Array.isArray(data.items) && data.items.length > 0) {
      liveNewsSourceLabel = data.source || "Metrópoles Saúde";
      return data.items.slice(0, 9).map((it, idx) => ({
        id: it.id || (5000 + idx),
        tag: String(it.tag || liveNewsSourceLabel).toUpperCase().slice(0, 28),
        title: stripHtmlTags(it.title || "Notícia de Saúde"),
        date: formatPtBrNewsDate(it.pubDate || it.date),
        desc: stripHtmlTags(it.desc || it.fullText || "").slice(0, 175),
        img: it.img || "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=640&q=80",
        fullText: stripHtmlTags(it.fullText || it.desc || "Leia a reportagem completa no portal Metrópoles Saúde."),
        link: it.link || "https://www.metropoles.com/saude"
      }));
    }
  } catch (_) {
    // Fallback direto via rss2json caso o proxy não responda
  }

  for (const feed of LIVE_HEALTH_FEEDS) {
    try {
      const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}`;
      const data = await fetchJsonWithTimeout(apiUrl, 8000);
      if (data && data.status === "ok" && Array.isArray(data.items) && data.items.length > 0) {
        liveNewsSourceLabel = feed.source || "Metrópoles Saúde";
        return data.items.slice(0, 9).map((it, idx) => {
          const rawDesc = it.description || it.content || "";
          const cleanDesc = stripHtmlTags(rawDesc);
          const cleanFull = stripHtmlTags(it.content || it.description || "");
          const thumb = it.thumbnail || (it.enclosure && it.enclosure.link) || extractFirstImgFromHtml(it.content || it.description) || "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=640&q=80";
          const cat = Array.isArray(it.categories) && it.categories.length > 0 ? it.categories[0] : feed.source;
          return {
            id: 5000 + idx,
            tag: String(cat).toUpperCase().slice(0, 28),
            title: stripHtmlTags(it.title || "Notícia de Saúde"),
            date: formatPtBrNewsDate(it.pubDate),
            desc: cleanDesc.slice(0, 175),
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
    const fresh = await fetchMetropolesSaudeItems(showFeedback);
    if (Array.isArray(fresh) && fresh.length > 0) {
      newsData = fresh;
      setJsonStorage(NEWS_CACHE_KEY, fresh);
      const badgeEl = document.getElementById("newsSourceBadge");
      if (badgeEl) {
        badgeEl.textContent = `Fonte: ${liveNewsSourceLabel} • Tempo real`;
      }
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
    container.innerHTML = `<div class="app-card grid-span-full" style="text-align:center; color:var(--text-secondary); font-size:calc(0.84rem * var(--font-scale));">Nenhuma notícia correspondente encontrada.</div>`;
    return;
  }

  container.innerHTML = filtered.map(n => {
    const safeTitle = String(n.title || "").replace(/"/g, "&quot;");
    const safeDesc = String(n.desc || n.fullText || "").slice(0, 175);
    const extUrl = n.link && /^https?:\/\//i.test(n.link) ? n.link : "https://www.metropoles.com/saude";
    return `
      <article class="news-card">
        <img
          class="news-card-img"
          src="${n.img}"
          alt="${safeTitle}"
          loading="lazy"
          onclick="openNewsDetail(${n.id})"
          style="cursor:pointer;"
          onerror="this.src='https://placehold.co/640x360/159947/ffffff?text=cuidACAO+Saude'"
        />
        <div class="news-card-body">
          <div class="news-card-top">
            <span class="focus-tag">${n.tag}</span>
            <span class="focus-date">${n.date}</span>
          </div>
          <h3 class="news-card-title" onclick="openNewsDetail(${n.id})">${n.title}</h3>
          <p class="news-card-summary">${safeDesc}</p>
          <div class="news-card-footer">
            <button type="button" class="pill-btn" onclick="openNewsDetail(${n.id})">Ler resumo</button>
            <a class="news-ext-link" href="${extUrl}" target="_blank" rel="noopener noreferrer">Metrópoles ↗</a>
          </div>
        </div>
      </article>
    `;
  }).join("");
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

function handleMuralBairroFilterChange() {
  handleBairroSelectChange("muralBairroFilter", "muralBairroFilterOutroWrap", "muralBairroFilterOutro");
  renderCommunityFeed();
}

function renderCommunityFeed() {
  const homePreview = document.getElementById("homeCommunityPreview");
  const fullList = document.getElementById("communityFeedList");

  // Ordenação automática decrescente por quantidade de apoios
  communityData.sort((a, b) => b.curtidas - a.curtidas);

  const defaultAuthorName = currentUser ? currentUser.nome : "";
  const userEmail = currentUser ? currentUser.email : "";
  const bairroFilterVal = getBairroSelectValue("muralBairroFilter", "muralBairroFilterOutro");
  const bairroFilterNorm = normalizeSearchText(bairroFilterVal);

  const buildPostCard = (post, isPreview = false) => {
    // Garante que apoiadores seja um array
    if (!post.apoiadores) post.apoiadores = [];
    
    const isSupported = post.apoiadores.includes(userEmail);
    const feedbacks = Array.isArray(post.feedbacks) ? post.feedbacks : [];
    const isPanelOpen = !!openFeedbackPanels[post.id];
    const canEditOrDelete = canManageItem(post);

    const avgRating = feedbacks.length > 0
      ? (feedbacks.reduce((acc, f) => acc + (Number(f.nota) || 5), 0) / feedbacks.length).toFixed(1)
      : null;

    return `
      <div class="app-card" id="post-${post.id}">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span class="badge-pill" style="margin:0;">${post.tema}</span>
            ${post.bairro ? `<span style="font-size:calc(0.68rem * var(--font-scale)); font-weight:600; color:var(--text-muted);">• ${post.bairro}</span>` : ""}
          </div>
          <div style="display:flex; gap: 6px; align-items: center;">
              ${avgRating ? `
                <span class="rating-badge">
                  <span style="color:var(--brand-primary); display:inline-flex;">${ICONS.starFilled}</span>
                  <span>${avgRating} (${feedbacks.length})</span>
                </span>
              ` : ""}
              ${canEditOrDelete && !isPreview ? `
                <button type="button" class="card-action-edit-btn" onclick="editPost(${post.id})" title="Editar publicação">
                  Editar
                </button>
                <button type="button" class="btn-outline" style="padding: 2px 6px; width: auto; color: #dc2626; border-color: #fca5a5;" onclick="deletePost(${post.id})" title="Excluir publicação">
                    ${ICONS.trash}
                </button>
              ` : ""}
          </div>
        </div>

        <h3 style="font-size:calc(0.86rem * var(--font-scale)); font-weight:700; margin:6px 0 4px;">${post.autor}</h3>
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
                      ${(fb.autorEmail === userEmail || isCurrentUserAdmin()) ? `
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
    const visiblePosts = bairroFilterNorm
      ? communityData.filter(p => {
          const hay = normalizeSearchText(`${p.bairro || ""} ${p.autor || ""} ${p.texto || ""}`);
          return hay.includes(bairroFilterNorm);
        })
      : communityData;

    if (visiblePosts.length === 0) {
      fullList.innerHTML = `
        <div class="app-card" style="text-align:center; padding:18px 14px;">
          <p style="font-size:calc(0.8rem * var(--font-scale)); color:var(--text-muted);">
            Nenhuma publicação encontrada para o bairro "${bairroFilterVal}".
          </p>
        </div>
      `;
    } else {
      fullList.innerHTML = visiblePosts.map(p => buildPostCard(p, false)).join("");
    }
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

async function deletePost(postId) {
    if (!currentUser) return;
    const postIndex = communityData.findIndex(item => item.id === postId);
    if (postIndex === -1) return;
    const target = communityData[postIndex];

    if (!canManageItem(target)) {
        showToast("Você não tem permissão para excluir esta publicação.");
        return;
    }

    if (confirm("Tem certeza que deseja excluir esta publicação? Essa ação não pode ser desfeita.")) {
        if (target.backendId && currentUser.token) {
          try {
            const { ok, status, data } = await apiRequest(`/api/v1/mural/${target.backendId}`, { method: "DELETE" });
            if (!ok && status === 403) {
              showToast((data && data.message) || "Sem permissão no servidor para excluir esta publicação.");
              return;
            }
          } catch (_) {}
        }
        communityData.splice(postIndex, 1);
        saveCommunityState();
        renderCommunityFeed();
        showToast("Publicação excluída com sucesso.");
    }
}

function editPost(postId) {
  if (!currentUser) return;
  const post = communityData.find(item => item.id === postId);
  if (!post) return;
  if (!canManageItem(post)) {
    showToast("Você não tem permissão para editar esta publicação.");
    return;
  }

  openMuralForm(true);
  const idField = document.getElementById("muralEditingId");
  const titleEl = document.getElementById("muralFormTitle");
  const submitBtn = document.getElementById("muralSubmitBtn");
  const autorEl = document.getElementById("postAutor");
  const temaEl = document.getElementById("postTema");
  const textoEl = document.getElementById("postTexto");
  const imgPreview = document.getElementById("postImgPreview");
  const imgWrap = document.getElementById("postImgPreviewWrap");
  const counterEl = document.getElementById("contadorCaracteresMural");

  if (idField) idField.value = String(post.id);
  if (titleEl) titleEl.textContent = "Editar Publicação";
  if (submitBtn) submitBtn.textContent = "Salvar Alterações";
  if (autorEl) autorEl.value = post.autor || currentUser.nome;
  if (temaEl) temaEl.value = post.tema || "Ação Comunitária";
  setBairroSelectValue("postBairro", "postBairroOutroWrap", "postBairroOutro", post.bairro || currentUser.bairro || "Perequê");
  if (textoEl) {
    textoEl.value = post.texto || "";
    if (counterEl) counterEl.textContent = `${textoEl.value.length} / 400`;
  }
  if (post.imagem && imgPreview && imgWrap) {
    imgPreview.src = post.imagem;
    imgPreview.setAttribute("data-attached", post.imagem);
    imgWrap.style.display = "block";
  } else {
    clearSelectedImage("postImagemInput", "postImgPreviewWrap", "postImgPreview");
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

async function handlePostSubmit(e) {
  e.preventDefault();
  if (!currentUser) return;

  const editingIdRaw = (document.getElementById("muralEditingId")?.value || "").trim();
  const tema = document.getElementById("postTema").value;
  const bairro = getBairroSelectValue("postBairro", "postBairroOutro");
  const texto = document.getElementById("postTexto").value.trim();
  const imgPreview = document.getElementById("postImgPreview");
  const imagem = imgPreview ? (imgPreview.getAttribute("data-attached") || "") : "";

  if (!texto) return;
  if (!bairro) {
    showToast("Informe o bairro da publicação.");
    document.getElementById("postBairroOutro")?.focus();
    return;
  }

  if (contemLinguagemInadequada(texto) || contemLinguagemInadequada(bairro)) {
      showToast("Ops! Linguagem inadequada detectada. Por favor, mantenha o respeito.");
      return;
  }

  if (editingIdRaw) {
    const existing = communityData.find(item => String(item.id) === editingIdRaw);
    if (!existing || !canManageItem(existing)) {
      showToast("Você não tem permissão para editar esta publicação.");
      return;
    }
    if (existing.backendId && currentUser.token) {
      try {
        const { ok, status, data } = await apiRequest(`/api/v1/mural/${existing.backendId}`, {
          method: "PUT",
          body: JSON.stringify({ tema, bairro, texto, imagem })
        });
        if (!ok && status === 403) {
          showToast((data && data.message) || "Sem permissão no servidor para editar esta publicação.");
          return;
        }
      } catch (_) {}
    }
    existing.tema = tema;
    existing.bairro = bairro;
    existing.texto = texto;
    existing.imagem = imagem;
    saveCommunityState();
    renderCommunityFeed();
    e.target.reset();
    clearSelectedImage("postImagemInput", "postImgPreviewWrap", "postImgPreview");
    updateMuralCounter();
    closeMuralForm();
    showToast("Publicação atualizada com sucesso!");
    return;
  }

  let backendId = null;
  if (currentUser.token) {
    try {
      const { ok, data } = await apiRequest("/api/v1/mural", {
        method: "POST",
        body: JSON.stringify({ tema, bairro, texto, imagem })
      });
      if (ok && data && data.data && data.data.id) {
        backendId = data.data.id;
      }
    } catch (_) {}
  }

  const newPostId = backendId || Date.now();
  communityData.unshift({
    id: newPostId,
    backendId,
    autor_id: getCurrentUserId(),
    autor: currentUser.nome,
    autorEmail: currentUser.email,
    tema,
    bairro,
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

function openMuralForm(isEditMode = false) {
  const listView = document.getElementById("comunidadeListView");
  const formView = document.getElementById("muralFormView");
  if (!isEditMode) {
    const idField = document.getElementById("muralEditingId");
    const titleEl = document.getElementById("muralFormTitle");
    const submitBtn = document.getElementById("muralSubmitBtn");
    const formEl = document.getElementById("muralForm");
    if (formEl) formEl.reset();
    if (idField) idField.value = "";
    if (titleEl) titleEl.textContent = "Publicar no Mural";
    if (submitBtn) submitBtn.textContent = "Publicar no Mural";
    clearSelectedImage("postImagemInput", "postImgPreviewWrap", "postImgPreview");
    updateMuralCounter();
    setBairroSelectValue("postBairro", "postBairroOutroWrap", "postBairroOutro", (currentUser && currentUser.bairro) || "Perequê");
  }
  if (listView) listView.style.display = "none";
  if (formView) formView.style.display = "block";
  if (currentUser) {
    const autorEl = document.getElementById("postAutor");
    if (autorEl && !isEditMode) autorEl.value = currentUser.nome;
  }
  const scrollArea = document.getElementById("mainScrollArea") || document.querySelector(".app-main");
  if (scrollArea) scrollArea.scrollTop = 0;
}

function closeMuralForm() {
  const listView = document.getElementById("comunidadeListView");
  const formView = document.getElementById("muralFormView");
  const idField = document.getElementById("muralEditingId");
  if (idField) idField.value = "";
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
    bairro: "Paecara",
    descricao: "Acúmulo de resíduos de construção civil obstruindo a drenagem pluvial e o passeio público.",
    imagem: "",
    coords: [-23.9438, -46.2865],
    status: "Equipe técnica acionada",
    autor_id: "sistema",
    autorEmail: "sistema"
  },
  {
    id: 2,
    protocolo: "DEN-319502",
    categoria: "Proteção Animal",
    tipo: "Abandono de animal em via pública ou imóvel desocupado",
    local: "Praça central — Vila Maia",
    bairro: "Vila Maia",
    descricao: "Animal de porte médio sem tutor identificado necessitando de acolhimento e triagem veterinária.",
    imagem: "",
    coords: [-23.9895, -46.2610],
    status: "Em análise técnica",
    autor_id: "sistema",
    autorEmail: "sistema"
  }
];

let denunciasHistory = (function () {
  const stored = getJsonStorage("cuidacao_denuncias", []);
  return Array.isArray(stored) ? stored.filter(d => d && d.autor_id !== "sistema") : [];
})();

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

let denunciaCepDebounceTimer = null;
let denunciaCepReqSeq = 0;
let currentDenunciaCepSuggestion = null;

function formatGoogleMapsCepAddress(resolved) {
  if (!resolved) return "";
  const cep = resolved.cep || "";
  const rua = (resolved.logradouro || "").trim();
  const bairro = (resolved.bairro || "").trim();
  const cidadeUf = [resolved.cidade, resolved.uf].filter(Boolean).join("/");
  const mainPart = [cep, rua].filter(Boolean).join(" ");
  const regionPart = [bairro, cidadeUf].filter(Boolean).join(", ");
  if (mainPart && regionPart) return `${mainPart} - ${regionPart}`;
  return mainPart || regionPart || cep;
}

function hideDenunciaCepDropdown() {
  const dropdown = document.getElementById("denunciaCepDropdown");
  if (dropdown) {
    dropdown.style.display = "none";
    dropdown.innerHTML = "";
  }
}

let denunciaAddressSuggestions = [];

function handleDenunciaLocalCepInput(rawValue) {
  const value = String(rawValue || "").trim();
  const digitsOnly = value.replace(/\D/g, "");
  clearTimeout(denunciaCepDebounceTimer);
  lastCapturedDenunciaCoords = null;

  // CEP de 8 dígitos: mantém ViaCEP imediato
  const looksLikeCep = /^\d{5}-?\d{3}$/.test(value) || (digitsOnly.length === 8 && value.length <= 10);
  if (looksLikeCep) {
    denunciaAddressSuggestions = [];
    const dropdown = document.getElementById("denunciaCepDropdown");
    if (dropdown) {
      dropdown.style.display = "block";
      dropdown.innerHTML = `
        <div class="cep-suggestion-item" style="cursor:default; opacity:0.85;">
          <span class="cep-suggestion-pin">${ICONS.pin}</span>
          <div>
            <span class="cep-suggestion-title">Consultando CEP ${formatCepDigits(digitsOnly)}...</span>
            <span class="cep-suggestion-sub">Buscando endereço completo no ViaCEP</span>
          </div>
        </div>
      `;
    }

    const seq = ++denunciaCepReqSeq;
    denunciaCepDebounceTimer = setTimeout(async () => {
      const resolved = await fetchCepDetails(digitsOnly);
      if (seq !== denunciaCepReqSeq) return;
      if (!resolved || resolved.notFound) {
        currentDenunciaCepSuggestion = null;
        if (dropdown) {
          dropdown.style.display = "block";
          dropdown.innerHTML = `
            <div class="cep-suggestion-item" style="cursor:default; color:var(--text-muted);">
              <span class="cep-suggestion-pin">${ICONS.pin}</span>
              <div>
                <span class="cep-suggestion-title">CEP ${formatCepDigits(digitsOnly)} não encontrado</span>
                <span class="cep-suggestion-sub">Verifique os 8 dígitos ou digite o endereço completo manualmente</span>
              </div>
            </div>
          `;
        }
        return;
      }

      const formattedAddress = formatGoogleMapsCepAddress(resolved);
      currentDenunciaCepSuggestion = Object.assign({}, resolved, { formattedAddress });
      if (dropdown) {
        dropdown.style.display = "block";
        dropdown.innerHTML = `
          <button type="button" class="cep-suggestion-item" role="option" onclick="selectDenunciaCepSuggestion()">
            <span class="cep-suggestion-pin">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
              </svg>
            </span>
            <div>
              <span class="cep-suggestion-title">${escapeHtmlSafe(formattedAddress)}</span>
              <span class="cep-suggestion-sub">Toque para preencher o endereço e selecionar o bairro automaticamente</span>
            </div>
          </button>
        `;
      }
    }, 350);
    return;
  }

  // Endereço digitado (rua + número): usa /api/v1/geocode/suggest para precisão do pino
  currentDenunciaCepSuggestion = null;
  if (value.length < 4 || /^lat:/i.test(value)) {
    denunciaCepReqSeq++;
    denunciaAddressSuggestions = [];
    hideDenunciaCepDropdown();
    return;
  }

  const seq = ++denunciaCepReqSeq;
  denunciaCepDebounceTimer = setTimeout(async () => {
    try {
      const items = await geocodeSuggestViaApi(value);
      if (seq !== denunciaCepReqSeq) return;
      denunciaAddressSuggestions = items.slice(0, 5);
      const dropdown = document.getElementById("denunciaCepDropdown");
      if (!dropdown || denunciaAddressSuggestions.length === 0) {
        hideDenunciaCepDropdown();
        return;
      }
      dropdown.style.display = "block";
      dropdown.innerHTML = denunciaAddressSuggestions.map((s, idx) => `
        <button type="button" class="cep-suggestion-item" role="option" onclick="selectDenunciaAddressSuggestion(${idx})">
          <span class="cep-suggestion-pin" aria-hidden="true">${ICONS.pin}</span>
          <div>
            <span class="cep-suggestion-title">${escapeHtmlSafe(s.label)}</span>
            <span class="cep-suggestion-sub">${escapeHtmlSafe(s.sub || "Toque para fixar o pino exato no mapa")}</span>
          </div>
        </button>
      `).join("");
    } catch (_) {
      if (seq === denunciaCepReqSeq) hideDenunciaCepDropdown();
    }
  }, 350);
}

async function selectDenunciaAddressSuggestion(idx) {
  const item = denunciaAddressSuggestions[idx];
  if (!item) return;
  const locInput = document.getElementById("denunciaLocalInput");
  if (locInput) locInput.value = item.label;
  hideDenunciaCepDropdown();
  if (item.lat != null && item.lng != null && Number.isFinite(Number(item.lat)) && Number.isFinite(Number(item.lng))) {
    lastCapturedDenunciaCoords = [Number(item.lat), Number(item.lng)];
    showToast(`Endereço selecionado: ${item.label}`);
    return;
  }
  const result = await geocodeSearchViaApi(item.text || item.label, item.magicKey || "");
  if (result && !result.notFound) {
    if (locInput) locInput.value = result.label;
    lastCapturedDenunciaCoords = [result.lat, result.lng];
    if (result.neighborhood) {
      setBairroSelectValue("denunciaBairroSelect", "denunciaBairroOutroWrap", "denunciaBairroOutro", result.neighborhood);
    }
    showToast(`Endereço localizado: ${result.label}`);
  }
}

async function selectDenunciaCepSuggestion() {
  if (!currentDenunciaCepSuggestion) return;
  const suggestion = currentDenunciaCepSuggestion;
  const locInput = document.getElementById("denunciaLocalInput");
  if (locInput) {
    locInput.value = suggestion.formattedAddress;
  }
  if (suggestion.bairro) {
    setBairroSelectValue("denunciaBairroSelect", "denunciaBairroOutroWrap", "denunciaBairroOutro", suggestion.bairro);
  }
  hideDenunciaCepDropdown();
  showToast(`Endereço preenchido: ${suggestion.bairro || suggestion.cidade || "CEP validado"}.`);

  // Geocodifica em segundo plano para plotar a ocorrência no mapa (priorizando API multi-provedor)
  const queryText = [suggestion.logradouro, suggestion.bairro, `${suggestion.cidade || "Guarujá"}, ${suggestion.uf || "SP"}`]
    .filter(Boolean)
    .join(", ");
  if (suggestion.coords) {
    lastCapturedDenunciaCoords = suggestion.coords;
    return;
  }
  const apiGeo = await geocodeSearchViaApi(queryText || suggestion.cep);
  if (apiGeo && !apiGeo.notFound) {
    lastCapturedDenunciaCoords = [apiGeo.lat, apiGeo.lng];
    return;
  }
  const geo = await geocodeAddressViaNominatim(queryText, suggestion.bairro, suggestion.cep);
  if (geo && geo.coords) {
    lastCapturedDenunciaCoords = geo.coords;
  }
}

document.addEventListener("click", (evt) => {
  const wrap = evt.target && evt.target.closest ? evt.target.closest(".cep-autocomplete-wrap") : null;
  if (!wrap) hideDenunciaCepDropdown();
});

function openDenunciaForm(preferredGroup, isEditMode = false) {
  const listView = document.getElementById("denunciasListView");
  const formView = document.getElementById("denunciaFormView");
  populateDenunciaOptions(preferredGroup);
  hideDenunciaCepDropdown();
  if (!isEditMode) {
    const idEl = document.getElementById("denunciaEditingId");
    const titleEl = document.getElementById("denunciaFormTitle");
    const submitBtn = document.getElementById("denunciaSubmitBtn");
    const locEl = document.getElementById("denunciaLocalInput");
    const descEl = document.getElementById("denunciaDescInput");
    const outroEl = document.getElementById("denunciaOutroInput");
    if (idEl) idEl.value = "";
    if (titleEl) titleEl.textContent = "Nova Denúncia";
    if (submitBtn) submitBtn.textContent = "Registrar Ocorrência e Gerar Protocolo";
    if (locEl) locEl.value = "";
    if (descEl) descEl.value = "";
    if (outroEl) outroEl.value = "";
    const anonEl = document.getElementById("denunciaAnonymousCheck");
    if (anonEl) anonEl.checked = false;
    clearSelectedImage("denunciaImagemInput", "denunciaImgPreviewWrap", "denunciaImgPreview");
    updateDenunciaCounter();
    setBairroSelectValue("denunciaBairroSelect", "denunciaBairroOutroWrap", "denunciaBairroOutro", (currentUser && currentUser.bairro) || "Perequê");
  }
  if (listView) listView.style.display = "none";
  if (formView) formView.style.display = "block";
  const scrollArea = document.getElementById("mainScrollArea") || document.querySelector(".app-main");
  if (scrollArea) scrollArea.scrollTop = 0;
}

function closeDenunciaForm() {
  const listView = document.getElementById("denunciasListView");
  const formView = document.getElementById("denunciaFormView");
  const idEl = document.getElementById("denunciaEditingId");
  if (idEl) idEl.value = "";
  hideDenunciaCepDropdown();
  if (formView) formView.style.display = "none";
  if (listView) listView.style.display = "block";
}

function editDenuncia(id) {
  if (!currentUser) return;
  const d = denunciasHistory.find(item => item.id === id);
  if (!d) return;
  if (!canManageItem(d)) {
    showToast("Você não tem permissão para editar esta denúncia.");
    return;
  }

  const groupHint = d.categoria === "Proteção Animal" ? "animal" : "ambiental";
  openDenunciaForm(groupHint, true);

  const idEl = document.getElementById("denunciaEditingId");
  const titleEl = document.getElementById("denunciaFormTitle");
  const submitBtn = document.getElementById("denunciaSubmitBtn");
  const select = document.getElementById("denunciaSelectTipo");
  const outroInput = document.getElementById("denunciaOutroInput");
  const locInput = document.getElementById("denunciaLocalInput");
  const descInput = document.getElementById("denunciaDescInput");
  const counterEl = document.getElementById("contadorCaracteresDenuncia");
  const imgPreview = document.getElementById("denunciaImgPreview");
  const imgWrap = document.getElementById("denunciaImgPreviewWrap");

  if (idEl) idEl.value = String(d.id);
  if (titleEl) titleEl.textContent = `Editar Denúncia #${d.protocolo}`;
  if (submitBtn) submitBtn.textContent = "Salvar Alterações";

  if (select) {
    const hasExactOpt = Array.from(select.options).some(o => o.value === d.tipo);
    if (hasExactOpt) {
      select.value = d.tipo;
      handleDenunciaTipoChange();
    } else {
      select.value = "Outros";
      handleDenunciaTipoChange();
      if (outroInput) outroInput.value = d.tipo || "";
    }
  }
  if (locInput) locInput.value = d.local || "";
  setBairroSelectValue("denunciaBairroSelect", "denunciaBairroOutroWrap", "denunciaBairroOutro", d.bairro || "");
  if (descInput) {
    descInput.value = d.descricao || "";
    if (counterEl) counterEl.textContent = `${descInput.value.length} / 300`;
  }
  const anonEl = document.getElementById("denunciaAnonymousCheck");
  if (anonEl) anonEl.checked = Boolean(d.isAnonymous);
  lastCapturedDenunciaCoords = Array.isArray(d.coords) ? d.coords : null;

  if (d.imagem && imgPreview && imgWrap) {
    imgPreview.src = d.imagem;
    imgPreview.setAttribute("data-attached", d.imagem);
    imgWrap.style.display = "block";
  } else {
    clearSelectedImage("denunciaImagemInput", "denunciaImgPreviewWrap", "denunciaImgPreview");
  }
}

function selectDenunciaType(type) {
  openAppScreen("denuncias");
  populateDenunciaOptions(type);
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

function handleDenunciaBairroFilterChange() {
  handleBairroSelectChange("denunciaBairroFilter", "denunciaBairroFilterOutroWrap", "denunciaBairroFilterOutro");
  renderDenunciasHistory();
}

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

  const bairroFilterVal = getBairroSelectValue("denunciaBairroFilter", "denunciaBairroFilterOutro");
  const bairroFilterNorm = normalizeSearchText(bairroFilterVal);

  const list = denunciasHistory.filter(d => {
    const catOk = currentDenunciaFilter === "todos" || d.categoria === currentDenunciaFilter;
    if (!catOk) return false;
    if (!bairroFilterNorm) return true;
    const hay = normalizeSearchText(`${d.bairro || ""} ${d.local || ""}`);
    return hay.includes(bairroFilterNorm);
  });

  if (list.length === 0) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:18px 14px;">
        <p style="font-size:calc(0.8rem * var(--font-scale)); color:var(--text-muted);">
          Nenhum protocolo encontrado para os filtros selecionados.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(d => {
    const canEditOrDelete = canManageItem(d);
    return `
      <div class="app-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px; flex-wrap:wrap;">
          <span class="badge-pill" style="margin:0;">Protocolo #${d.protocolo}</span>
          <div style="display:flex; gap: 6px; align-items: center; flex-wrap:wrap;">
              <span style="font-size:calc(0.68rem * var(--font-scale)); font-weight:600; color:var(--text-muted);">${d.categoria}</span>
              ${isCurrentUserAdmin() ? `
                <button type="button" class="pill-btn" style="padding: 2px 8px; font-size:0.68rem;" onclick="adminChangeDenunciaStatus(${d.id})" title="Alterar status (Admin)">
                    Status
                </button>
              ` : ""}
              ${canEditOrDelete ? `
                <button type="button" class="card-action-edit-btn" onclick="editDenuncia(${d.id})" title="Editar denúncia">
                  Editar
                </button>
                <button type="button" class="btn-outline" style="padding: 2px 6px; width: auto; color: #dc2626; border-color: #fca5a5;" onclick="deleteDenuncia(${d.id})" title="Excluir denúncia">
                    ${ICONS.trash}
                </button>
              ` : ""}
          </div>
        </div>
        <h3 style="font-size:calc(0.84rem * var(--font-scale)); font-weight:700;">${d.tipo}</h3>
        <div class="ong-meta-row" style="margin-top:4px; font-size:calc(0.75rem * var(--font-scale)); color:var(--text-secondary);">
          ${ICONS.pin}
          <span>${d.local}${d.bairro && !normalizeSearchText(d.local).includes(normalizeSearchText(d.bairro)) ? ` — ${d.bairro}` : ""}</span>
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
    `;
  }).join("");
}

async function deleteDenuncia(id) {
    if (!currentUser) return;
    const index = denunciasHistory.findIndex(d => d.id === id);
    if (index === -1) return;
    const target = denunciasHistory[index];

    if (!canManageItem(target)) {
        showToast("Você não tem permissão para excluir esta denúncia.");
        return;
    }

    if (confirm("Tem certeza que deseja excluir esta denúncia? O protocolo será cancelado.")) {
        if (target.protocolo && currentUser.token) {
          try {
            const { ok, status, data } = await apiRequest(`/api/v1/reports/${encodeURIComponent(target.protocolo)}`, { method: "DELETE" });
            if (!ok && status === 403) {
              showToast((data && data.message) || "Sem permissão no servidor para excluir esta denúncia.");
              return;
            }
          } catch (_) {}
        }
        denunciasHistory.splice(index, 1);
        setJsonStorage("cuidacao_denuncias", denunciasHistory);
        renderDenunciasHistory();
        renderMapPoints(currentMapFilter);
        showToast("Denúncia excluída com sucesso.");
    }
}

async function handleDenunciaSubmit(e) {
  e.preventDefault();
  if (!currentUser) {
      showToast("Faça login para registrar uma ocorrência.");
      return;
  }
  const editingIdRaw = (document.getElementById("denunciaEditingId")?.value || "").trim();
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

  let local = document.getElementById("denunciaLocalInput").value.trim();
  let bairro = getBairroSelectValue("denunciaBairroSelect", "denunciaBairroOutro");
  const descricao = document.getElementById("denunciaDescInput").value.trim();
  const imgPreview = document.getElementById("denunciaImgPreview");
  const imagem = imgPreview ? (imgPreview.getAttribute("data-attached") || "") : "";

  if (!descricao || !local) return;

  // Nunca salvar apenas os 8 dígitos crus do CEP: resolve automaticamente via ViaCEP antes de gravar
  if (/^\d{5}-?\d{3}$/.test(local)) {
    const cepDigits = local.replace(/\D/g, "");
    const resolved = await fetchCepDetails(cepDigits);
    if (resolved && !resolved.notFound) {
      local = formatGoogleMapsCepAddress(resolved);
      if (resolved.bairro) {
        bairro = resolved.bairro;
        setBairroSelectValue("denunciaBairroSelect", "denunciaBairroOutroWrap", "denunciaBairroOutro", resolved.bairro);
      }
    }
  }

  if (!bairro) {
    showToast("Informe o bairro da ocorrência.");
    document.getElementById("denunciaBairroOutro")?.focus();
    return;
  }

  if (contemLinguagemInadequada(local) || contemLinguagemInadequada(descricao) || contemLinguagemInadequada(bairro)) {
      showToast("Ops! Linguagem inadequada detectada. Por favor, seja objetivo e respeitoso no relato.");
      return;
  }

  let parsedCoords = lastCapturedDenunciaCoords;
  if (!parsedCoords) {
    const m = local.match(/Lat:\s*(-?\d+\.\d+),\s*Lng:\s*(-?\d+\.\d+)/i);
    if (m) parsedCoords = [parseFloat(m[1]), parseFloat(m[2])];
  }
  if (!parsedCoords) {
    const geoQuery = bairro && !normalizeSearchText(local).includes(normalizeSearchText(bairro))
      ? `${local}, ${bairro}`
      : local;
    const apiGeo = await geocodeSearchViaApi(geoQuery);
    if (apiGeo && !apiGeo.notFound) {
      parsedCoords = [apiGeo.lat, apiGeo.lng];
    }
  }
  if (!parsedCoords) {
    parsedCoords = resolveBairroFallbackCoords(bairro || local) || null;
  }

  const backendCategory = cat === "Proteção Animal" ? "animal" : (cat === "Ambiental" ? "ambiental" : "outros");

  // Modo edição: atualiza o registro existente sem duplicar protocolo
  if (editingIdRaw) {
    const existing = denunciasHistory.find(item => String(item.id) === editingIdRaw);
    if (!existing || !canManageItem(existing)) {
      showToast("Você não tem permissão para editar esta denúncia.");
      return;
    }
    if (existing.protocolo && currentUser.token) {
      try {
        const { ok, status, data } = await apiRequest(`/api/v1/reports/${encodeURIComponent(existing.protocolo)}`, {
          method: "PUT",
          body: JSON.stringify({
            category: backendCategory,
            incident_type: tipo,
            location: local,
            neighborhood: bairro,
            description: descricao,
            latitude: parsedCoords ? parsedCoords[0] : null,
            longitude: parsedCoords ? parsedCoords[1] : null,
            isAnonymous: Boolean(document.getElementById("denunciaAnonymousCheck")?.checked)
          })
        });
        if (!ok && status === 403) {
          showToast((data && data.message) || "Sem permissão no servidor para editar esta denúncia.");
          return;
        }
      } catch (_) {}
    }
    existing.categoria = cat;
    existing.tipo = tipo;
    existing.local = local;
    existing.bairro = bairro;
    existing.descricao = descricao;
    existing.imagem = imagem;
    existing.isAnonymous = Boolean(document.getElementById("denunciaAnonymousCheck")?.checked);
    if (parsedCoords) existing.coords = parsedCoords;
    lastCapturedDenunciaCoords = null;

    setJsonStorage("cuidacao_denuncias", denunciasHistory);
    renderDenunciasHistory();
    renderMapPoints(currentMapFilter);
    closeDenunciaForm();
    showToast(`Protocolo #${existing.protocolo} atualizado com sucesso!`);
    return;
  }

  let protocolo = `DEN-${Math.floor(100000 + Math.random() * 900000)}`;
  let backendId = null;
  let serverCoords = parsedCoords;

  if (currentUser.token) {
    try {
      const isAnonSubmit = Boolean(document.getElementById("denunciaAnonymousCheck")?.checked);
      const { ok, data } = await apiRequest("/api/v1/reports", {
        method: "POST",
        body: JSON.stringify({
          category: backendCategory,
          incident_type: tipo,
          location: local,
          neighborhood: bairro,
          description: descricao,
          latitude: parsedCoords ? parsedCoords[0] : null,
          longitude: parsedCoords ? parsedCoords[1] : null,
          isAnonymous: isAnonSubmit
        })
      });
      if (ok && data && data.data) {
        if (data.data.protocol) protocolo = data.data.protocol;
        if (data.data.id) backendId = data.data.id;
        if (Number.isFinite(Number(data.data.latitude)) && Number.isFinite(Number(data.data.longitude))) {
          serverCoords = [Number(data.data.latitude), Number(data.data.longitude)];
        }
      }
    } catch (_) {}
  }

  if (!serverCoords) {
    serverCoords = resolveBairroFallbackCoords(bairro || local) || [-23.9932, -46.2564];
  }

  denunciasHistory.unshift({
    id: backendId || Date.now(),
    backendId,
    protocolo,
    categoria: cat,
    tipo,
    local,
    bairro,
    coords: serverCoords,
    descricao,
    imagem,
    isAnonymous: Boolean(document.getElementById("denunciaAnonymousCheck")?.checked),
    status: "Protocolo Registrado",
    autor_id: getCurrentUserId(),
    autorEmail: currentUser.email
  });
  lastCapturedDenunciaCoords = null;

  setJsonStorage("cuidacao_denuncias", denunciasHistory);
  renderDenunciasHistory();
  renderMapPoints(currentMapFilter);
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
9. MAPA INTERATIVO DE ONGs (SAÚDE PÚBLICA, MEIO AMBIENTE E PROTEÇÃO ANIMAL)
   ========================================================================== */
const ongsLocations = [
  {
    id: 1,
    name: "Instituto Vida & Saúde Comunitária do Litoral",
    type: "saude",
    badge: "ONG — Saúde Pública",
    color: "#159947",
    coords: [-23.9918, -46.2575],
    atuacao: "Orientação farmacêutica, prevenção de hipertensão e diabetes, apoio a pacientes acamados e encaminhamento ao SUS.",
    address: "R. Washington, 310 — Centro / Pitangueiras, Guarujá - SP",
    contact: "(13) 3384-6210 • contato@vidasaucelitoral.org.br",
    hours: "Seg a Sex, 08h às 17h"
  },
  {
    id: 2,
    name: "Rede Solidária de Saúde e Acolhimento Vicente de Carvalho",
    type: "saude",
    badge: "ONG — Saúde Pública",
    color: "#159947",
    coords: [-23.9425, -46.2860],
    atuacao: "Apoio nutricional, banco de cadeiras de rodas, aferição de pressão arterial e educação em saúde comunitária.",
    address: "Av. Thiago Ferreira, 412 — Vicente de Carvalho, Guarujá - SP",
    contact: "(13) 3352-1940 • atendimento@redesolidariavc.org.br",
    hours: "Seg a Sáb, 08h30 às 17h30"
  },
  {
    id: 3,
    name: "Associação Guardiões da Restinga e Manguezais (AGRM)",
    type: "ambiental",
    badge: "ONG — Preservação Ambiental",
    color: "#0d9488",
    coords: [-23.9810, -46.2320],
    atuacao: "Recuperação de áreas degradadas de Mata Atlântica, mutirões de limpeza costeira, coleta seletiva e educação ambiental.",
    address: "Av. Dom Pedro I, 1890 — Enseada, Guarujá - SP",
    contact: "(13) 3355-7830 • ambiental@guardioesrestinga.org.br",
    hours: "Ter a Dom, 08h às 16h"
  },
  {
    id: 4,
    name: "Instituto EcoMar de Conservação Costeira",
    type: "ambiental",
    badge: "ONG — Meio Ambiente",
    color: "#0d9488",
    coords: [-24.0012, -46.2695],
    atuacao: "Monitoramento de qualidade das águas, reabilitação de fauna marinha e oficinas de reciclagem comunitária.",
    address: "Av. General Monteiro de Barros, 640 — Astúrias, Guarujá - SP",
    contact: "(13) 3387-3390 • contato@institutoecohar.org.br",
    hours: "Seg a Sex, 09h às 18h"
  },
  {
    id: 5,
    name: "ONG Amparo Animal Guarujá — Resgate e Adoção",
    type: "animal",
    badge: "ONG — Proteção Animal",
    color: "#d97706",
    coords: [-23.9865, -46.2510],
    atuacao: "Resgate de animais vítimas de maus-tratos, mutirões de castração gratuita, atendimento veterinário solidário e adoção responsável.",
    address: "Av. Adhemar de Barros, 890 — Santo Antônio, Guarujá - SP",
    contact: "(13) 99714-8820 • resgate@amparoanimalguaruja.org.br",
    hours: "Seg a Sáb, 09h às 17h"
  },
  {
    id: 6,
    name: "Projeto Patas do Litoral — Bem-Estar e Castração",
    type: "animal",
    badge: "ONG — Proteção Animal",
    color: "#d97706",
    coords: [-23.9388, -46.2815],
    atuacao: "Controle populacional ético de cães e gatos, lar temporário, campanhas de vacinação e orientação contra abandono.",
    address: "R. Brg. Eduardo Gomes, 320 — Paecara, Guarujá - SP",
    contact: "(13) 99608-4510 • contato@patasdolitoral.org.br",
    hours: "Seg a Sex, 08h às 17h"
  },
  {
    id: 7,
    name: "Drogaria São Paulo — Credenciada Farmácia Popular",
    type: "popular",
    badge: "Rede Credenciada — Farmácia Popular",
    color: "#16a34a",
    coords: [-23.9932, -46.2568],
    atuacao: "Dispensação gratuita de medicamentos para hipertensão, diabetes, asma e osteoporose pelo Programa Farmácia Popular.",
    address: "Av. Puglisi, 430 — Pitangueiras, Guarujá - SP",
    contact: "(13) 3386-2100 • Disque Saúde 136",
    hours: "Todos os dias, 07h às 23h"
  },
  {
    id: 8,
    name: "Farma Conde — Credenciada Farmácia Popular",
    type: "popular",
    badge: "Rede Credenciada — Farmácia Popular",
    color: "#16a34a",
    coords: [-23.9401, -46.2882],
    atuacao: "Atendimento credenciado ao Ministério da Saúde para retirada gratuita com CPF e receita médica.",
    address: "Av. Thiago Ferreira, 685 — Vicente de Carvalho, Guarujá - SP",
    contact: "(13) 3342-1980 • Disque Saúde 136",
    hours: "Seg a Sáb, 08h às 21h"
  }
];

let leafletMapInstance = null;
let leafletMarkersGroup = null;
let mapBaseLayers = {};
let mapBaseStyle = "satellite";
let currentMapFilter = "todos";
let mapSearchQuery = "";
let mapOnlyOpenNow = false;
let mapShowPharmacies = true;
let backendMapLocations = [];
let backendMapLocationsLoaded = false;
let mapUserMarker = null;
let mapUserCircle = null;
let mapUserCoords = null;

const MAP_PIN_META = {
  saude: { color: "#159947", symbol: "+", label: "Saúde Pública" },
  popular: { color: "#059669", symbol: "FP", label: "Farmácia Popular" },
  ambiental: { color: "#0d9488", symbol: "A", label: "Meio Ambiente" },
  animal: { color: "#d97706", symbol: "P", label: "Proteção Animal" },
  ocorrencias: { color: "#dc2626", symbol: "!", label: "Ocorrência" }
};

function checkLocationOpenNow(loc) {
  const now = new Date();
  const day = now.getDay(); // 0=Dom, 1=Seg .. 6=Sab
  const curMinutes = now.getHours() * 60 + now.getMinutes();

  // 1) Verifica opening_hours estruturado vindo da API (ex.: { mon: { open: "07:00", close: "17:00" } })
  if (loc.opening_hours && typeof loc.opening_hours === "object" && Object.keys(loc.opening_hours).length > 0) {
    const keys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
    const sched = loc.opening_hours[keys[day]];
    if (!sched || sched.closed) return { open: false, text: "Fechado agora" };
    if (sched.open === "00:00" && (sched.close === "23:59" || sched.close === "24:00")) {
      return { open: true, text: "Aberto 24h" };
    }
    const [oh, om] = String(sched.open || "08:00").split(":").map(Number);
    const [ch, cm] = String(sched.close || "18:00").split(":").map(Number);
    if (Number.isFinite(oh) && Number.isFinite(ch)) {
      const openMin = oh * 60 + (om || 0);
      const closeMin = ch * 60 + (cm || 0);
      const isOpen = curMinutes >= openMin && curMinutes < closeMin;
      return { open: isOpen, text: isOpen ? `Aberto agora • até ${sched.close}` : `Fechado • abre ${sched.open}` };
    }
  }

  // 2) Faz parse da string de horário em português
  const hNorm = normalizeSearchText(loc.hours || loc.horario || "");
  if (!hNorm) return { open: true, text: "Consulte horário" };
  if (hNorm.includes("24h") || hNorm.includes("24 horas")) {
    return { open: true, text: "Aberto 24h" };
  }
  if (hNorm.includes("seg a sex") && (day === 0 || day === 6)) {
    return { open: false, text: "Fechado hoje (Seg a Sex)" };
  }
  if (hNorm.includes("seg a sab") && day === 0) {
    return { open: false, text: "Fechado hoje (Seg a Sáb)" };
  }
  if (hNorm.includes("ter a dom") && day === 1) {
    return { open: false, text: "Fechado hoje (Ter a Dom)" };
  }
  const match = hNorm.match(/(\d{1,2})h(\d{2})?\s*(?:as|a|-)\s*(\d{1,2})h(\d{2})?/);
  if (match) {
    const oh = parseInt(match[1], 10);
    const om = match[2] ? parseInt(match[2], 10) : 0;
    const ch = parseInt(match[3], 10);
    const cm = match[4] ? parseInt(match[4], 10) : 0;
    const openMin = oh * 60 + om;
    const closeMin = ch * 60 + cm;
    const isOpen = curMinutes >= openMin && curMinutes < closeMin;
    return {
      open: isOpen,
      text: isOpen ? `Aberto agora • fecha ${String(ch).padStart(2, "0")}h${cm ? String(cm).padStart(2, "0") : ""}` : "Fechado agora"
    };
  }
  return { open: true, text: "Aberto" };
}

function invalidateMapSizeSafe() {
  if (!leafletMapInstance) return;
  leafletMapInstance.invalidateSize({ animate: false });
  requestAnimationFrame(() => {
    if (leafletMapInstance) leafletMapInstance.invalidateSize({ animate: false });
  });
}

async function loadBackendMapLocations() {
  if (backendMapLocationsLoaded) return;
  backendMapLocationsLoaded = true;
  try {
    const resp = await fetchJsonWithTimeout(`${CUIDACAO_API_BASE}/api/v1/locations`, 6500);
    if (resp && Array.isArray(resp.data)) {
      backendMapLocations = resp.data
        .filter(item => Number.isFinite(Number(item.lat ?? item.latitude)) && Number.isFinite(Number(item.lng ?? item.longitude)))
        .map(item => {
          const type = item.category === "popular" || item.category_id === "cat-3"
            ? "popular"
            : item.category === "ambiental" || item.domain === "environment"
              ? "ambiental"
              : item.category === "animal" || item.domain === "animal"
                ? "animal"
                : "saude";
          return {
            id: `api-${item.id}`,
            name: item.name,
            type,
            badge: item.category_name || item.badge || MAP_PIN_META[type].label,
            color: item.color || MAP_PIN_META[type].color,
            coords: [Number(item.lat ?? item.latitude), Number(item.lng ?? item.longitude)],
            atuacao: Array.isArray(item.services) && item.services.length > 0
              ? item.services.join(" • ")
              : (item.description || "Unidade pública / parceira no Guarujá."),
            address: item.address || "Guarujá - SP",
            contact: item.contact || "Consulte a unidade",
            hours: item.hours || "Consulte o estabelecimento",
            opening_hours: item.opening_hours || null
          };
        });
      if (leafletMapInstance) renderMapPoints(currentMapFilter);
    }
  } catch (_) {
    // Mantém dados locais (52 farmácias + ONGs + denúncias) caso a API esteja acordando
    backendMapLocationsLoaded = false;
  }
}

function applyMapBaseLayer(style, notify = false) {
  mapBaseStyle = style === "streets" ? "streets" : "satellite";
  const mapEl = document.getElementById("mobile-map");
  const btn = document.getElementById("btnMapBaseLayer");
  const lbl = document.getElementById("mapBaseLayerLabel");

  if (leafletMapInstance && mapBaseLayers.satellite && mapBaseLayers.streets) {
    if (mapBaseStyle === "satellite") {
      if (leafletMapInstance.hasLayer(mapBaseLayers.streets)) leafletMapInstance.removeLayer(mapBaseLayers.streets);
      if (!leafletMapInstance.hasLayer(mapBaseLayers.satellite)) mapBaseLayers.satellite.addTo(leafletMapInstance);
      if (mapBaseLayers.hybridRoads && !leafletMapInstance.hasLayer(mapBaseLayers.hybridRoads)) mapBaseLayers.hybridRoads.addTo(leafletMapInstance);
      if (mapBaseLayers.hybridLabels && !leafletMapInstance.hasLayer(mapBaseLayers.hybridLabels)) mapBaseLayers.hybridLabels.addTo(leafletMapInstance);
      if (mapEl) mapEl.classList.add("satellite-mode");
    } else {
      if (leafletMapInstance.hasLayer(mapBaseLayers.satellite)) leafletMapInstance.removeLayer(mapBaseLayers.satellite);
      if (mapBaseLayers.hybridRoads && leafletMapInstance.hasLayer(mapBaseLayers.hybridRoads)) leafletMapInstance.removeLayer(mapBaseLayers.hybridRoads);
      if (mapBaseLayers.hybridLabels && leafletMapInstance.hasLayer(mapBaseLayers.hybridLabels)) leafletMapInstance.removeLayer(mapBaseLayers.hybridLabels);
      if (!leafletMapInstance.hasLayer(mapBaseLayers.streets)) mapBaseLayers.streets.addTo(leafletMapInstance);
      if (mapEl) mapEl.classList.remove("satellite-mode");
    }
  }

  if (btn) btn.classList.toggle("active", mapBaseStyle === "satellite");
  if (lbl) lbl.textContent = mapBaseStyle === "satellite" ? "Satélite HD" : "Mapa Ruas";
  if (notify) {
    showToast(mapBaseStyle === "satellite" ? "Visualização Satélite Esri HD ativada." : "Visualização Mapa de Ruas ativada.");
  }
}

function toggleMapBaseLayer() {
  applyMapBaseLayer(mapBaseStyle === "satellite" ? "streets" : "satellite", true);
}

function initMobileLeaflet() {
  if (leafletMapInstance || typeof L === "undefined") {
    invalidateMapSizeSafe();
    return;
  }
  const mapContainer = document.getElementById("mobile-map");
  if (!mapContainer) return;

  leafletMapInstance = L.map("mobile-map", {
    zoomControl: true,
    scrollWheelZoom: true,
    maxZoom: 19
  }).setView([-23.9680, -46.2400], 12);

  // Camadas Esri Satélite HD + Referências Viárias/Bairros (IGORtss/CuidAcao) + OSM Ruas
  mapBaseLayers.satellite = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Tiles &copy; Esri — World Imagery",
      maxZoom: 19
    }
  );
  mapBaseLayers.hybridRoads = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 19, opacity: 0.8 }
  );
  mapBaseLayers.hybridLabels = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Labels &copy; Esri", maxZoom: 19 }
  );
  mapBaseLayers.streets = L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    { attribution: "&copy; OpenStreetMap", maxZoom: 19 }
  );

  applyMapBaseLayer("satellite", false);

  if (typeof L.markerClusterGroup === "function") {
    leafletMarkersGroup = L.markerClusterGroup({
      maxClusterRadius: 44,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      iconCreateFunction: (cluster) => {
        const count = cluster.getChildCount();
        const sizeClass = count >= 20 ? "large" : (count >= 8 ? "medium" : "");
        return L.divIcon({
          html: `<div class="cuidacao-cluster-circle ${sizeClass}">${count}</div>`,
          className: "cuidacao-cluster-icon",
          iconSize: [40, 40]
        });
      }
    }).addTo(leafletMapInstance);
  } else {
    leafletMarkersGroup = L.layerGroup().addTo(leafletMapInstance);
  }

  window.addEventListener("resize", invalidateMapSizeSafe);
  renderMapPoints(currentMapFilter);
  loadBackendMapLocations();
  invalidateMapSizeSafe();
}

let mapProximityRef = null;
let mapProximityRadius = 2000;
let mapProximityTimer = null;
let mapProximitySuggestions = [];
let mapProximityReqId = 0;

function applyCoordinateMicroJitter(points) {
  const bucketCounts = new Map();
  return points.map(pt => {
    const lat = Number(pt.coords[0]);
    const lng = Number(pt.coords[1]);
    const key = `${lat.toFixed(5)},${lng.toFixed(5)}`;
    const idx = bucketCounts.get(key) || 0;
    bucketCounts.set(key, idx + 1);
    if (idx === 0) return pt;
    const angle = (idx * 2.399963229728653); // golden angle spiral
    const radius = 0.00025 * Math.ceil(idx / 6);
    const jLat = Number((lat + Math.sin(angle) * radius).toFixed(6));
    const jLng = Number((lng + Math.cos(angle) * radius).toFixed(6));
    return Object.assign({}, pt, { coords: [jLat, jLng], _originalCoords: [lat, lng] });
  });
}

function buildAllMapDataset() {
  const seenKeys = new Set();
  const points = [];

  const pushUnique = (pt, customKey) => {
    if (!pt || !Array.isArray(pt.coords) || pt.coords.length !== 2) return;
    const lat = Number(pt.coords[0]);
    const lng = Number(pt.coords[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
    const key = customKey || normalizeSearchText(`${pt.name}|${pt.type}`);
    if (seenKeys.has(key)) return;
    seenKeys.add(key);
    points.push(Object.assign({}, pt, { coords: [lat, lng] }));
  };

  // 1) Pontos verificados do backend (UBS, UPA, Perequê, Ecopontos, etc.)
  backendMapLocations.forEach(loc => {
    pushUnique(Object.assign({}, loc, { neighborhood: loc.neighborhood || loc.address || "" }));
  });

  // 2) ONGs locais (Saúde, Meio Ambiente e Proteção Animal)
  ongsLocations.filter(loc => loc.type !== "popular").forEach(loc => {
    pushUnique(Object.assign({}, loc, { neighborhood: loc.neighborhood || loc.address || "" }));
  });

  // 3) Todas as unidades de Farmácia Popular credenciadas
  farmaciaPopularData.forEach(fp => {
    pushUnique({
      id: `fp-${fp.id}`,
      name: fp.nome,
      type: "popular",
      badge: "Farmácia Popular Credenciada",
      color: "#059669",
      coords: getPharmacyCoords(fp),
      neighborhood: fp.bairro || "",
      atuacao: fp.beneficios || "Programa Farmácia Popular — Guarujá/SP",
      address: `${fp.endereco} — ${fp.bairro}, ${fp.cidade}/${fp.uf}`,
      contact: fp.telefone || "Disque Saúde 136",
      hours: fp.horario || "Consulte o estabelecimento"
    });
  });

  // 4) TODAS as Denúncias ativas (dedup por protocolo/id, NUNCA por tipo, sempre com coords válidas)
  denunciasHistory.forEach(d => {
    const validCoords = (Array.isArray(d.coords) && d.coords.length === 2 && Number.isFinite(Number(d.coords[0])) && Number.isFinite(Number(d.coords[1])))
      ? [Number(d.coords[0]), Number(d.coords[1])]
      : (resolveBairroFallbackCoords(d.bairro || d.local) || [-23.9932, -46.2564]);
    const uniqueKey = `den:${d.protocolo || d.id}`;
    pushUnique({
      id: `den-${d.protocolo || d.id}`,
      protocolo: d.protocolo || "",
      name: d.tipo || "Denúncia registrada",
      type: "ocorrencias",
      badge: `Denúncia • #${d.protocolo} (${d.categoria})`,
      color: "#dc2626",
      coords: validCoords,
      neighborhood: d.bairro || "",
      atuacao: d.descricao || "Ocorrência registrada pela comunidade.",
      address: d.local + (d.bairro && !normalizeSearchText(d.local).includes(normalizeSearchText(d.bairro)) ? ` — ${d.bairro}` : ""),
      contact: `Status: ${d.status}`,
      hours: "Atendimento 24h • Registro comunitário"
    }, uniqueKey);
  });

  return applyCoordinateMicroJitter(points);
}

function fitMapToPoints(points, includeRef = true) {
  if (!leafletMapInstance || typeof L === "undefined") return;
  const latLngs = [];
  const hasRef = includeRef && mapProximityRef && Array.isArray(mapProximityRef.coords);
  if (hasRef) {
    latLngs.push(mapProximityRef.coords);
  }
  // Com ponto de referência (endereço exato/GPS), enquadra a rua + os 3 serviços mais próximos (lista já ordenada por Haversine)
  points.slice(0, hasRef ? 3 : 40).forEach(pt => {
    if (Array.isArray(pt.coords) && pt.coords.length === 2) latLngs.push(pt.coords);
  });
  if (latLngs.length === 1) {
    leafletMapInstance.setView(latLngs[0], hasRef && mapProximityRef.exactAddress ? 17 : 15, { animate: true });
  } else if (latLngs.length > 1) {
    try {
      const bounds = L.latLngBounds(latLngs);
      leafletMapInstance.fitBounds(bounds, { padding: [36, 36], maxZoom: hasRef ? 17 : 16, animate: true });
    } catch (_) {}
  }
}

function handleMapBairroFilterChange() {
  handleBairroSelectChange("mapBairroFilter", "mapBairroFilterOutroWrap", "mapBairroFilterOutro");
  renderMapPoints(currentMapFilter, { fitBounds: true });
}

function handleMapBairroOutroInput() {
  renderMapPoints(currentMapFilter, { fitBounds: true });
}

function renderMapPoints(filterType, options = {}) {
  currentMapFilter = filterType || "todos";
  const container = document.getElementById("mapLocationsContainer");
  const counterEl = document.getElementById("mapVisibleCounter");
  if (!container) return;
  container.innerHTML = "";

  if (leafletMarkersGroup) leafletMarkersGroup.clearLayers();

  const allPoints = buildAllMapDataset();
  const qNorm = normalizeSearchText(mapSearchQuery);
  const bairroFilterVal = getBairroSelectValue("mapBairroFilter", "mapBairroFilterOutro");
  const bairroNorm = normalizeSearchText(bairroFilterVal);

  let filtered = allPoints.filter(loc => {
    if (currentMapFilter !== "todos" && loc.type !== currentMapFilter) return false;
    if (currentMapFilter === "todos" && !mapShowPharmacies && loc.type === "popular") return false;
    if (currentMapFilter === "popular" && !mapShowPharmacies) return false;
    if (bairroNorm) {
      const bHay = normalizeSearchText(`${loc.neighborhood || ""} ${loc.address || ""} ${loc.name || ""}`);
      if (!bHay.includes(bairroNorm)) return false;
    }
    if (qNorm) {
      const hay = normalizeSearchText(`${loc.name} ${loc.badge} ${loc.atuacao} ${loc.address} ${loc.neighborhood || ""}`);
      if (!hay.includes(qNorm)) return false;
    }
    if (mapOnlyOpenNow) {
      const st = checkLocationOpenNow(loc);
      if (!st.open) return false;
    }
    return true;
  });

  // Distância real (Haversine) + filtro de raio quando houver ponto de referência (Barra 2 ou GPS)
  let proximityFallbackUsed = false;
  const activeRefCoords = (mapProximityRef && mapProximityRef.coords) || mapUserCoords;
  if (activeRefCoords) {
    const withDist = filtered.map(loc => {
      const base = loc._originalCoords || loc.coords;
      return Object.assign({}, loc, {
        _dist: haversineDistanceMeters(activeRefCoords[0], activeRefCoords[1], base[0], base[1])
      });
    }).sort((a, b) => a._dist - b._dist);

    if (mapProximityRef && mapProximityRadius > 0) {
      const withinRadius = withDist.filter(loc => loc._dist <= mapProximityRadius);
      if (withinRadius.length > 0) {
        filtered = withinRadius;
      } else {
        filtered = withDist.slice(0, 8);
        proximityFallbackUsed = withDist.length > 0;
      }
    } else {
      filtered = withDist;
    }
  }

  if (counterEl) {
    const labelSuffix = mapProximityRef && mapProximityRadius > 0 && !proximityFallbackUsed
      ? ` até ${(mapProximityRadius / 1000).toFixed(0)} km`
      : "";
    counterEl.textContent = `${filtered.length} ponto(s)${labelSuffix}`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:18px 14px;">
        <p style="font-size:calc(0.82rem * var(--font-scale)); color:var(--text-muted);">
          Nenhum ponto encontrado para os filtros ativos no mapa.
        </p>
      </div>
    `;
    return;
  }

  if (proximityFallbackUsed) {
    const infoCard = document.createElement("div");
    infoCard.className = "app-card subtle-banner";
    infoCard.innerHTML = `<span style="font-size:calc(0.76rem * var(--font-scale)); color:var(--text-secondary);">Nenhum ponto encontrado dentro de ${(mapProximityRadius / 1000).toFixed(0)} km. Exibindo os ${filtered.length} mais próximos por distância.</span>`;
    container.appendChild(infoCard);
  }

  const markerMap = new Map();
  filtered.forEach(loc => {
    const meta = MAP_PIN_META[loc.type] || MAP_PIN_META.saude;
    const status = checkLocationOpenNow(loc);
    const distBadge = Number.isFinite(loc._dist) ? formatEstimatedDistance(loc._dist) : "";

    if (leafletMarkersGroup && typeof L !== "undefined") {
      const pin = L.divIcon({
        className: "cuidacao-map-pin",
        html: `<div class="cuidacao-pin-bubble" style="background:${loc.color || meta.color};"><span>${meta.symbol}</span></div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -28]
      });

      const routeCoords = loc._originalCoords || loc.coords;
      const routeUrl = `https://www.google.com/maps/dir/?api=1&destination=${routeCoords[0]},${routeCoords[1]}`;
      const popupHtml = `
        <div style="min-width:190px; font-family:Inter,sans-serif;">
          <div style="font-size:11px; font-weight:700; color:${loc.color || meta.color}; margin-bottom:2px;">${loc.badge}</div>
          <strong style="font-size:13px; display:block; margin-bottom:4px;">${loc.name}</strong>
          <div style="font-size:11px; color:#475569; margin-bottom:4px;">${loc.address}</div>
          <div style="font-size:11px; font-weight:700; color:${status.open ? "#159947" : "#dc2626"}; margin-bottom:6px;">
            ${status.text}${distBadge ? ` • ${distBadge}` : ""}
          </div>
          <a href="${routeUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block; font-size:11px; font-weight:700; color:#159947; text-decoration:underline;">Traçar rota no Google Maps ↗</a>
        </div>
      `;

      const marker = L.marker(loc.coords, { icon: pin, title: loc.name }).bindPopup(popupHtml);
      leafletMarkersGroup.addLayer(marker);
      markerMap.set(loc.id, marker);
    }
  });

  if (options.fitBounds || bairroNorm) {
    fitMapToPoints(filtered, Boolean(mapProximityRef));
  }

  const cardsToShow = filtered.slice(0, 40);
  cardsToShow.forEach(loc => {
    const status = checkLocationOpenNow(loc);
    const distBadge = Number.isFinite(loc._dist) ? formatEstimatedDistance(loc._dist) : "";
    const routeCoords = loc._originalCoords || loc.coords;
    const routeUrl = `https://www.google.com/maps/dir/?api=1&destination=${routeCoords[0]},${routeCoords[1]}`;
    const card = document.createElement("div");
    card.className = "app-card";
    card.style.cursor = "pointer";
    card.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap; margin-bottom:4px;">
        <span class="badge-pill" style="margin:0;">${loc.badge}</span>
        <div style="display:flex; align-items:center; gap:6px;">
          ${distBadge ? `<span class="fp-distance-badge">${distBadge}</span>` : ""}
          <span style="font-size:calc(0.68rem * var(--font-scale)); font-weight:700; color:${status.open ? "#159947" : "#dc2626"};">${status.open ? "Aberto agora" : "Fechado"}</span>
        </div>
      </div>
      <h3 style="font-size:calc(0.86rem * var(--font-scale)); font-weight:700; margin-bottom:4px;">${loc.name}</h3>
      <p style="font-size:calc(0.75rem * var(--font-scale)); color:var(--text-secondary); line-height:1.4;">
        ${loc.atuacao}
      </p>
      <div class="ong-meta-list">
        <div class="ong-meta-row">
          ${ICONS.pin}
          <span>${loc.address}</span>
        </div>
        <div class="ong-meta-row">
          ${ICONS.phone}
          <span>${loc.contact}</span>
        </div>
        <div class="ong-meta-row">
          ${ICONS.clock}
          <span>${loc.hours}</span>
        </div>
      </div>
      <div style="margin-top:10px; display:flex; gap:8px;">
        <a href="${routeUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="text-align:center; text-decoration:none; display:inline-flex; align-items:center; justify-content:center; gap:6px;" onclick="event.stopPropagation();">
          <span>Traçar rota no Google Maps</span>
        </a>
      </div>
    `;
    card.onclick = () => {
      if (leafletMapInstance) {
        leafletMapInstance.setView(loc.coords, 16, { animate: true });
        const mk = markerMap.get(loc.id);
        if (mk) setTimeout(() => mk.openPopup(), 260);
      }
      showToast(`Mapa centralizado em: ${loc.name}`);
    };
    container.appendChild(card);
  });

  if (filtered.length > 40) {
    const note = document.createElement("div");
    note.className = "app-card";
    note.style.textAlign = "center";
    note.innerHTML = `<span style="font-size:calc(0.73rem * var(--font-scale)); color:var(--text-muted);">Todos os ${filtered.length} pontos estão agrupados no mapa acima. Use as barras de busca ou o filtro de bairro para refinar.</span>`;
    container.appendChild(note);
  }
}

/* ---------- BARRA 2 DO MAPA: BUSCA DE PROXIMIDADE (ENDEREÇO/CEP OU GPS) ---------- */
function closeMapProximityDropdown() {
  const dd = document.getElementById("mapProximityDropdown");
  if (dd) {
    dd.style.display = "none";
    dd.innerHTML = "";
  }
}

function renderMapProximityDropdown(items) {
  const dd = document.getElementById("mapProximityDropdown");
  if (!dd) return;
  mapProximitySuggestions = items || [];
  if (!items || items.length === 0) {
    closeMapProximityDropdown();
    return;
  }
  dd.innerHTML = items.map((s, idx) => `
    <button type="button" class="cep-suggestion-item" role="option" onclick="selectMapProximitySuggestion(${idx})">
      <span class="cep-suggestion-pin" aria-hidden="true">${ICONS.pin}</span>
      <span>
        <span class="cep-suggestion-title">${escapeHtmlSafe(s.label)}</span>
        <span class="cep-suggestion-sub">${escapeHtmlSafe(s.sub || "Guarujá / Baixada Santista, SP")}</span>
      </span>
    </button>
  `).join("");
  dd.style.display = "block";
}

async function fetchMapAddressSuggestions(rawText) {
  const reqId = ++mapProximityReqId;
  const text = normalizeAddressInputText(rawText);
  const digits = text.replace(/\D/g, "");
  const typedNumber = extractHouseNumberFromText(text);
  const suggestions = [];

  // 1) Geocodificador do servidor (ArcGIS -> ViaCEP -> Nominatim) com suporte real a número de porta
  let apiOk = false;
  try {
    const items = await geocodeSuggestViaApi(text);
    apiOk = true;
    if (reqId !== mapProximityReqId) return;
    items.forEach(s => {
      const lat = Number(s.lat);
      const lng = Number(s.lng);
      suggestions.push({
        label: s.label,
        sub: s.sub,
        text: s.text || s.label,
        magicKey: s.magicKey || "",
        approximate: Boolean(s.approximate),
        coords: s.lat != null && Number.isFinite(lat) && Number.isFinite(lng) ? [lat, lng] : null
      });
    });
  } catch (_) {}
  if (reqId !== mapProximityReqId) return;

  if (digits.length === 8 && !apiOk) {
    // Fallback offline do servidor: CEP via ViaCEP/BrasilAPI + Nominatim no navegador
    const cepData = await fetchCepDetails(digits);
    if (reqId !== mapProximityReqId) return;
    if (cepData && !cepData.notFound) {
      const label = formatGoogleMapsCepAddress(cepData);
      const geo = await geocodeAddressViaNominatim(
        `${cepData.logradouro || ""}, ${cepData.bairro || ""}, ${cepData.cidade || "Guarujá"}, SP`,
        cepData.bairro || "",
        digits
      );
      if (reqId !== mapProximityReqId) return;
      if (geo && Array.isArray(geo.coords)) {
        suggestions.push({
          label,
          sub: `CEP ${formatCepDigits(digits)} • Clique para ver locais mais próximos`,
          coords: geo.coords
        });
      }
    }
  } else if (text.length >= 3 && !typedNumber && digits.length !== 8) {
    // 2) Sugestões locais de bairros de Guarujá (apenas quando não há número de casa)
    const qNorm = normalizeSearchText(text);
    const knownBairros = [
      "Perequê", "Parque Estuário", "Vicente de Carvalho", "Paecara", "Pitangueiras",
      "Centro", "Enseada", "Vila Maia", "Astúrias", "Tombo", "Santa Rosa",
      "Santo Antônio", "Morrinhos", "Pernambuco", "Jardim Boa Esperança", "Vila Lígia", "Vila Júlia"
    ];
    knownBairros.forEach(b => {
      if (normalizeSearchText(b).includes(qNorm)) {
        const fb = resolveBairroFallbackCoords(b);
        if (fb) {
          suggestions.push({
            label: `${b}, Guarujá/SP`,
            sub: "Bairro em Guarujá • Ver locais próximos",
            coords: fb
          });
        }
      }
    });

  }

  if (!apiOk && suggestions.length === 0 && text.length >= 3 && digits.length !== 8) {
    // 3) Fallback: Nominatim restrito à Baixada Santista / Guarujá (servidor indisponível)
    try {
      const withCity = /guaruj/i.test(text) ? text : `${text}, Guarujá, SP`;
      const nomUrl = `https://nominatim.openstreetmap.org/search?format=json&limit=4&countrycodes=br&bounded=1&viewbox=-46.36,-23.84,-46.12,-24.06&q=${encodeURIComponent(withCity)}`;
      const resp = await fetchJsonWithTimeout(nomUrl, 6000);
      if (reqId !== mapProximityReqId) return;
      if (Array.isArray(resp)) {
        resp.forEach(it => {
          const lat = parseFloat(it.lat);
          const lng = parseFloat(it.lon);
          if (Number.isFinite(lat) && Number.isFinite(lng)) {
            let cleanName = String(it.display_name || "").split(",").slice(0, 3).join(", ").trim();
            const hasTypedNumber = typedNumber && new RegExp(`\\b${typedNumber}\\b`).test(cleanName);
            if (typedNumber && !hasTypedNumber) {
              const parts = cleanName.split(", ");
              parts.splice(1, 0, typedNumber);
              cleanName = parts.join(", ");
            }
            if (cleanName && !suggestions.some(s => normalizeSearchText(s.label) === normalizeSearchText(cleanName))) {
              suggestions.push({
                label: cleanName,
                sub: typedNumber && !hasTypedNumber ? "Número aproximado na rua" : "Endereço em Guarujá / Baixada Santista",
                approximate: Boolean(typedNumber && !hasTypedNumber),
                coords: [lat, lng]
              });
            }
          }
        });
      }
    } catch (_) {}
  }

  if (reqId !== mapProximityReqId) return;
  renderMapProximityDropdown(suggestions.slice(0, 6));
}

function handleMapProximityInput(val) {
  clearTimeout(mapProximityTimer);
  const text = String(val || "").trim();
  if (text.length < 3) {
    closeMapProximityDropdown();
    return;
  }
  mapProximityTimer = setTimeout(() => {
    fetchMapAddressSuggestions(text);
  }, 300);
}

async function handleMapProximityKeydown(e) {
  if (e.key === "Escape") {
    closeMapProximityDropdown();
    return;
  }
  if (e.key === "Enter") {
    e.preventDefault();
    const val = (document.getElementById("mapProximityInput")?.value || "").trim();
    if (val.length < 3) return;
    // Resolve exatamente o texto digitado (rua + número) antes de recorrer às sugestões
    clearTimeout(mapProximityTimer);
    mapProximityReqId++;
    closeMapProximityDropdown();
    showToast("Localizando endereço...");
    const result = await geocodeSearchViaApi(val);
    if (result && !result.notFound) {
      applyGeocodeResultToMap(result);
      return;
    }
    if (result && result.notFound) {
      // Não sobrescreve o ponto de referência atual com o centro genérico da cidade
      showToast("Endereço não encontrado em Guarujá. Confira o nome da rua ou informe o CEP.");
      return;
    }
    await fetchMapAddressSuggestions(val);
    if (mapProximitySuggestions.length > 0) {
      await selectMapProximitySuggestion(0);
    } else {
      // Não sobrescreve o ponto de referência atual com o centro genérico da cidade
      showToast("Endereço não encontrado em Guarujá. Confira o nome da rua ou informe o CEP.");
    }
  }
}

async function selectMapProximitySuggestion(idx) {
  const item = mapProximitySuggestions[idx];
  if (!item) return;
  closeMapProximityDropdown();
  const input = document.getElementById("mapProximityInput");
  if (input) input.value = item.label;
  if (Array.isArray(item.coords)) {
    selectMapProximityPoint(item.coords[0], item.coords[1], item.label, false, 0, {
      approximate: item.approximate,
      exactAddress: true
    });
    return;
  }
  showToast("Localizando endereço...");
  const result = await geocodeSearchViaApi(item.text || item.label, item.magicKey || "");
  if (!result || result.notFound) {
    showToast("Endereço não encontrado em Guarujá. Confira o nome da rua ou informe o CEP.");
    return;
  }
  applyGeocodeResultToMap(result);
}

function applyGeocodeResultToMap(result) {
  const input = document.getElementById("mapProximityInput");
  if (input) input.value = result.label;
  selectMapProximityPoint(result.lat, result.lng, result.label, false, 0, {
    approximate: result.approximate,
    note: result.note,
    exactAddress: true
  });
  showToast(result.approximate
    ? `Rua localizada — ${result.note || "número aproximado na rua"}.`
    : `Ponto de referência: ${result.label}`);
}

function selectMapProximityPoint(lat, lng, label, isGps = false, accuracy = 80, opts = {}) {
  if (!leafletMapInstance) initMobileLeaflet();
  const shownLabel = opts.approximate
    ? `${label} (${opts.note || "número aproximado na rua"})`
    : label;
  mapProximityRef = { coords: [lat, lng], label: shownLabel, isGps, exactAddress: Boolean(opts.exactAddress) };
  mapUserCoords = [lat, lng];

  const bar = document.getElementById("mapProximityBar");
  const refLbl = document.getElementById("mapProximityRefLabel");
  const clearBtn = document.getElementById("btnMapClearProximity");
  if (bar) bar.style.display = "flex";
  if (refLbl) refLbl.textContent = isGps ? `Sua localização: ${shownLabel}` : `Ponto de referência: ${shownLabel}`;
  if (clearBtn) clearBtn.style.display = "inline-flex";

  showUserMarkerOnMap(lat, lng, accuracy, isGps ? "Sua localização" : `Ponto de referência: ${shownLabel}`, opts.exactAddress ? 17 : 15);
  renderMapPoints(currentMapFilter, { fitBounds: true });
  if (mapUserMarker && !isGps) {
    setTimeout(() => {
      if (mapUserMarker) mapUserMarker.openPopup();
    }, 280);
  }
}

function setMapProximityRadius(meters, btnEl) {
  mapProximityRadius = Number(meters) || 0;
  document.querySelectorAll("[data-mapradius]").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderMapPoints(currentMapFilter, { fitBounds: true });
}

function clearMapProximity() {
  mapProximityRef = null;
  mapUserCoords = null;
  closeMapProximityDropdown();
  const input = document.getElementById("mapProximityInput");
  if (input) input.value = "";
  const bar = document.getElementById("mapProximityBar");
  if (bar) bar.style.display = "none";
  const clearBtn = document.getElementById("btnMapClearProximity");
  if (clearBtn) clearBtn.style.display = "none";
  if (leafletMapInstance) {
    if (mapUserMarker) { leafletMapInstance.removeLayer(mapUserMarker); mapUserMarker = null; }
    if (mapUserCircle) { leafletMapInstance.removeLayer(mapUserCircle); mapUserCircle = null; }
    leafletMapInstance.setView([-23.9680, -46.2400], 12, { animate: true });
  }
  renderMapPoints(currentMapFilter);
  showToast("Ponto de referência removido do mapa.");
}

function filterMapPoints(type, btnEl) {
  document.querySelectorAll("[data-mapfilter]").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  if (type === "popular" && !mapShowPharmacies) {
    mapShowPharmacies = true;
    const phBtn = document.getElementById("btnMapTogglePharmacies");
    if (phBtn) {
      phBtn.classList.add("active");
      phBtn.setAttribute("aria-pressed", "true");
    }
  }
  renderMapPoints(type);
}

function handleMapSearchInput(val) {
  mapSearchQuery = String(val || "").trim();
  const clearBtn = document.getElementById("clearMapSearchBtn");
  if (clearBtn) clearBtn.style.display = mapSearchQuery.length > 0 ? "inline-flex" : "none";
  renderMapPoints(currentMapFilter);
}

function clearMapSearch() {
  const input = document.getElementById("mapSearchInput");
  if (input) input.value = "";
  handleMapSearchInput("");
}

function toggleMapOpenNow() {
  mapOnlyOpenNow = !mapOnlyOpenNow;
  const btn = document.getElementById("btnMapOpenNow");
  if (btn) {
    btn.classList.toggle("active", mapOnlyOpenNow);
    btn.setAttribute("aria-pressed", String(mapOnlyOpenNow));
  }
  renderMapPoints(currentMapFilter);
  showToast(mapOnlyOpenNow ? "Exibindo apenas locais abertos agora." : "Filtro 'Aberto agora' desativado.");
}

function toggleMapPharmaciesVisible() {
  mapShowPharmacies = !mapShowPharmacies;
  const btn = document.getElementById("btnMapTogglePharmacies");
  if (btn) {
    btn.classList.toggle("active", mapShowPharmacies);
    btn.setAttribute("aria-pressed", String(mapShowPharmacies));
  }
  renderMapPoints(currentMapFilter);
  showToast(mapShowPharmacies ? "Farmácias Populares visíveis no mapa." : "Farmácias ocultadas no mapa.");
}

function showUserMarkerOnMap(lat, lng, accuracy = 80, label = "Sua localização", zoom = 15) {
  if (!leafletMapInstance || typeof L === "undefined") return;
  mapUserCoords = [lat, lng];
  if (mapUserMarker) leafletMapInstance.removeLayer(mapUserMarker);
  if (mapUserCircle) leafletMapInstance.removeLayer(mapUserCircle);

  mapUserMarker = L.marker([lat, lng], {
    icon: L.divIcon({
      className: "user-gps-marker",
      html: `<div class="user-gps-pulse"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    }),
    zIndexOffset: 1000
  }).bindPopup(`<strong>${escapeHtmlSafe(label)}</strong>`).addTo(leafletMapInstance);

  if (accuracy > 0) {
    mapUserCircle = L.circle([lat, lng], {
      radius: Math.min(Math.max(accuracy || 60, 30), 600),
      color: "#60a5fa",
      weight: 1.5,
      fillColor: "#3b82f6",
      fillOpacity: 0.16
    }).addTo(leafletMapInstance);
  } else {
    mapUserCircle = null;
  }

  leafletMapInstance.setView([lat, lng], zoom, { animate: true });
}

function locateUserOnMap() {
  if (!leafletMapInstance) initMobileLeaflet();
  const fallbackToNeighborhood = (reason) => {
    const userBairro = (currentUser && currentUser.bairro) || "Perequê";
    const fb = resolveBairroFallbackCoords(userBairro) || [-23.9362, -46.1835];
    selectMapProximityPoint(fb[0], fb[1], `${userBairro}, Guarujá (aproximado)`, true, 250);
    showToast(reason || `GPS indisponível — mapa centralizado em ${userBairro}, Guarujá.`);
  };

  if (!navigator.geolocation) {
    fallbackToNeighborhood("Geolocalização não suportada neste dispositivo. Centralizado em Guarujá.");
    return;
  }

  showToast("Localizando sua posição via GPS...");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      selectMapProximityPoint(pos.coords.latitude, pos.coords.longitude, "Posição atual (GPS)", true, pos.coords.accuracy || 80);
      showToast("Mapa centralizado na sua localização!");
    },
    () => {
      fallbackToNeighborhood("GPS não autorizado — usando localização aproximada do seu bairro em Guarujá.");
    },
    { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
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

  if (screenId === "admin-usuarios" && !isCurrentUserAdmin()) {
    showToast("Acesso restrito a contas administrativas.");
    screenId = "inicio";
  }

  document.querySelectorAll(".app-screen").forEach(s => s.classList.remove("active"));
  const target = document.getElementById("screen-" + screenId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-tab").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-tab") === screenId);
  });

  const scrollBox = document.getElementById("mainScrollArea");
  if (scrollBox && typeof scrollBox.scrollTo === "function") scrollBox.scrollTo({ top: 0, behavior: "smooth" });
  if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (screenId === "saude" && !anvisaCatalogLoaded) {
    loadAnvisaCatalog();
  }

  if (screenId === "denuncias") {
    syncBackendDenuncias();
  }

  if (screenId === "mapa") {
    initMobileLeaflet();
    syncBackendDenuncias();
    invalidateMapSizeSafe();
    setTimeout(invalidateMapSizeSafe, 150);
    setTimeout(invalidateMapSizeSafe, 380);
  }

  if (screenId === "admin-usuarios") {
    loadAdminUsers(false);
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
11. MODO CLARO, MODO ESCURO E ALTO CONTRASTE
   ========================================================================== */
const osDarkModeMatcher = window.matchMedia("(prefers-color-scheme: dark)");

function applyAppTheme(mode) {
  const normalized = ["light", "dark", "high-contrast"].includes(mode)
    ? mode
    : (mode === "auto" ? (osDarkModeMatcher.matches ? "dark" : "light") : "light");
  document.documentElement.setAttribute("data-theme", normalized);

  ["light", "dark", "high-contrast"].forEach(m => {
    const btn = document.getElementById("themeBtn-" + m);
    if (btn) {
      const active = normalized === m;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    }
  });
}

function setAppTheme(mode) {
  const normalized = ["light", "dark", "high-contrast"].includes(mode) ? mode : "light";
  const patch = {
    theme: normalized,
    highContrast: normalized === "high-contrast"
  };
  updateCurrentAccountPrefs(patch);
  const full = currentUser ? getCurrentAccountPrefs() : Object.assign({}, DEFAULT_ACCOUNT_PREFS, patch);
  applyAccountPreferencesToUI(full);
  persistAccessibilityPrefsToServer(full);
  const label = normalized === "light"
    ? "Modo Claro salvo na sua conta."
    : normalized === "dark"
      ? "Modo Escuro salvo na sua conta."
      : "Alto Contraste salvo na sua conta.";
  showToast(label);
}

/* ==========================================================================
12. ACESSIBILIDADE: ESCALA TIPOGRÁFICA
   ========================================================================== */
const fontLevels = ["small", "normal", "large", "xlarge", "xxlarge"];
const fontNames = ["Compacto", "Normal", "Grande", "Muito Grande", "Extra Grande"];

function applyFontScaleByIndex(indexValue, persist = true) {
  const maxIdx = fontLevels.length - 1;
  const parsed = parseInt(indexValue, 10);
  const idx = Math.max(0, Math.min(maxIdx, Number.isNaN(parsed) ? 1 : parsed));
  const sizeKey = normalizeFontSizeValue(fontLevels[idx], idx);
  document.documentElement.setAttribute("data-font", sizeKey);

  if (persist) {
    setA11yOption("fontSize", sizeKey);
  }
}

function stepFontSize(delta) {
  const currentSize = normalizeFontSizeValue(
    document.documentElement.getAttribute("data-font") || getCurrentAccountPrefs().fontSize
  );
  const curIdx = Math.max(0, FONT_SIZE_STEPS.indexOf(currentSize));
  const nextIdx = (curIdx + (delta >= 0 ? 1 : -1) + FONT_SIZE_STEPS.length) % FONT_SIZE_STEPS.length;
  const nextSize = FONT_SIZE_STEPS[nextIdx];
  setA11yOption("fontSize", nextSize);
  showToast("Tamanho da fonte: " + (FONT_SIZE_LABELS[nextSize] || nextSize));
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
  fetch(`${CUIDACAO_API_BASE}/api/health`).catch(() => {});
  updateAppInstallButtonsVisibility();
  setTimeout(updateAppInstallButtonsVisibility, 150);
  applyAdminMedsState();
  loadAdminFarmaciasOverrides();
  // Carrega catálogo completo ANVISA (~8.753 itens) de forma assíncrona sem travar o primeiro render
  setTimeout(() => loadAnvisaCatalog(), 120);
  loadLiveHealthNews(false);
  setInterval(() => loadLiveHealthNews(false), 5 * 60 * 1000);
  if (currentUser) {
    saveAccountProfileRecord(currentUser);
    applyAccountPreferencesToUI(getCurrentAccountPrefs());
    syncProfileFromServer();
    syncBackendDenuncias();
    syncBackendMural();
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
  renderMapPoints("todos");
  setupCharacterCounters();

  if (currentUser) {
    openAppScreen("inicio");
  }
});

document.addEventListener("click", (e) => {
  const proxWrap = document.getElementById("mapProximityInput")?.closest(".cep-autocomplete-wrap");
  if (proxWrap && !proxWrap.contains(e.target)) {
    closeMapProximityDropdown();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const memberSheet = document.getElementById("teamMemberSheet");
    if (memberSheet && memberSheet.classList.contains("open")) {
      closeTeamMemberModal();
      return;
    }
    const lgpdSheet = document.getElementById("lgpdPolicySheet");
    if (lgpdSheet && lgpdSheet.classList.contains("open")) {
      closeLgpdPolicyModal();
      return;
    }
    const regTermsSheet = document.getElementById("registerTermsSheet");
    if (regTermsSheet && regTermsSheet.classList.contains("open")) {
      rejectRegisterTerms();
      return;
    }
    closeMapProximityDropdown();
    closeAboutProjectModal();
    closeIosInstallModal();
    closeLgpdExportFallbackModal();
    closeDeleteAccountModal();
    closeAdminMonitorSheet();
    closeAdminEditUserSheet();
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

/* ==========================================================================
16. PAINEL ADMIN — MONITORAMENTO E GESTÃO DE USUÁRIOS
   ========================================================================== */
let adminUsersCache = [];
let adminUsersRoleFilter = "todos";
let adminMonitoredUserId = null;

function escapeHtmlSafe(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatAdminDatePtBr(isoStr) {
  if (!isoStr) return "—";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return String(isoStr).slice(0, 10);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function summarizeAccessibilityPrefs(prefs) {
  if (!prefs || typeof prefs !== "object") return "Padrão";
  const parts = [];
  const fontMap = { normal: "Normal", large: "Grande", xlarge: "Muito Grande", xxlarge: "Extra Grande" };
  if (prefs.fontSize && prefs.fontSize !== "normal") parts.push(`Fonte ${fontMap[prefs.fontSize] || prefs.fontSize}`);
  if (prefs.theme && prefs.theme !== "light") parts.push(prefs.theme === "dark" ? "Tema Escuro" : "Alto Contraste");
  if (prefs.letterSpacing && prefs.letterSpacing !== "normal") parts.push("Esp. letras");
  if (prefs.wordSpacing && prefs.wordSpacing !== "normal") parts.push("Esp. palavras");
  if (prefs.lineHeight && prefs.lineHeight !== "normal") parts.push("Entrelinha");
  if (prefs.readableFont) parts.push("Fonte legível");
  if (prefs.highlightLinks) parts.push("Destaque links");
  if (prefs.boldText) parts.push("Negrito");
  if (prefs.largeTargets) parts.push("Alvos grandes");
  if (prefs.vlibras) parts.push("VLibras");
  return parts.length > 0 ? parts.join(" • ") : "Padrão";
}

function setAdminUsersRoleFilter(role, btnEl) {
  adminUsersRoleFilter = role || "todos";
  document.querySelectorAll("[data-adminrole]").forEach(b => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderAdminUsersList();
}

async function loadAdminUsers(showFeedback = false) {
  if (!isCurrentUserAdmin()) return;
  const container = document.getElementById("adminUsersListContainer");
  if (container && adminUsersCache.length === 0) {
    container.innerHTML = `<div class="app-card" style="text-align:center; padding:24px;">Carregando usuários cadastrados...</div>`;
  }
  try {
    const res = await apiRequest("/api/v1/admin/users", { method: "GET" });
    if (!res.ok || !res.data) {
      if (container) {
        container.innerHTML = `<div class="app-card" style="text-align:center; color:#dc2626;">${escapeHtmlSafe((res.data && res.data.message) || "Não foi possível carregar os usuários.")}</div>`;
      }
      return;
    }
    adminUsersCache = Array.isArray(res.data.users) ? res.data.users : (Array.isArray(res.data.data) ? res.data.data : []);
    const s = res.data.summary || {};
    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };
    setTxt("adminStatTotalUsers", s.total_users ?? adminUsersCache.length);
    setTxt("adminStatAdmins", s.admins_count ?? adminUsersCache.filter(u => u.role === "admin").length);
    setTxt("adminStatCitizens", s.citizens_count ?? adminUsersCache.filter(u => u.role !== "admin").length);
    setTxt("adminStatReports", s.total_reports ?? denunciasHistory.length);
    setTxt("adminStatMural", s.total_mural_posts ?? communityData.length);

    renderAdminUsersList();
    if (showFeedback) showToast("Lista de usuários atualizada.");
  } catch (_) {
    if (container) {
      container.innerHTML = `<div class="app-card" style="text-align:center; color:#dc2626;">Erro de conexão ao consultar usuários.</div>`;
    }
  }
}

function renderAdminUsersList() {
  const container = document.getElementById("adminUsersListContainer");
  if (!container) return;

  const qRaw = (document.getElementById("adminUsersSearchInput")?.value || "").trim();
  const qNorm = normalizeSearchText(qRaw);
  const myId = getCurrentUserId();

  const filtered = adminUsersCache.filter(u => {
    if (adminUsersRoleFilter !== "todos" && u.role !== adminUsersRoleFilter) return false;
    if (!qNorm) return true;
    const hay = normalizeSearchText(`${u.name} ${u.email} ${u.neighborhood}`);
    return hay.includes(qNorm);
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="app-card" style="text-align:center; padding:22px;">
        <p style="font-size:calc(0.84rem * var(--font-scale)); color:var(--text-muted);">
          Nenhum usuário encontrado para os filtros aplicados.
        </p>
      </div>
    `;
    return;
  }

  const rowsHtml = filtered.map(u => {
    const isSelf = String(u.id) === String(myId);
    const safeId = escapeHtmlSafe(u.id).replace(/'/g, "\\'");
    const roleLabel = u.role === "admin" ? "Admin" : "Morador";
    const roleCls = u.role === "admin" ? "admin" : "citizen";
    return `
      <tr>
        <td>
          <strong>${escapeHtmlSafe(u.name)}</strong>${isSelf ? ' <span class="badge-pill" style="margin:0 0 0 4px;">Você</span>' : ""}
          <div style="font-size:calc(0.71rem * var(--font-scale)); color:var(--text-muted); margin-top:2px;">
            Acessibilidade: ${escapeHtmlSafe(summarizeAccessibilityPrefs(u.accessibility_prefs))}
          </div>
        </td>
        <td>${escapeHtmlSafe(u.email)}</td>
        <td>${escapeHtmlSafe(u.neighborhood || "Não informado")}</td>
        <td><span class="admin-role-badge ${roleCls}">${roleLabel}</span></td>
        <td>${formatAdminDatePtBr(u.created_at)}</td>
        <td>
          <span style="white-space:nowrap;">${Number(u.reports_count || 0)} denúncia(s) • ${Number(u.mural_count || 0)} post(s)</span>
        </td>
        <td>
          <div class="admin-action-group">
            <button type="button" class="pill-btn" onclick="openAdminMonitorUser('${safeId}')">Monitorar</button>
            <button type="button" class="card-action-edit-btn" onclick="openAdminEditUser('${safeId}')">Editar</button>
            <button
              type="button"
              class="pill-btn admin-btn-danger"
              onclick="deleteAdminUser('${safeId}')"
              ${isSelf ? 'disabled title="Você não pode excluir a própria conta logada"' : 'title="Excluir usuário"'}
            >Excluir</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  container.innerHTML = `
    <div class="admin-users-table-wrap">
      <table class="admin-users-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Bairro</th>
            <th>Perfil</th>
            <th>Cadastro</th>
            <th>Atividade</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;
}

async function openAdminMonitorUser(userId) {
  if (!isCurrentUserAdmin()) return;
  adminMonitoredUserId = userId;
  const sheet = document.getElementById("adminUserMonitorSheet");
  const titleEl = document.getElementById("adminMonitorTitle");
  const subEl = document.getElementById("adminMonitorSubtitle");
  const contentEl = document.getElementById("adminMonitorContent");
  if (!sheet || !contentEl) return;

  if (titleEl) titleEl.textContent = "Monitoramento da Conta";
  if (subEl) subEl.textContent = "Carregando histórico de denúncias e mural...";
  contentEl.innerHTML = `<div style="padding:18px; text-align:center; color:var(--text-secondary);">Carregando...</div>`;
  sheet.classList.add("open");

  try {
    const res = await apiRequest(`/api/v1/admin/users/${encodeURIComponent(userId)}`, { method: "GET" });
    if (!res.ok || !res.data || !res.data.user) {
      contentEl.innerHTML = `<div style="padding:16px; color:#dc2626;">${escapeHtmlSafe((res.data && res.data.message) || "Usuário não encontrado.")}</div>`;
      return;
    }
    const u = res.data.user;
    const reports = Array.isArray(res.data.reports) ? res.data.reports : [];
    const posts = Array.isArray(res.data.mural_posts) ? res.data.mural_posts : [];
    if (titleEl) titleEl.textContent = u.name;
    if (subEl) subEl.textContent = `${u.email} • ${u.role === "admin" ? "Administrador" : "Morador"} • Cadastro em ${formatAdminDatePtBr(u.created_at)}`;

    const reportsHtml = reports.length === 0
      ? `<p style="font-size:calc(0.8rem * var(--font-scale)); color:var(--text-muted);">Nenhuma denúncia registrada por este usuário.</p>`
      : reports.map(r => `
          <div class="app-card" style="padding:12px; margin-bottom:8px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
              <span class="badge-pill" style="margin:0;">#${escapeHtmlSafe(r.protocol)} • ${escapeHtmlSafe(r.status_label || r.status)}</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="card-action-edit-btn" onclick="adminJumpEditReport('${escapeHtmlSafe(r.protocol)}')">Editar</button>
                <button type="button" class="pill-btn admin-btn-danger" style="padding:3px 8px;" onclick="adminDeleteReportFromMonitor('${escapeHtmlSafe(r.protocol)}')">Excluir</button>
              </div>
            </div>
            <strong style="font-size:calc(0.84rem * var(--font-scale)); display:block;">${escapeHtmlSafe(r.incident_type)}</strong>
            <span style="font-size:calc(0.76rem * var(--font-scale)); color:var(--text-secondary); display:block;">${escapeHtmlSafe(r.location)}${r.neighborhood ? ` — ${escapeHtmlSafe(r.neighborhood)}` : ""}</span>
            <p style="font-size:calc(0.76rem * var(--font-scale)); color:var(--text-muted); margin-top:4px;">${escapeHtmlSafe(r.description)}</p>
          </div>
        `).join("");

    const postsHtml = posts.length === 0
      ? `<p style="font-size:calc(0.8rem * var(--font-scale)); color:var(--text-muted);">Nenhuma publicação no mural feita por este usuário.</p>`
      : posts.map(p => `
          <div class="app-card" style="padding:12px; margin-bottom:8px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
              <span class="badge-pill" style="margin:0;">${escapeHtmlSafe(p.tema)} • ${escapeHtmlSafe(p.bairro || "Guarujá")}</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="card-action-edit-btn" onclick="adminJumpEditMural(${Number(p.id)})">Editar</button>
                <button type="button" class="pill-btn admin-btn-danger" style="padding:3px 8px;" onclick="adminDeleteMuralFromMonitor(${Number(p.id)})">Excluir</button>
              </div>
            </div>
            <p style="font-size:calc(0.8rem * var(--font-scale)); color:var(--text-secondary);">${escapeHtmlSafe(p.texto)}</p>
          </div>
        `).join("");

    contentEl.innerHTML = `
      <div class="admin-monitor-grid">
        <div class="admin-monitor-stat"><span>Bairro</span><strong>${escapeHtmlSafe(u.neighborhood || "Não informado")}</strong></div>
        <div class="admin-monitor-stat"><span>Perfil</span><strong>${u.role === "admin" ? "Administrador" : "Morador"}</strong></div>
        <div class="admin-monitor-stat"><span>Acessibilidade</span><strong>${escapeHtmlSafe(summarizeAccessibilityPrefs(u.accessibility_prefs))}</strong></div>
        <div class="admin-monitor-stat"><span>Atividade</span><strong>${reports.length} denúncia(s) • ${posts.length} post(s)</strong></div>
      </div>

      <div class="admin-monitor-section">
        <h4>Denúncias registradas (${reports.length})</h4>
        ${reportsHtml}
      </div>

      <div class="admin-monitor-section">
        <h4>Publicações no Mural (${posts.length})</h4>
        ${postsHtml}
      </div>
    `;
  } catch (_) {
    contentEl.innerHTML = `<div style="padding:16px; color:#dc2626;">Erro de rede ao carregar detalhes da conta.</div>`;
  }
}

function closeAdminMonitorSheet() {
  const sheet = document.getElementById("adminUserMonitorSheet");
  if (sheet) sheet.classList.remove("open");
}

async function adminJumpEditReport(protocol) {
  closeAdminMonitorSheet();
  await syncBackendDenuncias();
  const target = denunciasHistory.find(d => d.protocolo === protocol);
  if (target) {
    openAppScreen("denuncias");
    setTimeout(() => editDenuncia(target.id), 120);
  } else {
    showToast("Protocolo não encontrado na listagem atual.");
  }
}

async function adminDeleteReportFromMonitor(protocol) {
  if (!confirm(`Excluir definitivamente a denúncia #${protocol}?`)) return;
  const res = await apiRequest(`/api/v1/reports/${encodeURIComponent(protocol)}`, { method: "DELETE" });
  if (res.ok) {
    showToast(`Denúncia #${protocol} excluída.`);
    await syncBackendDenuncias();
    await loadAdminUsers(false);
    if (adminMonitoredUserId) openAdminMonitorUser(adminMonitoredUserId);
  } else {
    showToast((res.data && res.data.message) || "Não foi possível excluir a denúncia.");
  }
}

async function adminJumpEditMural(postId) {
  closeAdminMonitorSheet();
  await syncBackendMural();
  const target = communityData.find(p => Number(p.id) === Number(postId) || Number(p.backendId) === Number(postId));
  if (target) {
    openAppScreen("comunidade");
    setTimeout(() => editCommunityPost(target.id), 120);
  } else {
    showToast("Publicação não encontrada no mural.");
  }
}

async function adminDeleteMuralFromMonitor(postId) {
  if (!confirm("Excluir definitivamente esta publicação do Mural?")) return;
  const res = await apiRequest(`/api/v1/mural/${encodeURIComponent(postId)}`, { method: "DELETE" });
  if (res.ok) {
    showToast("Publicação removida do mural.");
    await syncBackendMural();
    await loadAdminUsers(false);
    if (adminMonitoredUserId) openAdminMonitorUser(adminMonitoredUserId);
  } else {
    showToast((res.data && res.data.message) || "Não foi possível excluir a publicação.");
  }
}

function openAdminEditUser(userId) {
  if (!isCurrentUserAdmin()) return;
  const u = adminUsersCache.find(item => String(item.id) === String(userId));
  if (!u) return;
  document.getElementById("adminEditUserId").value = u.id;
  document.getElementById("adminEditUserName").value = u.name || "";
  document.getElementById("adminEditUserEmail").value = u.email || "";
  setBairroSelectValue("adminEditUserBairroSelect", "adminEditUserBairroOutroWrap", "adminEditUserBairroOutro", u.neighborhood || "Centro");
  document.getElementById("adminEditUserRole").value = u.role === "admin" ? "admin" : "citizen";
  document.getElementById("adminUserEditSheet").classList.add("open");
}

function closeAdminEditUserSheet() {
  const sheet = document.getElementById("adminUserEditSheet");
  if (sheet) sheet.classList.remove("open");
}

async function handleAdminEditUserSubmit(e) {
  e.preventDefault();
  if (!isCurrentUserAdmin()) return;
  const userId = document.getElementById("adminEditUserId").value;
  const name = (document.getElementById("adminEditUserName").value || "").trim();
  const email = (document.getElementById("adminEditUserEmail").value || "").trim();
  const neighborhood = getBairroSelectValue("adminEditUserBairroSelect", "adminEditUserBairroOutro");
  const role = document.getElementById("adminEditUserRole").value;

  if (!userId || !name || !email || !neighborhood) {
    showToast("Preencha nome, e-mail e bairro.");
    return;
  }

  const res = await apiRequest(`/api/v1/admin/users/${encodeURIComponent(userId)}`, {
    method: "PUT",
    body: JSON.stringify({ name, email, neighborhood, role })
  });
  if (!res.ok) {
    showToast((res.data && res.data.message) || "Não foi possível atualizar o usuário.");
    return;
  }

  if (currentUser && String(currentUser.id) === String(userId) && res.data && res.data.user) {
    currentUser.nome = res.data.user.name;
    currentUser.email = res.data.user.email;
    currentUser.documento = res.data.user.email;
    currentUser.bairro = res.data.user.neighborhood;
    currentUser.role = res.data.user.role;
    setJsonStorage("cuidacao_user_session", currentUser);
    syncUserInterfaceWithSession();
  }

  closeAdminEditUserSheet();
  showToast("Dados do usuário atualizados com sucesso.");
  await loadAdminUsers(false);
}

async function deleteAdminUser(userId) {
  if (!isCurrentUserAdmin()) return;
  const u = adminUsersCache.find(item => String(item.id) === String(userId));
  if (!u) return;
  if (String(u.id) === String(getCurrentUserId())) {
    showToast("Você não pode excluir a própria conta administrativa logada.");
    return;
  }
  const confirmed = confirm(
    `Tem certeza que deseja excluir o usuário "${u.name}" (${u.email})?\n\nTodas as sessões, denúncias e publicações vinculadas a esta conta também serão removidas.`
  );
  if (!confirmed) return;

  const res = await apiRequest(`/api/v1/admin/users/${encodeURIComponent(userId)}`, { method: "DELETE" });
  if (!res.ok) {
    showToast((res.data && res.data.message) || "Não foi possível excluir o usuário.");
    return;
  }
  showToast(`Usuário "${u.name}" excluído com sucesso.`);
  await loadAdminUsers(false);
  await syncBackendDenuncias();
  await syncBackendMural();
}

/* ==========================================================================
17. INSTALAÇÃO iOS (MODAL PWA + SWIFT/XCODE) E DETECÇÃO DE APP INSTALADO
   ========================================================================== */
const IOS_SAFARI_INSTALL_URL = "https://cuidacao.netlify.app/";

function isRunningInsideInstalledApp() {
  try {
    if (window.Capacitor && (
      (typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform()) ||
      window.Capacitor.platform === "android" ||
      window.Capacitor.platform === "ios"
    )) {
      return true;
    }
    if (window.location && (window.location.protocol === "capacitor:" || window.location.protocol === "ionic:")) {
      return true;
    }
    if (window.navigator && window.navigator.standalone === true) {
      return true;
    }
    if (window.matchMedia && (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.matchMedia("(display-mode: fullscreen)").matches
    )) {
      return true;
    }
    const ua = String(navigator.userAgent || "");
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const hasSafariToken = /Safari\//i.test(ua);
    const hasAltIOSBrowser = /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
    if (isIOS && !hasSafariToken && !hasAltIOSBrowser) {
      return true;
    }
    if (document.getElementById("cuidacao-ios-hide-apk")) {
      return true;
    }
  } catch (_) {}
  return false;
}

function updateAppInstallButtonsVisibility() {
  const container = document.getElementById("appInstallButtons");
  if (!container) return;
  if (isRunningInsideInstalledApp()) {
    container.style.display = "none";
  }
}

function openIosInstallModal() {
  const sheet = document.getElementById("iosInstallSheet");
  if (sheet) sheet.classList.add("open");
}

function closeIosInstallModal() {
  const sheet = document.getElementById("iosInstallSheet");
  if (sheet) sheet.classList.remove("open");
}

function copyIosSafariLink(btnEl) {
  const finishFeedback = () => {
    showToast("Link copiado! Abra no Safari do iPhone para instalar.");
    if (btnEl) {
      const span = btnEl.querySelector("span");
      const orig = span ? span.textContent : "";
      if (span) span.textContent = "Link copiado! ✓";
      setTimeout(() => {
        if (span && orig) span.textContent = orig;
      }, 2200);
    }
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(IOS_SAFARI_INSTALL_URL)
      .then(finishFeedback)
      .catch(() => {
        fallbackCopyText(IOS_SAFARI_INSTALL_URL);
        finishFeedback();
      });
  } else {
    fallbackCopyText(IOS_SAFARI_INSTALL_URL);
    finishFeedback();
  }
}

function fallbackCopyText(text) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  } catch (_) {}
}

/* ==========================================================================
18. CONFORMIDADE LGPD (POLÍTICA, EXPORTAÇÃO JSON, AUTOEXCLUSÃO E AUDITORIA)
   ========================================================================== */
function openLgpdPolicyModal() {
  const sheet = document.getElementById("lgpdPolicySheet");
  if (sheet) sheet.classList.add("open");
}

function closeLgpdPolicyModal() {
  const sheet = document.getElementById("lgpdPolicySheet");
  if (sheet) sheet.classList.remove("open");
}

function openLgpdExportFallbackModal(jsonText) {
  const ta = document.getElementById("lgpdExportJsonTextarea");
  const sheet = document.getElementById("lgpdExportFallbackSheet");
  if (ta) ta.value = jsonText;
  if (sheet) sheet.classList.add("open");
}

function closeLgpdExportFallbackModal() {
  const sheet = document.getElementById("lgpdExportFallbackSheet");
  if (sheet) sheet.classList.remove("open");
}

function copyLgpdExportJson() {
  const ta = document.getElementById("lgpdExportJsonTextarea");
  if (!ta || !ta.value) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(ta.value)
      .then(() => showToast("JSON dos seus dados copiado!"))
      .catch(() => {
        fallbackCopyText(ta.value);
        showToast("JSON dos seus dados copiado!");
      });
  } else {
    fallbackCopyText(ta.value);
    showToast("JSON dos seus dados copiado!");
  }
}

async function exportMyLgpdData() {
  if (!currentUser || !currentUser.token) {
    showToast("Faça login conectado ao servidor para exportar seus dados.");
    return;
  }
  const btn = document.getElementById("btnExportLgpdData");
  const origTxt = btn ? btn.textContent : "";
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Gerando JSON...";
  }
  try {
    const res = await apiRequest("/api/v1/auth/export", { method: "GET" });
    if (!res.ok || !res.data) {
      showToast((res.data && res.data.message) || "Não foi possível exportar seus dados agora.");
      return;
    }
    const jsonText = JSON.stringify(res.data, null, 2);
    let downloaded = false;
    if (!isRunningInsideInstalledApp()) {
      try {
        const blob = new Blob([jsonText], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "cuidacao-meus-dados-lgpd.json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        downloaded = true;
      } catch (_) {}
    }
    if (downloaded) {
      showToast("Exportação concluída: arquivo cuidacao-meus-dados-lgpd.json baixado.");
    } else {
      openLgpdExportFallbackModal(jsonText);
      showToast("Seus dados foram carregados para visualização e cópia.");
    }
  } catch (_) {
    showToast("Erro de rede ao exportar seus dados.");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = origTxt || "Exportar meus dados (JSON)";
    }
  }
}

function openDeleteAccountModal() {
  if (!currentUser) return;
  const pwd = document.getElementById("deleteAccountPassword");
  if (pwd) pwd.value = "";
  const sheet = document.getElementById("deleteAccountSheet");
  if (sheet) sheet.classList.add("open");
  setTimeout(() => pwd && pwd.focus(), 120);
}

function closeDeleteAccountModal() {
  const sheet = document.getElementById("deleteAccountSheet");
  if (sheet) sheet.classList.remove("open");
}

async function handleDeleteOwnAccountSubmit(e) {
  e.preventDefault();
  if (!currentUser || !currentUser.token) {
    showToast("É necessário estar conectado ao servidor para excluir a conta.");
    return;
  }
  const pwdInput = document.getElementById("deleteAccountPassword");
  const password = pwdInput ? pwdInput.value : "";
  if (!password) {
    showToast("Informe sua senha atual para confirmar.");
    return;
  }
  const btn = document.getElementById("btnConfirmDeleteAccount");
  const origTxt = btn ? btn.textContent : "";
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Excluindo conta...";
  }
  try {
    const res = await apiRequest("/api/v1/auth/account", {
      method: "DELETE",
      body: JSON.stringify({ password })
    });
    if (!res.ok) {
      showToast((res.data && res.data.message) || "Não foi possível excluir sua conta.");
      return;
    }
    const key = getAccountKey(currentUser);
    const profiles = getAllAccountProfiles();
    if (key && profiles[key]) {
      delete profiles[key];
      setJsonStorage("cuidacao_account_profiles", profiles);
    }
    currentUser = null;
    setStorage("cuidacao_user_session", "");
    setJsonStorage("cuidacao_denuncias", []);
    denunciasHistory = [];
    closeDeleteAccountModal();
    toggleEditProfileForm(false);
    const navAdmin = document.getElementById("navAdminUsers");
    if (navAdmin) navAdmin.style.display = "none";
    const adminCard = document.getElementById("adminUsersEntryCard");
    if (adminCard) adminCard.style.display = "none";
    applyAccountPreferencesToUI(DEFAULT_ACCOUNT_PREFS);
    const overlay = document.getElementById("loginScreenOverlay");
    if (overlay) overlay.classList.remove("hidden");
    switchAuthTab("login");
    showToast("Sua conta e seus dados pessoais foram excluídos conforme a LGPD.");
  } catch (_) {
    showToast("Erro de rede ao excluir a conta. Tente novamente.");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = origTxt || "Excluir definitivamente";
    }
  }
}

function switchAdminSection(section) {
  const usersPanel = document.getElementById("adminUsersSectionPanel");
  const auditPanel = document.getElementById("adminAuditSectionPanel");
  const usersBtn = document.getElementById("adminTabUsersBtn");
  const auditBtn = document.getElementById("adminTabAuditBtn");
  const isAudit = section === "audit";
  if (usersPanel) usersPanel.style.display = isAudit ? "none" : "block";
  if (auditPanel) auditPanel.style.display = isAudit ? "block" : "none";
  if (usersBtn) usersBtn.classList.toggle("active", !isAudit);
  if (auditBtn) auditBtn.classList.toggle("active", isAudit);
  if (isAudit) {
    loadAdminAuditLogs(false);
  }
}

async function loadAdminAuditLogs(showFeedback = false) {
  if (!isCurrentUserAdmin()) return;
  const container = document.getElementById("adminAuditLogsContainer");
  if (!container) return;
  container.innerHTML = `<div class="app-card" style="text-align:center; padding:18px;">Carregando registros de auditoria LGPD...</div>`;
  try {
    const res = await apiRequest("/api/v1/admin/audit-logs", { method: "GET" });
    if (!res.ok || !res.data) {
      container.innerHTML = `<div class="app-card" style="text-align:center; color:#dc2626;">${escapeHtmlSafe((res.data && res.data.message) || "Não foi possível carregar os logs de auditoria.")}</div>`;
      return;
    }
    const logs = Array.isArray(res.data.logs) ? res.data.logs : (Array.isArray(res.data.data) ? res.data.data : []);
    renderAdminAuditLogs(logs);
    if (showFeedback) showToast("Registros de auditoria LGPD atualizados.");
  } catch (_) {
    container.innerHTML = `<div class="app-card" style="text-align:center; color:#dc2626;">Erro de conexão ao consultar auditoria.</div>`;
  }
}

function formatAdminDateTimePtBr(isoStr) {
  if (!isoStr) return "—";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return String(isoStr).replace("T", " ").slice(0, 19);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy} ${hh}:${mi}`;
}

function renderAdminAuditLogs(logs) {
  const container = document.getElementById("adminAuditLogsContainer");
  if (!container) return;
  if (!Array.isArray(logs) || logs.length === 0) {
    container.innerHTML = `<div class="app-card" style="text-align:center; padding:18px; color:var(--text-muted);">Nenhum evento de auditoria registrado ainda.</div>`;
    return;
  }
  const rowsHtml = logs.map(log => `
    <tr>
      <td style="white-space:nowrap;">${escapeHtmlSafe(formatAdminDateTimePtBr(log.created_at))}</td>
      <td><span class="lgpd-audit-badge">${escapeHtmlSafe(log.action)}</span></td>
      <td>${escapeHtmlSafe(log.actor_email || log.actor_user_id || "—")}</td>
      <td>${escapeHtmlSafe([log.target_type, log.target_id].filter(Boolean).join(": ") || "—")}</td>
      <td>${escapeHtmlSafe(log.details || "—")}</td>
    </tr>
  `).join("");
  container.innerHTML = `
    <div class="admin-users-table-wrap">
      <table class="admin-users-table">
        <thead>
          <tr>
            <th>Data / Hora</th>
            <th>Ação</th>
            <th>Ator</th>
            <th>Alvo</th>
            <th>Detalhes</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;
}

/* ==========================================================================
19. MODAL "SOBRE O PROJETO" E EQUIPE INTERATIVA
   ========================================================================== */
const PROJECT_TEAM_MEMBERS = [
  {
    id: "jamily",
    name: "Jamily de Carvalho Campos",
    initials: "JC",
    photo: "assets/equipe/jamily.jpg",
    role: "Organização, Identidade Visual & Web Mobile",
    bio: "Responsável pela organização geral do projeto, direção visual, criação da apresentação e slides oficiais, além do desenvolvimento do site mobile cuidacao.netlify.app em parceria com Yasmin.",
    privacyNote: ""
  },
  {
    id: "yasmin",
    name: "Yasmin Basílio de França",
    initials: "YF",
    photo: "assets/equipe/yasmin.jpg",
    role: "Organização, Visual & Web Mobile",
    bio: "Responsável pela organização do projeto, elaboração da identidade visual, apresentação e slides, além da criação e desenvolvimento do site mobile cuidacao.netlify.app junto com Jamily.",
    privacyNote: ""
  },
  {
    id: "kaue",
    name: "Kauê Silva do Nascimento",
    initials: "KN",
    photo: "assets/equipe/kaue.jpg",
    role: "Desenvolvimento do Portal Web & Aplicativo",
    bio: "Atuou no desenvolvimento técnico do portal web e do aplicativo cuidAÇÃO em conjunto com Igor e Pedro, integrando funcionalidades, estruturação do sistema e evolução da plataforma.",
    privacyNote: ""
  },
  {
    id: "igor",
    name: "Igor Ferreira Guedes",
    initials: "IG",
    photo: "",
    role: "Desenvolvimento do Portal Web & Aplicativo",
    bio: "Atuou no desenvolvimento técnico do portal web e do aplicativo cuidAÇÃO em conjunto com Kauê e Pedro, contribuindo na construção das funcionalidades e testes da plataforma.",
    privacyNote: "Foto não exibida por opção de privacidade do integrante."
  },
  {
    id: "pedro",
    name: "Pedro Lucas Laureano Félix",
    initials: "PF",
    photo: "assets/equipe/pedro.jpg",
    role: "Desenvolvimento do Portal Web & Aplicativo",
    bio: "Atuou no desenvolvimento técnico do portal web e do aplicativo cuidAÇÃO em conjunto com Kauê e Igor, trabalhando na arquitetura full-stack, integração de APIs, versionamento e builds multiplataforma.",
    privacyNote: ""
  }
];

function handleTeamPhotoError(imgEl, initials) {
  if (!imgEl || !imgEl.parentNode) return;
  const fallback = document.createElement("span");
  fallback.className = "team-avatar-initials";
  fallback.setAttribute("aria-hidden", "true");
  fallback.textContent = initials || "CA";
  imgEl.parentNode.replaceChild(fallback, imgEl);
}

function renderAboutTeamGrid() {
  const grid = document.getElementById("aboutTeamGrid");
  if (!grid) return;
  grid.innerHTML = PROJECT_TEAM_MEMBERS.map(member => {
    const avatarHtml = member.photo
      ? `<img src="${escapeHtmlSafe(member.photo)}" alt="Foto de ${escapeHtmlSafe(member.name)}" class="team-avatar-img" loading="lazy" onerror="handleTeamPhotoError(this, '${escapeHtmlSafe(member.initials)}')" />`
      : `<span class="team-avatar-initials" aria-hidden="true">${escapeHtmlSafe(member.initials)}</span>`;
    return `
      <button type="button" class="team-member-card" onclick="openTeamMemberModal('${escapeHtmlSafe(member.id)}')" aria-label="Ver detalhes de ${escapeHtmlSafe(member.name)}">
        <div class="team-avatar-wrap">${avatarHtml}</div>
        <div class="team-card-info">
          <span class="team-card-name">${escapeHtmlSafe(member.name)}</span>
          <span class="team-card-role">${escapeHtmlSafe(member.role)}</span>
          <span class="team-card-cta">Ver detalhes →</span>
        </div>
      </button>
    `;
  }).join("");
}

function openAboutProjectModal() {
  renderAboutTeamGrid();
  const sheet = document.getElementById("aboutProjectSheet");
  if (sheet) sheet.classList.add("open");
}

function closeAboutProjectModal() {
  const sheet = document.getElementById("aboutProjectSheet");
  if (sheet) sheet.classList.remove("open");
}

function openTeamMemberModal(memberId) {
  const member = PROJECT_TEAM_MEMBERS.find(m => m.id === memberId);
  const body = document.getElementById("teamMemberDetailBody");
  const sheet = document.getElementById("teamMemberSheet");
  if (!member || !body || !sheet) return;
  const avatarHtml = member.photo
    ? `<img src="${escapeHtmlSafe(member.photo)}" alt="Foto ampliada de ${escapeHtmlSafe(member.name)}" class="team-avatar-img" onerror="handleTeamPhotoError(this, '${escapeHtmlSafe(member.initials)}')" />`
    : `<span class="team-avatar-initials" aria-hidden="true">${escapeHtmlSafe(member.initials)}</span>`;
  const privacyHtml = member.privacyNote
    ? `<p class="team-detail-privacy-note">${escapeHtmlSafe(member.privacyNote)}</p>`
    : "";
  body.innerHTML = `
    <div class="team-detail-wrap">
      <div class="team-detail-avatar">${avatarHtml}</div>
      <h4 class="team-detail-name">${escapeHtmlSafe(member.name)}</h4>
      <span class="team-detail-role">${escapeHtmlSafe(member.role)}</span>
      <p class="team-detail-bio">${escapeHtmlSafe(member.bio)}</p>
      ${privacyHtml}
    </div>
  `;
  sheet.classList.add("open");
}

function closeTeamMemberModal() {
  const sheet = document.getElementById("teamMemberSheet");
  if (sheet) sheet.classList.remove("open");
}

