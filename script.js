// Modal functionality
const headerNotifyBtn = document.getElementById('headerNotifyBtn');
const heroNotifyBtn = document.getElementById('heroNotifyBtn');
const notifyModal = document.getElementById('notifyModal');
const closeModal = document.getElementById('closeModal');
const notifyForm = document.getElementById('notifyForm');
const emailInput = document.getElementById('emailInput');
const formMessage = document.getElementById('formMessage');

// Open modal when CTA buttons are clicked
headerNotifyBtn.addEventListener('click', () => {
    notifyModal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
});

heroNotifyBtn.addEventListener('click', () => {
    notifyModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

// Close modal when X is clicked
closeModal.addEventListener('click', () => {
    notifyModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside of it
window.addEventListener('click', (event) => {
    if (event.target === notifyModal) {
        notifyModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Handle form submission with Formspree
notifyForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    
    if (!email) {
        showMessage('Please enter a valid email address.', 'error');
        return;
    }

    // Disable submit button during submission
    const submitButton = notifyForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';
    
    try {
        // Submit to Formspree
        const formData = new FormData(notifyForm);
        const response = await fetch(notifyForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            showMessage('Thank you! We\'ll notify you when our website launches.', 'success');
            emailInput.value = '';
            
            // Close modal after 2 seconds
            setTimeout(() => {
                notifyModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                formMessage.style.display = 'none';
            }, 2000);
        } else {
            const data = await response.json();
            if (data.errors) {
                showMessage(data.errors.map(error => error.message).join(', '), 'error');
            } else {
                showMessage('Something went wrong. Please try again later.', 'error');
            }
        }
    } catch (error) {
        showMessage('Something went wrong. Please try again later.', 'error');
    } finally {
        // Re-enable submit button
        submitButton.disabled = false;
        submitButton.textContent = 'Notify Me!';
    }
});

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = type;
    formMessage.style.display = 'block';
}

