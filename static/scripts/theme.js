(() => {
  const root = document.documentElement;
  const buttons = document.querySelectorAll(".theme-toggle");
  const storedTheme = localStorage.getItem("limitless-theme");
  if (storedTheme === "light" || storedTheme === "dark") root.dataset.theme = storedTheme;

  const syncButtons = () => {
    const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
    buttons.forEach((button) => {
      button.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
      button.innerHTML = `<i class="fa-solid fa-${nextTheme === "light" ? "moon" : "sun"}" aria-hidden="true"></i><span>${nextTheme === "light" ? "Light" : "Dark"} mode</span>`;
    });
  };

  syncButtons();
  buttons.forEach((button) => button.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("limitless-theme", root.dataset.theme);
    syncButtons();
  }));
})();
