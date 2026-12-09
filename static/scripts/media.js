(() => {
  const images = document.querySelectorAll(".image-frame img");
  if (!("IntersectionObserver" in window)) {
    images.forEach((image) => image.classList.add("is-loaded"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-loaded");
      currentObserver.unobserve(entry.target);
    });
  }, { rootMargin: "120px" });
  images.forEach((image) => observer.observe(image));
})();
