(() => {
  const form = document.querySelector("#enquiry");
  const feedback = document.querySelector("#form-feedback");
  const handoff = document.querySelector("#whatsapp-handoff");
  if (!form || !feedback || !handoff) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const message = [
      `Hi Limitless Gyms, my name is ${formData.get("name")}.`,
      `I’d like to ask about: ${formData.get("topic")}.`,
      formData.get("phone") ? `My phone number is ${formData.get("phone")}.` : "",
      formData.get("message") ? `More detail: ${formData.get("message")}` : ""
    ].filter(Boolean).join("\n");
    handoff.href = `https://wa.me/254716333343?text=${encodeURIComponent(message)}`;
    handoff.classList.add("is-visible");
    feedback.textContent = "Your message is ready. Choose “Continue to WhatsApp” to review and send it.";
    handoff.focus();
  });
})();
