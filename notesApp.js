// ---- Dark / Light Mode Toggle ---------------------------------------

function toggleTheme() {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeIcon(isDark);
}

function updateThemeIcon(isDark) {
    document.getElementById("themeIcon").textContent = isDark ? "☀️" : "🌙";
}

// Apply saved theme on page load
(function applySavedTheme() {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
        document.body.classList.add("dark");
        window.addEventListener("DOMContentLoaded", () => updateThemeIcon(true));
    }
})();

// ---- saveNote() ------------------------------------------------------

function saveNote() {
    // Get values from textareas
    let title = document.getElementById("title").value.trim();
    let content = document.getElementById("content").value.trim();

    // Check if empty
    if (title === "" || content === "") {
        alert("Please fill in both boxes.");
        return;
    }

    // Create note container
    let note = document.createElement("div");
    note.classList.add("note");

    // Add title, content, and delete button
    note.innerHTML = `
        <div class="note-header">
            <h3>${title}</h3>
            <button class="delete-btn" onclick="deleteNote(this)" title="Delete note">✕</button>
        </div>
        <p>${content}</p>
    `;

    // Add note to page
    document.getElementById("savedNotes").appendChild(note);

    // Clear textareas after saving
    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

// ---- deleteNote() ---------------------------------------------

function deleteNote(btn) {
    const note = btn.closest(".note");
    note.classList.add("note-removing");
    note.addEventListener("animationend", () => note.remove());
}