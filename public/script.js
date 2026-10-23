
const form = document.getElementById("candidateForm");
const previewButton = document.getElementById("previewButton");
const sendButton = document.getElementById("sendButton");

const previewTo = document.getElementById("previewTo");
const previewSubject = document.getElementById("previewSubject");
const previewBody = document.getElementById("previewBody");
const statusBadge = document.getElementById("statusBadge");
const message = document.getElementById("message");

let previewedPayload = null;
let sending = false;

function getFormData() {
  return {
    candidateName: document
      .getElementById("candidateName")
      .value.trim(),

    candidateEmail: document
      .getElementById("candidateEmail")
      .value.trim(),

    position: document
      .getElementById("position")
      .value.trim(),

    status: form.querySelector(
      'input[name="status"]:checked'
    ).value
  };
}


function createPreview(data) {
  const candidateName = data.candidateName;
  const position = data.position;

  if (data.status === "Selected") {
    return {
      subject: `Selection Update - ${position}`,

      body: `Dear ${candidateName},

We are pleased to inform you that you have been selected for the position of ${position}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team`
    };
  }

  return {
    subject: `Application Update - ${position}`,

    body: `Dear ${candidateName},

Thank you for applying for the position of ${position}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team`
  };
}


function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type}`;
  message.hidden = false;
}

function hideMessage() {
  message.hidden = true;
  message.textContent = "";
}

function invalidatePreview() {
  if (sending) return;

  previewedPayload = null;
  sendButton.disabled = true;
  hideMessage();
}

function renderPreview() {
  if (sending) return;

  const selectedStatus = form.querySelector(
    'input[name="status"]:checked'
  ).value;

  // Update the badge immediately when status changes.
  statusBadge.textContent = selectedStatus.toUpperCase();

  statusBadge.classList.toggle(
    "rejected",
    selectedStatus === "Rejected"
  );

  // Do not generate a sendable preview until all fields are valid.
  if (!form.checkValidity()) {
    invalidatePreview();

    showMessage(
      "Please fill in the candidate name, valid email, and position.",
      "info"
    );

    return;
  }

  const data = getFormData();
  const email = createPreview(data);

  previewTo.textContent = data.candidateEmail;
  previewSubject.textContent = email.subject;
  previewBody.textContent = email.body;

  previewedPayload = JSON.stringify(data);
  sendButton.disabled = false;

  showMessage(
    "Preview ready. Check all details before sending.",
    "info"
  );
}

// Editing candidate details makes the old preview invalid.
form.addEventListener("input", (event) => {
  if (event.target.matches('input[name="status"]')) {
    return;
  }

  invalidatePreview();
});

// Selecting Selected or Rejected refreshes the preview automatically.
form.addEventListener("change", (event) => {
  if (event.target.matches('input[name="status"]')) {
    renderPreview();
  } else {
    invalidatePreview();
  }
});

// The Preview Email button continues to work.
previewButton.addEventListener("click", () => {
  if (!form.reportValidity()) return;

  renderPreview();
});

// Send the email through the existing Express backend.
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (sending || !form.reportValidity()) return;

  const data = getFormData();

  // Require a fresh preview matching the current form values.
  if (
    !previewedPayload ||
    JSON.stringify(data) !== previewedPayload
  ) {
    sendButton.disabled = true;

    showMessage(
      "Please generate a fresh preview before sending.",
      "error"
    );

    return;
  }

  sending = true;
  sendButton.disabled = true;
  previewButton.disabled = true;
  sendButton.textContent = "Sending email...";

  hideMessage();

  try {
    const response = await fetch("/api/send-email", {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Email could not be sent."
      );
    }

    showMessage(result.message, "success");

    // Require a fresh preview before sending another email.
    previewedPayload = null;

  } catch (error) {
    showMessage(
      error.message ||
        "Unable to contact the server. Please try again.",
      "error"
    );                                                      

  } finally {
    sending = false;

    previewButton.disabled = false;
    sendButton.textContent = "Send Email";
    sendButton.disabled = !previewedPayload;
  }
});
