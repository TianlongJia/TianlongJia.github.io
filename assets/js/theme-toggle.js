
(function () {
  const button = document.getElementById("theme-toggle");
  const root = document.documentElement;

  if (!button) return;

  function updateButton(theme) {
    if (theme === "dark") {
      button.textContent = "☀ Light";
      button.setAttribute("aria-label", "Switch to light mode");
      button.setAttribute("aria-pressed", "true");
    } else {
      button.textContent = "☾ Dark";
      button.setAttribute("aria-label", "Switch to dark mode");
      button.setAttribute("aria-pressed", "false");
    }
  }

  // Read the current theme
  let currentTheme = root.dataset.theme || "light";
  updateButton(currentTheme);

  // Toggle theme
  button.addEventListener("click", function () {
    currentTheme =
      root.dataset.theme === "dark" ? "light" : "dark";

    root.dataset.theme = currentTheme;

    // Save user's preference
    localStorage.setItem("theme", currentTheme);

    updateButton(currentTheme);
  });
})();
