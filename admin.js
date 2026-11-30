"use strict";

const statusLabels = {
  recebida: "Recebida",
  em_analise: "Em análise",
  encaminhada: "Encaminhada",
  em_atendimento: "Em atendimento",
  concluida: "Concluída"
};
const csrfCookie = document.cookie.split("; ").find(item => item.startsWith("cuidacao_csrf="));
let csrfToken = csrfCookie ? decodeURIComponent(csrfCookie.slice("cuidacao_csrf=".length)) : "";
const message = document.getElementById("message");
const adminContent = document.getElementById("adminContent");
const reportsContainer = document.getElementById("reports");

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (options.method && options.method !== "GET") {
    if (!csrfToken) throw new Error("Token de segurança ausente. Atualize a página.");
    headers.set("X-CSRF-Token", csrfToken);
  }
  const response = await fetch(path, {
    ...options,
    headers,
    credentials: "same-origin"
  });
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error("O servidor retornou uma resposta inválida.");
  }
  if (!response.ok) throw new Error(payload.message || `Falha HTTP ${response.status}.`);
  return payload;
}

async function loadReports() {
  const params = new URLSearchParams();
  const search = document.getElementById("search").value.trim();
  const neighborhood = document.getElementById("neighborhood").value.trim();
  const category = document.getElementById("category").value;
  const status = document.getElementById("status").value;
  if (search) params.set("search", search);
  if (neighborhood) params.set("neighborhood", neighborhood);
  if (category) params.set("category", category);
  if (status) params.set("status", status);
  message.textContent = "Carregando denúncias…";
  try {
    const result = await apiRequest(`/api/v1/reports?${params}`);
    reportsContainer.innerHTML = result.data.length
      ? result.data.map(renderReport).join("")
      : "<p>Nenhuma denúncia encontrada.</p>";
    message.textContent = `${result.count} denúncia(s).`;
  } catch (error) {
    message.textContent = error.message;
  }
}

function renderReport(report) {
  return `
    <article class="report">
      <div class="report-head">
        <div>
          <strong>${escapeHtml(report.protocol)}</strong>
          <span> · ${report.category === "animal" ? "Proteção animal" : "Ambiental"}</span>
          <div>${escapeHtml(report.incident_type)}</div>
        </div>
        <label>Status
          <select data-status-for="${escapeHtml(report.protocol)}">
            ${Object.entries(statusLabels).map(([value, label]) => `
              <option value="${value}" ${report.status === value ? "selected" : ""}>${label}</option>
            `).join("")}
          </select>
        </label>
      </div>
      <p><strong>Local:</strong> ${escapeHtml(report.location)}</p>
      <p>${escapeHtml(report.description)}</p>
      <p><small>Registrada em ${escapeHtml(new Date(report.created_at).toLocaleString("pt-BR"))}</small></p>
      <section class="report-photos" aria-label="Fotografias anexadas">
        <strong>Fotografias</strong>
        ${report.photos.length
          ? report.photos.map(photo => `
            <a href="${escapeHtml(photo.url)}" target="_blank" rel="noopener noreferrer">
              <img src="${escapeHtml(photo.url)}" alt="Fotografia anexada ao protocolo ${escapeHtml(report.protocol)}" loading="lazy" />
            </a>
          `).join("")
          : "<p>Esta denúncia não possui fotografias anexadas.</p>"}
      </section>
      <button type="button" data-save-status="${escapeHtml(report.protocol)}">Salvar status</button>
      <ol>${report.history.map(item => `<li>${escapeHtml(item.new_status_label)} — ${escapeHtml(new Date(item.changed_at).toLocaleString("pt-BR"))}</li>`).join("")}</ol>
    </article>
  `;
}

reportsContainer.addEventListener("click", async event => {
  const button = event.target.closest("[data-save-status]");
  if (!button) return;
  const protocol = button.dataset.saveStatus;
  const select = reportsContainer.querySelector(`[data-status-for="${CSS.escape(protocol)}"]`);
  if (!select) return;
  button.disabled = true;
  try {
    await apiRequest(`/api/v1/admin/reports/${encodeURIComponent(protocol)}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: select.value })
    });
    await loadReports();
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

reportsContainer.addEventListener("error", event => {
  if (event.target instanceof HTMLImageElement && event.target.closest(".report-photos")) {
    const warning = document.createElement("p");
    warning.textContent = "Não foi possível carregar esta fotografia.";
    event.target.replaceWith(warning);
  }
}, true);

document.getElementById("filters").addEventListener("submit", event => {
  event.preventDefault();
  loadReports();
});

async function initializeAdminPanel() {
  try {
    const result = await apiRequest("/api/v1/auth/me");
    if (result.user.role !== "admin") {
      message.textContent = "Acesso restrito à equipe administrativa.";
      return;
    }
    adminContent.hidden = false;
    await loadReports();
  } catch (error) {
    message.textContent = `${error.message} Entre com uma conta autorizada pelo site e tente novamente.`;
  }
}

initializeAdminPanel();
