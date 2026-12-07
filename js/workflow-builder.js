const stageDefinitions = {
  trigger: { label: "Trigger", name: "New website enquiry", icon: "↘" },
  condition: { label: "Condition", name: "Check enquiry details", icon: "◇" },
  action: { label: "Action", name: "Prepare a team follow-up", icon: "↗" },
};

let stageSequence = 4;
let stages = [
  { id: 1, type: "trigger", name: stageDefinitions.trigger.name },
  { id: 2, type: "condition", name: stageDefinitions.condition.name },
  { id: 3, type: "action", name: stageDefinitions.action.name },
];
let simulationRunning = false;

const stageList = document.querySelector("#stage-list");
const stageType = document.querySelector("#stage-type");
const executionLog = document.querySelector("#execution-log");
const builderStatus = document.querySelector("#builder-status");
const runWorkflowButton = document.querySelector("#run-workflow");
const addStageButton = document.querySelector("#add-stage");

function renderStages() {
  stageList.replaceChildren();
  stages.forEach((stage, index) => {
    if (index > 0) {
      const connector = document.createElement("span");
      connector.className = "stage-join";
      connector.setAttribute("aria-hidden", "true");
      stageList.append(connector);
    }

    const definition = stageDefinitions[stage.type];
    const card = document.createElement("article");
    card.className = "stage-card";
    card.dataset.id = stage.id;
    card.dataset.type = stage.type;
    card.innerHTML = `<span class="stage-type-icon" aria-hidden="true">${definition.icon}</span><span class="stage-text"><small>${definition.label}</small><strong></strong></span><span class="stage-card-actions"><button type="button" data-action="up" aria-label="Move ${definition.label} up" title="Move up">↑</button><button type="button" data-action="down" aria-label="Move ${definition.label} down" title="Move down">↓</button><button type="button" data-action="remove" aria-label="Remove ${definition.label}" title="Remove">×</button></span>`;
    card.querySelector(".stage-text strong").textContent = stage.name;
    card.querySelector('[data-action="up"]').disabled = index === 0 || simulationRunning;
    card.querySelector('[data-action="down"]').disabled = index === stages.length - 1 || simulationRunning;
    card.querySelector('[data-action="remove"]').disabled = simulationRunning;
    stageList.append(card);
  });
}

function setLogEmpty(message) {
  const item = document.createElement("li");
  item.className = "log-empty";
  item.textContent = message;
  executionLog.replaceChildren(item);
}

function addLog(message, state = "") {
  const item = document.createElement("li");
  if (state) item.classList.add(`is-${state}`);
  const text = document.createElement("span");
  text.textContent = message;
  const time = document.createElement("time");
  time.dateTime = new Date().toISOString();
  time.textContent = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date());
  item.append(text, time);
  executionLog.append(item);
  executionLog.scrollTop = executionLog.scrollHeight;
  return item;
}

addStageButton.addEventListener("click", () => {
  if (simulationRunning) return;
  const type = stageType.value;
  const definition = stageDefinitions[type];
  stages.push({ id: stageSequence++, type, name: definition.name });
  renderStages();
  setLogEmpty("Workflow changed · run the simulation to see the updated path.");
  builderStatus.innerHTML = "<i></i> Ready";
  builderStatus.classList.remove("is-running");
});

stageList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || simulationRunning) return;
  const card = button.closest(".stage-card");
  const index = stages.findIndex((stage) => String(stage.id) === card.dataset.id);
  if (index < 0) return;

  if (button.dataset.action === "remove") stages.splice(index, 1);
  if (button.dataset.action === "up" && index > 0) [stages[index - 1], stages[index]] = [stages[index], stages[index - 1]];
  if (button.dataset.action === "down" && index < stages.length - 1) [stages[index + 1], stages[index]] = [stages[index], stages[index + 1]];
  renderStages();
  setLogEmpty("Workflow changed · run the simulation to see the updated path.");
  builderStatus.innerHTML = "<i></i> Ready";
  builderStatus.classList.remove("is-running");
});

runWorkflowButton.addEventListener("click", async () => {
  if (simulationRunning) return;
  if (stages.length === 0) {
    setLogEmpty("Add at least one stage before running this workflow.");
    return;
  }

  simulationRunning = true;
  runWorkflowButton.disabled = true;
  addStageButton.disabled = true;
  builderStatus.innerHTML = "<i></i> Running";
  builderStatus.classList.add("is-running");
  renderStages();
  executionLog.replaceChildren();

  for (const stage of stages) {
    const card = stageList.querySelector(`[data-id="${stage.id}"]`);
    card.classList.add("is-running");
    const log = addLog(`${stageDefinitions[stage.type].label}: ${stage.name}`, "running");
    await new Promise((resolve) => window.setTimeout(resolve, 480));
    card.classList.remove("is-running");
    card.classList.add("is-done");
    log.classList.remove("is-running");
    log.textContent = `${stageDefinitions[stage.type].label}: ${stage.name} · simulated`;
    const time = document.createElement("time");
    time.dateTime = new Date().toISOString();
    time.textContent = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date());
    log.append(time);
  }

  simulationRunning = false;
  runWorkflowButton.disabled = false;
  addStageButton.disabled = false;
  builderStatus.innerHTML = "<i></i> Complete · simulated";
  builderStatus.classList.remove("is-running");
});

renderStages();
