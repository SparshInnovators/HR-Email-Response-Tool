const previewBox = document.getElementById("previewBox");
const preview = document.getElementById("preview");
const messageBox = document.getElementById("messageBox");

function getFormValues() {
  return {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    position: document.getElementById("position").value.trim(),
    status: document.querySelector("input[name='status']:checked")?.value,
  };
}

function selectionTemplate(name, position) {
  return `
Dear ${name},

We are pleased to inform you that you have been selected for the position of ${position}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team
`;
}

function rejectionTemplate(name, position) {
  return `
Dear ${name},

Thank you for applying for the position of ${position}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team
`;
}

function showMessage(type, text) {
  messageBox.classList.remove("hidden");
  messageBox.className =
    "mt-4 p-2 text-center rounded " +
    (type === "success"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700");

  messageBox.textContent = text;
}

function generatePreview() {
  const { name, email, position, status } = getFormValues();

  if (!name || !email || !position || !status) {
    showMessage("error", "Please fill all fields");
    return;
  }

  const emailBody =
    status === "selected"
      ? selectionTemplate(name, position)
      : rejectionTemplate(name, position);

  preview.textContent = emailBody;
  previewBox.classList.remove("hidden");
  messageBox.classList.add("hidden");
}

async function sendEmail() {
  const form = getFormValues();

  if (!form.name || !form.email || !form.position || !form.status) {
    showMessage("error", "Please fill all fields");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    showMessage(data.success ? "success" : "error", data.message);
  } catch {
    showMessage("error", "Failed to send email");
  }
}
