(() => {
  const filters = document.querySelectorAll("[data-day-filter]");
  const rows = document.querySelectorAll("[data-day]");
  if (!filters.length || !rows.length) return;

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const selectedDay = filter.dataset.dayFilter;
      filters.forEach((button) => button.setAttribute("aria-pressed", String(button === filter)));
      rows.forEach((row) => {
        row.hidden = selectedDay !== "all" && row.dataset.day !== selectedDay;
      });
    });
  });
})();
