import { CONTACT_EMAIL } from "./config.js";

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const contactDraft = document.querySelector("#contact-draft");
const copyDraftButton = document.querySelector("#copy-draft");

const contactFields = [
  { input: document.querySelector("#contact-name"), error: document.querySelector("#name-error"), label: "Name" },
  { input: document.querySelector("#contact-email"), error: document.querySelector("#email-error"), label: "Email" },
  { input: document.querySelector("#contact-need"), error: document.querySelector("#need-error"), label: "Automation focus" },
  { input: document.querySelector("#contact-message"), error: document.querySelector("#message-error"), label: "Message" },
];

function validationMessage(input, label) {
  if (input.validity.valueMissing) return `${label} is required.`;
  if (input.validity.typeMismatch) return `Enter a valid ${label.toLowerCase()}.`;
  if (input.validity.tooShort || (input.minLength > 0 && input.value.trim().length < input.minLength)) return `${label} needs a little more detail.`;
  return "";
}

function validateContactForm() {
  let valid = true;
  for (const field of contactFields) {
    const message = validationMessage(field.input, field.label);
    field.input.setAttribute("aria-invalid", String(Boolean(message)));
    field.error.textContent = message;
    if (message) valid = false;
  }
  const firstInvalid = contactFields.find((field) => field.input.getAttribute("aria-invalid") === "true");
  firstInvalid?.input.focus();
  return valid;
}

function buildMessage() {
  const data = new FormData(contactForm);
  return [
    `Name: ${data.get("name").trim()}`,
    `Email: ${data.get("email").trim()}`,
    `Business or project: ${data.get("business").trim() || "Not provided"}`,
    `Automation focus: ${data.get("need")}`,
    "",
    "Message:",
    data.get("message").trim(),
  ].join("\n");
}

contactFields.forEach(({ input, error, label }) => {
  input.addEventListener("input", () => {
    const message = validationMessage(input, label);
    input.setAttribute("aria-invalid", String(Boolean(message)));
    error.textContent = message;
  });
  input.addEventListener("change", () => {
    const message = validationMessage(input, label);
    input.setAttribute("aria-invalid", String(Boolean(message)));
    error.textContent = message;
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactDraft.hidden = true;
  copyDraftButton.hidden = true;
  if (!validateContactForm()) {
    formStatus.textContent = "Please correct the highlighted fields before preparing your message.";
    return;
  }

  const message = buildMessage();
  if (CONTACT_EMAIL.trim()) {
    const subject = `Relay project enquiry from ${contactForm.elements.name.value.trim()}`;
    window.location.href = `mailto:${CONTACT_EMAIL.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    formStatus.textContent = "Your email app should open with a draft. Review it and send it there; this page does not submit or store the message.";
    return;
  }

  contactDraft.textContent = message;
  contactDraft.hidden = false;
  copyDraftButton.hidden = false;
  formStatus.textContent = "No recipient is configured yet, so nothing was sent. You can copy this draft or set CONTACT_EMAIL in js/config.js.";
});

copyDraftButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(contactDraft.textContent);
    formStatus.textContent = "Copied to your clipboard. Nothing was sent or stored by this site.";
  } catch {
    formStatus.textContent = "Copy was blocked by the browser. Select the draft text above and copy it manually.";
  }
});
