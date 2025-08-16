// fields required to fill
function previewEmail() {
    const name = document.getElementById('candidateName').value.trim();
    const position = document.getElementById('position').value.trim();
    const status = document.querySelector('input[name="status"]:checked')?.value;

    if (!name || !position || !status) {
        alert('Please fill all required fields to preview.');
        return;
    }

    /* Hr email to the candidate */
    let message = '';
    if (status === 'selected') {
        message = `Dear ${name},<br><br>
        We are pleased to inform you that you have been selected for the position of ${position}.<br><br>
        Please reply to this email to confirm your acceptance.<br><br>
        Best regards,<br>HR Team`;
    } else {
        message = `Dear ${name},<br><br>
        Thank you for applying for the position of ${position}.<br><br>
        We regret to inform you that we have decided to move forward with other candidates.<br><br>
        Best regards,<br>HR Team`;
    }

    document.getElementById('previewContent').innerHTML = message;
    document.getElementById('previewBox').style.display = 'block';
}

// successful email sent to the candidate
document.getElementById('emailForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('candidateName').value.trim();
    const email = document.getElementById('candidateEmail').value.trim();
    const position = document.getElementById('position').value.trim();
    const status = document.querySelector('input[name="status"]:checked')?.value;

    if (!name || !email || !position || !status) {
        alert('Please fill all required fields.');
        return;
    }

    console.log(`Simulated sending email to: ${email}\nStatus: ${status}`);
    alert("✅ Email simulated successfully!\n(Check console for details)");

    this.reset();
    document.getElementById('previewBox').style.display = 'none';
});

