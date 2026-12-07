const form = document.querySelector("#contact-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const details = new FormData(form);
  const subject = `Automation enquiry from ${details.get("name")}`;
  const body = [
    `Name: ${details.get("name")}`,
    `Business: ${details.get("business") || "Not provided"}`,
    `Email: ${details.get("email")}`,
    "",
    "What is taking up too much time?",
    details.get("snag"),
  ].join("\n");

  // Replace this example address with the agency's real inbox before launch.
  window.location.href = `mailto:hello@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
