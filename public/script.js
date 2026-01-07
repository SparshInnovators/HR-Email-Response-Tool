const form = document.getElementById("emailForm");
const preview = document.getElementById("preview");
const message = document.getElementById("message");
const sendButton = form.querySelector('button[type="submit"]');

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const positionInput = document.getElementById("position");

form.addEventListener("input", updatePreview);
const copyBtn = document.getElementById('copyPreview');
if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    preview.select();
    document.execCommand('copy');
    setMessage('Preview copied to clipboard', 'success');
    setTimeout(() => setMessage('', ''), 2000);
  });
}

function updatePreview() {
  const name = nameInput.value || "[Candidate Name]";
  const position = positionInput.value || "[Position]";
  const status = document.querySelector('input[name="status"]:checked')?.value;

  if (!status) {
    preview.value = "Choose a status to preview the email.";
    return;
  }

  preview.value =
    status === "Selected"
      ? `Dear ${name},\n\nWe are pleased to inform you that you have been selected for the position of ${position}.\n\nPlease reply to this email to confirm your acceptance.\n\nBest regards,\nHR Team`
      : `Dear ${name},\n\nThank you for applying for the position of ${position}.\n\nWe regret to inform you that we have decided to move forward with other candidates.\n\nBest regards,\nHR Team`;
}

function setMessage(text, type = "") {
  message.textContent = text;
  message.className = type; // '' | 'success' | 'error'
}

function validateEmail(email) {
  return /^\S+@\S+\.\S+$/.test(email);
}

form.addEventListener("submit", async e => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const position = positionInput.value.trim();
  const status = document.querySelector('input[name="status"]:checked')?.value;

  if (!name || !email || !position || !status) {
    setMessage("Please fill in all fields and choose a status.", "error");
    return;
  }

  if (!validateEmail(email)) {
    setMessage("Please enter a valid email address.", "error");
    return;
  }

  const data = { name, email, position, status };

  try {
    sendButton.disabled = true;
    setMessage("Sending...", "");
    const res = await fetch("/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    // Read raw text first (safer if server returns non-JSON on error)
    const text = await res.text();
    let result;
    try {
      result = text ? JSON.parse(text) : {};
    } catch (e) {
      console.warn('Response was not JSON:', text);
      result = { message: text };
    }

    console.log('POST /send-email status=', res.status, 'body=', result);

    if (res.ok) {
      setMessage(result.message || "Email sent successfully.", "success");
      if (result.preview) console.log('Preview URL:', result.preview);
      preview.value = "";
      form.reset();
    } else {
      // show server-provided error details when available
      const serverMsg = result.message || result.error || 'Failed to send email.';
      setMessage(serverMsg, "error");
      if (result.stack) console.error('Server stack:', result.stack);
    }
  } catch (err) {
    setMessage("Network error. Could not send email.", "error");
  } finally {
    sendButton.disabled = false;
  }
});
