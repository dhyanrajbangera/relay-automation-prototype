const demoForm = document.querySelector("#demo-form");
const scenarioSelect = document.querySelector("#scenario");
const replyPreview = document.querySelector("#reply-preview");
const replyTitle = document.querySelector("#reply-title");
const replyCopy = document.querySelector("#reply-copy");

const sampleReplies = {
  booking: {
    title: "A booking enquiry",
    message: "Thanks for getting in touch. Friday may be available. A team member will check the calendar and confirm a time with you shortly.",
  },
  quote: {
    title: "A quote request",
    message: "Thanks for reaching out. We’d be happy to learn a little more about what you need. Someone from the team will review your request and follow up with the next steps.",
  },
  hours: {
    title: "A common question",
    message: "Thanks for your message. A team member will confirm today’s hours and get back to you shortly. If you’re planning a visit, we can also help you find a convenient time.",
  },
};

demoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const reply = sampleReplies[scenarioSelect.value];
  if (!reply) return;

  replyTitle.textContent = reply.title;
  replyCopy.textContent = `“${reply.message}”`;
  replyPreview.hidden = false;
});

const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  mobileNav.hidden = isExpanded;
});

mobileNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    mobileNav.hidden = true;
  }
});
