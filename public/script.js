// Get DOM elements
const form = document.getElementById('candidateForm');
const previewBtn = document.getElementById('previewBtn');
const sendBtn = document.getElementById('sendBtn');
const previewSection = document.getElementById('previewSection');
const closePreviewBtn = document.getElementById('closePreviewBtn');
const messageContainer = document.getElementById('messageContainer');

// Show message function
function showMessage(message, type = 'info') {
    messageContainer.innerHTML = `<div class="message message-${type}">${message}</div>`;
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            messageContainer.innerHTML = '';
        }, 5000);
    }
}

// Clear messages
function clearMessages() {
    messageContainer.innerHTML = '';
}

// Validate form
function validateForm() {
    const status = form.querySelector('input[name="status"]:checked');
    const candidateName = document.getElementById('candidateName').value.trim();
    const candidateEmail = document.getElementById('candidateEmail').value.trim();
    const position = document.getElementById('position').value.trim();

    if (!status) {
        showMessage('Please select a status (Selected or Rejected)', 'error');
        return false;
    }

    if (!candidateName) {
        showMessage('Please enter candidate name', 'error');
        return false;
    }

    if (!candidateEmail) {
        showMessage('Please enter candidate email', 'error');
        return false;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(candidateEmail)) {
        showMessage('Please enter a valid email address', 'error');
        return false;
    }

    if (!position) {
        showMessage('Please enter the position applied for', 'error');
        return false;
    }

    return true;
}

// Get form data
function getFormData() {
    const status = form.querySelector('input[name="status"]:checked').value;
    const candidateName = document.getElementById('candidateName').value.trim();
    const candidateEmail = document.getElementById('candidateEmail').value.trim();
    const position = document.getElementById('position').value.trim();

    return {
        status,
        candidateName,
        candidateEmail,
        position
    };
}

// Preview email
previewBtn.addEventListener('click', async () => {
    clearMessages();

    if (!validateForm()) {
        return;
    }

    const formData = getFormData();

    try {
        previewBtn.disabled = true;
        previewBtn.textContent = 'Loading...';

        const response = await fetch('/api/preview', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                status: formData.status,
                candidateName: formData.candidateName,
                position: formData.position
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to generate preview');
        }

        // Display preview
        document.getElementById('previewTo').textContent = formData.candidateEmail;
        document.getElementById('previewSubject').textContent = data.subject;
        document.getElementById('previewBody').textContent = data.body;
        previewSection.style.display = 'block';

        // Scroll to preview
        previewSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    } catch (error) {
        showMessage(`Error: ${error.message}`, 'error');
    } finally {
        previewBtn.disabled = false;
        previewBtn.textContent = 'Preview Email';
    }
});

// Close preview
closePreviewBtn.addEventListener('click', () => {
    previewSection.style.display = 'none';
});

// Send email
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearMessages();

    if (!validateForm()) {
        return;
    }

    const formData = getFormData();

    // Confirm before sending
    const confirmed = confirm(`Are you sure you want to send the ${formData.status === 'selected' ? 'selection' : 'rejection'} email to ${formData.candidateEmail}?`);
    
    if (!confirmed) {
        return;
    }

    try {
        sendBtn.disabled = true;
        sendBtn.textContent = 'Sending...';
        sendBtn.classList.add('loading');

        const response = await fetch('/api/send', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to send email');
        }

        // Success
        showMessage(`Email sent successfully to ${formData.candidateEmail}!`, 'success');
        
        // Reset form
        form.reset();
        previewSection.style.display = 'none';

    } catch (error) {
        showMessage(`Error sending email: ${error.message}`, 'error');
    } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = 'Send Email';
        sendBtn.classList.remove('loading');
    }
});

// Real-time validation feedback
const inputs = form.querySelectorAll('input[type="text"], input[type="email"]');
inputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value.trim() && input.checkValidity()) {
            input.style.borderColor = '#28a745';
        } else if (!input.value.trim()) {
            input.style.borderColor = '#e0e0e0';
        } else {
            input.style.borderColor = '#e74c3c';
        }
    });
});

