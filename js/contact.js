function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("customerName");
  const phoneInput = document.getElementById("customerPhone");
  const messageInput = document.getElementById("customerMessage");
  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const messageError = document.getElementById("messageError");
  const successBanner = document.getElementById("formSuccessBanner");

  let hideTimeout = null;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;
    const nameVal = nameInput.value.trim();
    const phoneVal = phoneInput.value.trim();
    const msgVal = messageInput.value.trim();
    const phoneDigitsOnly = phoneVal.replace(/[^0-9]/g, "");

    nameError.textContent = "";
    phoneError.textContent = "";
    messageError.textContent = "";

    if (nameVal === "") {
      nameError.textContent = "Please enter your name.";
      isValid = false;
    }

    if (phoneDigitsOnly.length < 10) {
      phoneError.textContent = "Please enter a valid phone number (at least 10 digits).";
      isValid = false;
    }

    if (msgVal === "") {
      messageError.textContent = "Please write your inquiry or order note.";
      isValid = false;
    }

    if (!isValid) {
      if (successBanner) successBanner.classList.remove("show");
      return;
    }

    form.reset();

    if (successBanner) {
      successBanner.textContent =
        "Thank you, " +
        nameVal +
        ". Your message has been received by SweetCrumb.";
      successBanner.classList.add("show");

      if (hideTimeout) clearTimeout(hideTimeout);
      hideTimeout = setTimeout(function () {
        successBanner.classList.remove("show");
      }, 4500);
    }
  });
}

document.addEventListener("DOMContentLoaded", initContactForm);