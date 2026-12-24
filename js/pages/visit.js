(function () {
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  if (!form || !status) {
    return;
  }

  var fields = [
    {
      input: document.getElementById("full-name"),
      error: document.getElementById("full-name-error"),
      message: "Please enter your full name."
    },
    {
      input: document.getElementById("email-address"),
      error: document.getElementById("email-address-error"),
      message: "Enter a valid email address.",
      validate: function (value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      }
    },
    {
      input: document.getElementById("subject"),
      error: document.getElementById("subject-error"),
      message: "Please enter a subject."
    },
    {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      message: "Please enter a message."
    }
  ];

  function getError(field) {
    var value = field.input.value.trim();

    if (!value) {
      return field.input.type === "email" ? "Please enter your email address." : field.message;
    }

    if (field.validate && !field.validate(value)) {
      return field.message;
    }

    return "";
  }

  function updateField(field) {
    var message = getError(field);
    field.input.setAttribute("aria-invalid", message ? "true" : "false");
    field.error.textContent = message;
    return !message;
  }

  fields.forEach(function (field) {
    field.input.addEventListener("input", function () {
      updateField(field);
      status.hidden = true;
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.hidden = true;

    var firstInvalidField = null;
    fields.forEach(function (field) {
      if (!updateField(field) && !firstInvalidField) {
        firstInvalidField = field.input;
      }
    });

    if (firstInvalidField) {
      firstInvalidField.focus();
      return;
    }

    var name = fields[0].input.value.trim();
    var email = fields[1].input.value.trim();
    var subject = fields[2].input.value.trim();
    var message = fields[3].input.value.trim();
    var mailBody = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
    var emailLink = document.createElement("a");

    emailLink.href = "mailto:hello@refugecity.org?subject=" +
      encodeURIComponent(subject) + "&body=" + encodeURIComponent(mailBody);
    emailLink.textContent = "Open your prepared email";

    status.textContent = "Your email is ready. Open it in your email app, review it, and send it there. ";
    status.appendChild(emailLink);
    status.hidden = false;
  });
})();
