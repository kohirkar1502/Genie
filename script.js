let chatThread = [];

function formatDayStamp(date) {
  const now = new Date();
  const yesterday = new Date(Date.now() - 86400000);
  if (date.toDateString() === now.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function showTab(name) {
  ["chatTab", "searchTab", "historyTab"].forEach(id => {
    document.getElementById(id).classList.remove("active");
  });
  const activeTab = document.getElementById(name + "Tab");
  if (activeTab) {
    activeTab.classList.add("active");
    if (name === "search") searchChats();
    if (name === "history") loadTimeline();
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

document.getElementById("askForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const input = document.getElementById("prompt");
  const chatBox = document.getElementById("chatHistory");
  const message = input.value.trim();
  if (!message) return;

  chatThread.push({ role: "user", content: message });

  // Create wrapper per Q&A
  const wrapper = document.createElement("div");
  wrapper.className = "chat-entry";

  const questionEl = document.createElement("div");
  questionEl.innerHTML = `<strong>You:</strong> ${message}`;
  wrapper.appendChild(questionEl);

  const answerEl = document.createElement("div");
  answerEl.innerHTML = `<strong>Genie:</strong> <em>Thinking...</em>`;
  wrapper.appendChild(answerEl);

  chatBox.appendChild(wrapper);
  input.value = "";

  try {
    const res = await fetch("http://localhost:3000/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ thread: [{ role: "user", content: message }] }) // send only latest question
    });

    const data = await res.json();
    chatThread.push({ role: "assistant", content: data.response });

    const formatted = formatGenieReply(data.response || "⚠️ No valid answer received.");
    answerEl.innerHTML = `<strong>Genie:</strong><br/>${formatted}`;
    chatBox.scrollTop = chatBox.scrollHeight;
  } catch (err) {
    console.error("Ask failed:", err);
    answerEl.innerHTML = `<strong>Genie:</strong> ⚠️ Failed to respond.`;
  }
});

function formatGenieReply(text) {
  const safe = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");

  return safe
    .split(/\r?\n{2,}|\r?\n/) // paragraphs or line breaks
    .map(p => p.trim())
    .filter(p => p.length)
    .map(p => `<p>${p}</p>`)
    .join("");
}

async function searchChats() {
  const keyword = document.getElementById("searchInput").value;
  const res = await fetch("http://localhost:3000/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ keyword }),
  });

  const data = await res.json();
  const box = document.getElementById("searchResults");
  box.innerHTML = data.results.length
    ? data.results.map(c => `<div><strong>Q:</strong> ${c.prompt}<br/><strong>A:</strong> ${c.response}</div><hr/>`).join("")
    : "<p>No matches found.</p>";
}

async function loadTimeline() {
  const res = await fetch("http://localhost:3000/chats");
  const data = await res.json();
  const timeline = document.getElementById("chatTimeline");
  timeline.innerHTML = data.chats.length
    ? data.chats.map(c => {
        const time = new Date(parseInt(c.id));
        const label = formatDayStamp(time);
        return `<div><strong>${label}:</strong> ${c.prompt}</div>`;
      }).join("")
    : "<p>No chat history yet.</p>";
}

function formatDayStamp(date) {
  const now = new Date();
  const yesterday = new Date(Date.now() - 86400000);
  if (date.toDateString() === now.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

async function loadTimeline() {
  const res = await fetch("http://localhost:3000/chats");
  const data = await res.json();
  const timeline = document.getElementById("chatTimeline");

  const grouped = {};

  for (let chat of data.chats) {
    const time = new Date(parseInt(chat.id));
    const label = formatDayStamp(time);
    if (!grouped[label]) grouped[label] = [];
    grouped[label].push(chat);
  }

  timeline.innerHTML = Object.entries(grouped)
    .map(([label, chats]) => {
      const list = chats.map(c => 
        `<div><strong>Prompt:</strong> ${c.prompt}<br/><strong>Response:</strong> ${c.response}</div><hr/>`
      ).join("");
      return `<h3>${label}</h3>${list}`;
    }).join("");
}

