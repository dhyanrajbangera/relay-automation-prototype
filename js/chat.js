const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatMessages = document.querySelector("#chat-messages");
const resetChatButton = document.querySelector("#reset-chat");
let conversationVersion = 0;

const supportAnswers = [
  { match: ["hour", "open", "close"], text: "Northstar Repair is open Monday to Friday, 9:00 AM–6:00 PM, and Saturday, 10:00 AM–2:00 PM. We’re closed Sunday. This is sample business information." },
  { match: ["price", "cost", "much", "screen"], text: "Screen repair pricing depends on the device model. A team member can confirm a quote after checking the model and parts. I can hand this question to the shop." },
  { match: ["book", "appointment", "schedule"], text: "You can request a repair appointment by sharing your device model and a preferred day. A team member will confirm availability before anything is booked." },
  { match: ["address", "location", "where"], text: "Northstar Repair is a fictional sample business in this prototype, so it does not have a real address. A live assistant would share the verified shop location here." },
];

function addMessage(text, sender, time = "now") {
  const row = document.createElement("div");
  row.className = `chat-row ${sender}`;
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  bubble.textContent = text;
  const stamp = document.createElement("span");
  stamp.className = "chat-time";
  stamp.textContent = time;
  row.append(bubble, stamp);
  chatMessages.append(row);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function replyFor(question) {
  const normalized = question.toLowerCase();
  const answer = supportAnswers.find((item) => item.match.some((term) => normalized.includes(term)));
  return answer?.text ?? "I don’t have a verified answer for that in the sample FAQ. I’d pass this to a Northstar team member so they can help, rather than guess.";
}

function sendQuestion(question) {
  const trimmed = question.trim();
  if (!trimmed) return;
  addMessage(trimmed, "user");
  chatInput.value = "";
  const currentVersion = conversationVersion;
  window.setTimeout(() => {
    if (currentVersion === conversationVersion) addMessage(replyFor(trimmed), "assistant");
  }, 220);
}

function resetConversation() {
  conversationVersion += 1;
  chatMessages.replaceChildren();
  addMessage("Hi, you’ve reached Northstar Repair. I can help with sample questions about hours, repairs, and booking. What would you like to know?", "assistant");
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendQuestion(chatInput.value);
  chatInput.focus();
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => sendQuestion(button.dataset.question));
});

resetChatButton.addEventListener("click", resetConversation);
resetConversation();
