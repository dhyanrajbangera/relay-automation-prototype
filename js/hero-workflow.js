const runButton = document.querySelector("#run-hero-workflow");
const canvas = document.querySelector("#hero-workflow");
const status = document.querySelector("#workflow-status");

const delay = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

runButton.addEventListener("click", async () => {
  runButton.disabled = true;
  canvas.dataset.state = "running";
  const nodes = [...canvas.querySelectorAll("[data-node]")];
  const connectors = [...canvas.querySelectorAll(".workflow-connector")];
  nodes.forEach((node) => node.classList.remove("is-active", "is-complete"));
  connectors.forEach((connector) => connector.classList.remove("is-active"));

  for (const [index, node] of nodes.entries()) {
    node.classList.add("is-active");
    status.textContent = `Step ${index + 1} of ${nodes.length} · ${node.querySelector(".node-label").textContent.toLowerCase()}`;
    await delay(420);
    node.classList.remove("is-active");
    node.classList.add("is-complete");
    if (connectors[index]) connectors[index].classList.add("is-active");
  }

  canvas.dataset.state = "complete";
  status.textContent = "Example complete · draft is ready for human review";
  runButton.disabled = false;
});
