document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // Smooth scrolling for navigation links (Polyfill-like behavior if needed, or just enhancement)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Early Access Modal Logic
function openModal() {
    const modal = document.getElementById('modal-overlay');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeModal() {
    const modal = document.getElementById('modal-overlay');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
    
    // Reset form if success message is visible (optional, keeping it simple for now)
    const successMsg = document.getElementById('success-message');
    const form = document.getElementById('early-access-form');
    
    if (successMsg.style.display === 'block') {
        setTimeout(() => {
            successMsg.style.display = 'none';
            form.style.display = 'block';
            form.reset();
        }, 300); // Wait for transition
    }
}

function showSuccess() {
    const form = document.getElementById('early-access-form');
    const successMsg = document.getElementById('success-message');
    
    setTimeout(() => {
        form.style.display = 'none';
        successMsg.style.display = 'block';
    }, 500); // Small delay to feel like processing
}

// Close modal when clicking outside
document.getElementById('modal-overlay').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});
