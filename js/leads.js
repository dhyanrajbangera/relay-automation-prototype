const STORAGE_KEY = "relay-lead-lab-v1";
const STARTER_LEADS = [
  { id: "sample-1", name: "Avery Chen", email: "avery@example.test", business: "Juniper Studio", need: "Booking follow-up", status: "New" },
  { id: "sample-2", name: "Jordan Lee", email: "jordan@example.test", business: "Northline Dental", need: "Enquiry routing", status: "Qualified" },
  { id: "sample-3", name: "Riley Patel", email: "riley@example.test", business: "Field & Form", need: "Lead capture", status: "In progress" },
  { id: "sample-4", name: "Casey Morgan", email: "casey@example.test", business: "Goodside Repair", need: "Customer support", status: "Contacted" },
];
const LEAD_STATUSES = ["New", "Qualified", "In progress", "Contacted"];

const leadList = document.querySelector("#lead-list");
const leadEmpty = document.querySelector("#lead-empty");
const searchInput = document.querySelector("#lead-search");
const filterSelect = document.querySelector("#lead-filter");
const leadDialog = document.querySelector("#lead-dialog");
const leadEditor = document.querySelector("#lead-editor");
const dialogTitle = document.querySelector("#lead-dialog-title");
const leadForm = {
  id: document.querySelector("#lead-id"),
  name: document.querySelector("#lead-name"),
  email: document.querySelector("#lead-email"),
  business: document.querySelector("#lead-business"),
  need: document.querySelector("#lead-need"),
  status: document.querySelector("#lead-status"),
};

function loadLeads() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(stored) ? stored : STARTER_LEADS.map((lead) => ({ ...lead }));
  } catch {
    return STARTER_LEADS.map((lead) => ({ ...lead }));
  }
}

let leads = loadLeads();

function saveLeads() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch {
    window.alert("This browser could not save the sample data. Your latest changes may be lost when you leave this page.");
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
  })[character]);
}

function renderStats() {
  const values = [
    ["#stat-total", leads.length],
    ["#stat-new", leads.filter((lead) => lead.status === "New").length],
    ["#stat-qualified", leads.filter((lead) => lead.status === "Qualified").length],
    ["#stat-progress", leads.filter((lead) => lead.status === "In progress").length],
  ];
  values.forEach(([selector, target]) => animateStat(document.querySelector(selector), target));
}

function animateStat(element, target) {
  const startValue = Number(element.textContent) || 0;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || startValue === target) {
    element.textContent = target;
    return;
  }
  const startTime = performance.now();
  const duration = 240;
  const update = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    element.textContent = Math.round(startValue + (target - startValue) * eased);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function renderLeads() {
  const query = searchInput.value.trim().toLowerCase();
  const status = filterSelect.value;
  const visibleLeads = leads.filter((lead) => {
    const searchable = [lead.name, lead.email, lead.business, lead.need].join(" ").toLowerCase();
    return searchable.includes(query) && (status === "all" || lead.status === status);
  });

  leadList.innerHTML = visibleLeads.map((lead) => `
    <tr data-lead-id="${escapeHtml(lead.id)}">
      <td><span class="lead-name">${escapeHtml(lead.name)}</span><span class="lead-email">${escapeHtml(lead.email)}</span></td>
      <td><span class="lead-name">${escapeHtml(lead.business || "Independent")}</span><span class="lead-need">${escapeHtml(lead.need || "No need added")}</span></td>
      <td><label class="sr-only" for="status-${escapeHtml(lead.id)}">Status for ${escapeHtml(lead.name)}</label><select class="status-select" id="status-${escapeHtml(lead.id)}" data-action="status" data-id="${escapeHtml(lead.id)}">${LEAD_STATUSES.map((option) => `<option${lead.status === option ? " selected" : ""}>${option}</option>`).join("")}</select></td>
      <td><div class="row-actions"><button class="row-action" type="button" data-action="edit" data-id="${escapeHtml(lead.id)}" aria-label="Edit ${escapeHtml(lead.name)}" title="Edit">✎</button><button class="row-action delete" type="button" data-action="delete" data-id="${escapeHtml(lead.id)}" aria-label="Delete ${escapeHtml(lead.name)}" title="Delete">×</button></div></td>
    </tr>`).join("");

  leadEmpty.hidden = visibleLeads.length > 0;
  renderStats();
}

function openLeadDialog(lead = null) {
  leadEditor.reset();
  leadForm.id.value = lead?.id ?? "";
  leadForm.name.value = lead?.name ?? "";
  leadForm.email.value = lead?.email ?? "";
  leadForm.business.value = lead?.business ?? "";
  leadForm.need.value = lead?.need ?? "";
  leadForm.status.value = lead?.status ?? "New";
  dialogTitle.textContent = lead ? "Edit lead" : "Add a lead";
  leadDialog.showModal();
  leadForm.name.focus();
}

document.querySelector("#add-lead-button").addEventListener("click", () => openLeadDialog());
document.querySelector("#close-lead-dialog").addEventListener("click", () => leadDialog.close());
document.querySelector("#cancel-lead").addEventListener("click", () => leadDialog.close());
searchInput.addEventListener("input", renderLeads);
filterSelect.addEventListener("change", renderLeads);

leadEditor.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!leadEditor.reportValidity()) return;

  const id = leadForm.id.value;
  const lead = {
    id: id || (crypto.randomUUID?.() ?? `lead-${Date.now()}`),
    name: leadForm.name.value.trim(),
    email: leadForm.email.value.trim(),
    business: leadForm.business.value.trim(),
    need: leadForm.need.value.trim(),
    status: leadForm.status.value,
  };
  if (id) leads = leads.map((existing) => existing.id === id ? lead : existing);
  else leads.unshift(lead);

  saveLeads();
  renderLeads();
  leadDialog.close();
});

leadList.addEventListener("change", (event) => {
  const select = event.target.closest('[data-action="status"]');
  if (!select) return;
  leads = leads.map((lead) => lead.id === select.dataset.id ? { ...lead, status: select.value } : lead);
  saveLeads();
  renderLeads();
});

leadList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button || button.dataset.action === "status") return;
  const lead = leads.find((item) => item.id === button.dataset.id);
  if (!lead) return;

  if (button.dataset.action === "edit") openLeadDialog(lead);
  if (button.dataset.action === "delete" && window.confirm(`Remove ${lead.name} from this sample pipeline?`)) {
    leads = leads.filter((item) => item.id !== lead.id);
    saveLeads();
    renderLeads();
  }
});

document.querySelector("#reset-leads").addEventListener("click", () => {
  if (!window.confirm("Reset the pipeline to the original fictional sample leads?")) return;
  leads = STARTER_LEADS.map((lead) => ({ ...lead }));
  saveLeads();
  searchInput.value = "";
  filterSelect.value = "all";
  renderLeads();
});

renderLeads();
