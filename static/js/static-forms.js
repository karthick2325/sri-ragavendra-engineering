
window.WORKSHOP_WHATSAPP_NUMBER = "919677649496";
(function () {
  "use strict";
  const tamil = document.documentElement.lang === "ta";
  const messages = {
    required: tamil ? "\u0ba4\u0bc7\u0bb5\u0bc8\u0baf\u0bbe\u0ba9 \u0b85\u0ba9\u0bc8\u0ba4\u0bcd\u0ba4\u0bc1 \u0bb5\u0bbf\u0bb5\u0bb0\u0b99\u0bcd\u0b95\u0bb3\u0bc8\u0baf\u0bc1\u0bae\u0bcd \u0ba8\u0bbf\u0bb0\u0baa\u0bcd\u0baa\u0bb5\u0bc1\u0bae\u0bcd." : "Please fill in all required fields.",
    mobile: tamil ? "\u0b9a\u0bb0\u0bbf\u0baf\u0bbe\u0ba9 10 \u0b87\u0bb2\u0b95\u0bcd\u0b95 \u0b87\u0ba8\u0bcd\u0ba4\u0bbf\u0baf \u0bae\u0bca\u0baa\u0bc8\u0bb2\u0bcd \u0b8e\u0ba3\u0bcd\u0ba3\u0bc8 \u0b89\u0bb3\u0bcd\u0bb3\u0bbf\u0b9f\u0bb5\u0bc1\u0bae\u0bcd." : "Enter a valid 10-digit Indian mobile number.",
    email: tamil ? "\u0b9a\u0bb0\u0bbf\u0baf\u0bbe\u0ba9 \u0bae\u0bbf\u0ba9\u0bcd\u0ba9\u0b9e\u0bcd\u0b9a\u0bb2\u0bcd \u0bae\u0bc1\u0b95\u0bb5\u0bb0\u0bbf\u0baf\u0bc8 \u0b89\u0bb3\u0bcd\u0bb3\u0bbf\u0b9f\u0bb5\u0bc1\u0bae\u0bcd." : "Enter a valid email address.",
    whatsapp: tamil ? "\u0b9a\u0bb0\u0bbf\u0baf\u0bbe\u0ba9 WhatsApp \u0b8e\u0ba3\u0bcd\u0ba3\u0bc8 \u0b89\u0bb3\u0bcd\u0bb3\u0bbf\u0b9f\u0bb5\u0bc1\u0bae\u0bcd." : "Enter a valid WhatsApp number.",
    quantity: tamil ? "\u0b8e\u0ba3\u0bcd\u0ba3\u0bbf\u0b95\u0bcd\u0b95\u0bc8 1 \u0bae\u0bc1\u0ba4\u0bb2\u0bcd 500 \u0bb5\u0bb0\u0bc8 \u0b87\u0bb0\u0bc1\u0b95\u0bcd\u0b95 \u0bb5\u0bc7\u0ba3\u0bcd\u0b9f\u0bc1\u0bae\u0bcd." : "Quantity must be between 1 and 500.",
    design: tamil ? "\u0b9a\u0bb0\u0bbf\u0baf\u0bbe\u0ba9 Design ID \u0b89\u0bb3\u0bcd\u0bb3\u0bbf\u0b9f\u0bb5\u0bc1\u0bae\u0bcd." : "Enter a valid Design ID.",
    spam: tamil ? "\u0baa\u0b9f\u0bbf\u0bb5\u0ba4\u0bcd\u0ba4\u0bc8 \u0b9a\u0bb0\u0bbf\u0baa\u0bbe\u0bb0\u0bcd\u0b95\u0bcd\u0b95 \u0bae\u0bc1\u0b9f\u0bbf\u0baf\u0bb5\u0bbf\u0bb2\u0bcd\u0bb2\u0bc8." : "Form could not be validated."
  };
  function digits(value) {
    let result = String(value || "").replace(/\D/g, "");
    if (result.length === 12 && result.startsWith("91")) result = result.slice(2);
    if (result.length === 11 && result.startsWith("0")) result = result.slice(1);
    return result;
  }
  function validMobile(value) {
    return /^[6-9]\d{9}$/.test(digits(value));
  }
  function validEmail(value) {
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
  }
  function value(form, name) {
    const field = form.elements.namedItem(name);
    return field ? String(field.value || "").trim() : "";
  }
  function selectedLabel(form, name) {
    const field = form.elements.namedItem(name);
    return field && field.selectedIndex >= 0
      ? field.options[field.selectedIndex].text.trim()
      : "";
  }
  function showError(message) {
    window.alert(message);
  }
  document.querySelectorAll('form[data-validate-form]').forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      
      const type = form.getAttribute("data-validate-form");
      const name = value(form, "name");
      const mobile = value(form, "mobile");
      const email = value(form, "email");
      const service = selectedLabel(form, "service_code");
      const whatsapp = value(form, "whatsapp_number");
      const design = value(form, "design_code");
      const size = value(form, "approximate_size");
      const quantity = value(form, "quantity") || "1";
      const material = value(form, "material_preference");
      const location = value(form, "work_location");
      const description = value(form, "description");
      if (name.length < 2 || !validMobile(mobile) || !service) {
        showError(!validMobile(mobile) ? messages.mobile : messages.required);
        return;
      }
      if (email && !validEmail(email)) {
        showError(messages.email);
        return;
      }
      let message = "";
      if (type === "contact" || type === "quotation") {
        const details = value(form, "message");
        if (type === "contact" && details.length < 5) {
          showError(messages.required);
          return;
        }
        message = tamil
          ? "\u0bb5\u0ba3\u0b95\u0bcd\u0b95\u0bae\u0bcd, \u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bcd Welding Workshop-\u0bb2\u0bcd \u0bb5\u0bbf\u0bb2\u0bc8\u0baa\u0bcd\u0baa\u0bc1\u0bb3\u0bcd\u0bb3\u0bbf \u0baa\u0bc6\u0bb1 \u0bb5\u0bbf\u0bb0\u0bc1\u0bae\u0bcd\u0baa\u0bc1\u0b95\u0bbf\u0bb1\u0bc7\u0ba9\u0bcd.\n\n" +
            "\u0baa\u0bc6\u0baf\u0bb0\u0bcd: " + name + "\n" +
            "\u0bae\u0bca\u0baa\u0bc8\u0bb2\u0bcd \u0b8e\u0ba3\u0bcd: " + digits(mobile) + "\n" +
            "WhatsApp \u0b8e\u0ba3\u0bcd: " + (whatsapp ? digits(whatsapp) : "\u0b95\u0bc1\u0bb1\u0bbf\u0baa\u0bcd\u0baa\u0bbf\u0b9f\u0bb5\u0bbf\u0bb2\u0bcd\u0bb2\u0bc8") + "\n" +
            "\u0bae\u0bbf\u0ba9\u0bcd\u0ba9\u0b9e\u0bcd\u0b9a\u0bb2\u0bcd: " + (email || "\u0b95\u0bc1\u0bb1\u0bbf\u0baa\u0bcd\u0baa\u0bbf\u0b9f\u0bb5\u0bbf\u0bb2\u0bcd\u0bb2\u0bc8") + "\n" +
            "\u0ba4\u0bc7\u0bb5\u0bc8\u0baf\u0bbe\u0ba9 \u0bb5\u0bc7\u0bb2\u0bc8: " + service + "\n" +
            "Design ID: " + (design || "\u0b95\u0bc1\u0bb1\u0bbf\u0baa\u0bcd\u0baa\u0bbf\u0b9f\u0bb5\u0bbf\u0bb2\u0bcd\u0bb2\u0bc8") + "\n" +
            "\u0b85\u0bb3\u0bb5\u0bc1: " + size + "\n" +
            "\u0b8e\u0ba3\u0bcd\u0ba3\u0bbf\u0b95\u0bcd\u0b95\u0bc8: " + quantity + "\n" +
            "\u0baa\u0bca\u0bb0\u0bc1\u0bb3\u0bcd: " + (material || "\u0b95\u0bc1\u0bb1\u0bbf\u0baa\u0bcd\u0baa\u0bbf\u0b9f\u0bb5\u0bbf\u0bb2\u0bcd\u0bb2\u0bc8") + "\n" +
            "\u0bb5\u0bc7\u0bb2\u0bc8 \u0ba8\u0b9f\u0bc8\u0baa\u0bc6\u0bb1\u0bc1\u0bae\u0bcd \u0b87\u0b9f\u0bae\u0bcd: " + location + "\n" +
            "\u0b95\u0bc2\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd \u0bb5\u0bbf\u0bb5\u0bb0\u0b99\u0bcd\u0b95\u0bb3\u0bcd: " + (description || "\u0b87\u0bb2\u0bcd\u0bb2\u0bc8") + "\n\n" +
            "\u0ba4\u0baf\u0bb5\u0bc1\u0b9a\u0bc6\u0baf\u0bcd\u0ba4\u0bc1 \u0bb5\u0bbf\u0bb2\u0bc8\u0baa\u0bcd\u0baa\u0bc1\u0bb3\u0bcd\u0bb3\u0bbf \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd \u0b95\u0bc2\u0b9f\u0bc1\u0ba4\u0bb2\u0bcd \u0bb5\u0bbf\u0bb5\u0bb0\u0b99\u0bcd\u0b95\u0bb3\u0bc8\u0ba4\u0bcd \u0ba4\u0bc6\u0bb0\u0bbf\u0bb5\u0bbf\u0b95\u0bcd\u0b95\u0bb5\u0bc1\u0bae\u0bcd."
          : "Hello, I would like to request a quotation from your welding workshop.\n\n" +
            "Name: " + name + "\n" +
            "Mobile: " + digits(mobile) + "\n" +
            "WhatsApp Number: " + (whatsapp ? digits(whatsapp) : "Not provided") + "\n" +
            "Email: " + (email || "Not provided") + "\n" +
            "Required Work: " + service + "\n" +
            "Design ID: " + (design || "Not specified") + "\n" +
            "Approximate Size: " + size + "\n" +
            "Quantity: " + quantity + "\n" +
            "Material: " + (material || "Not specified") + "\n" +
            "Work Location: " + location + "\n" +
            "Additional Details: " + (description || "None") + "\n\n" +
            "Please share the quotation and further details.";
      } else {
        return;
      }
      const number = window.WORKSHOP_WHATSAPP_NUMBER;
      if (!number) {
        showError(tamil ? "\u0bb5\u0bbe\u0b9f\u0bcd\u0b9a\u0bbe\u0baa\u0bcd \u0b8e\u0ba3\u0bcd \u0b95\u0b9f\u0bcd\u0b9f\u0bae\u0bc8\u0baa\u0bcd\u0baa\u0bc1 \u0b9a\u0bb0\u0bbf\u0baa\u0bbe\u0bb0\u0bcd\u0b95\u0bcd\u0b95\u0bb5\u0bc1\u0bae\u0bcd." : "WhatsApp number is not configured.");
        return;
      }
      const url = "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
      window.location.href = url;
    });
  });
})();




