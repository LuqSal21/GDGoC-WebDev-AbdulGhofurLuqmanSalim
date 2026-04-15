const form = document.getElementById("registration-form");
const participantsList = document.getElementById("participants-list");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const level = document.getElementById("level").value;

  if (!name || !email) {
    message.textContent = "⚠️ The empire needs your full identity!";
    message.style.color = "red";
    return;
  }

  const li = document.createElement("li");
  li.textContent = `⚔️ ${name} joined as ${level}`;
  participantsList.appendChild(li);

  message.textContent = `🍔 Welcome ${name}, the Emperor awaits your service!`;
  message.style.color = "green";

  form.reset();
});