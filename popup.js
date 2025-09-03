document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("emailInput");
  const addBtn = document.getElementById("addBtn");
  const emailList = document.getElementById("emailList");

  // Render emails from storage
  function renderList(emails) {
    emailList.innerHTML = "";
    emails.forEach((email, index) => {
      const li = document.createElement("li");

      const emailText = document.createElement("div");
      emailText.className = "email-text";

      const icon = document.createElement("span");
      icon.className = "icon";
      icon.textContent = "📩"; // envelope icon

      const span = document.createElement("span");
      span.textContent = email;

      emailText.appendChild(icon);
      emailText.appendChild(span);

      const delBtn = document.createElement("button");
      delBtn.innerHTML = "🗑️"; // trash can icon
      delBtn.className = "delete-btn";
      delBtn.addEventListener("click", () => {
        deleteEmail(index);
      });

      li.appendChild(emailText);
      li.appendChild(delBtn);
      emailList.appendChild(li);
    });
  }

  // Load stored emails initially
  chrome.storage.local.get({ trackedEmails: [] }, (data) => {
    renderList(data.trackedEmails);
  });

  // Add new email
  addBtn.addEventListener("click", () => {
    const email = input.value.trim();
    if (!email) return;

    chrome.storage.local.get({ trackedEmails: [] }, (data) => {
      const updated = [...data.trackedEmails, email];
      chrome.storage.local.set({ trackedEmails: updated }, () => {
        renderList(updated);
        input.value = "";
      });
    });
  });

  // Delete email by index
  function deleteEmail(index) {
    chrome.storage.local.get({ trackedEmails: [] }, (data) => {
      const updated = data.trackedEmails.filter((_, i) => i !== index);
      chrome.storage.local.set({ trackedEmails: updated }, () => {
        renderList(updated);
      });
    });
  }
});
