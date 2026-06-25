// Shopping cart
let cart = [];

// Add to cart functionality
const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const card = this.closest('.watch-card');
        const watchName = card.querySelector('h3').textContent;
        const watchPrice = card.querySelector('.price').textContent;
        
        // Add to cart
        cart.push({
            name: watchName,
            price: watchPrice
        });
        
        // Visual feedback
        const originalText = this.textContent;
        this.textContent = '✓ נוסף לעגלה';
        this.style.backgroundColor = 'var(--accent-gold)';
        this.style.color = 'var(--primary-dark)';
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.backgroundColor = '';
            this.style.color = '';
        }, 2000);
        
        console.log('Cart updated:', cart);
    });
});

// Cart icon click
const cartIcon = document.querySelector('.cart-icon');
if (cartIcon) {
    cartIcon.addEventListener('click', function() {
        if (cart.length > 0) {
            const cartList = cart.map((item, index) => `${index + 1}. ${item.name} - ${item.price}`).join('\n');
            alert(`🛒 עגלת קניות שלך:\n\n${cartList}\n\nסה\"כ: ${cart.length} שעונים`);
        } else {
            alert('העגלה שלך ריקה');
        }
    });
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[type="phone"]').value;
        const message = this.querySelector('textarea').value;
        
        // Show confirmation
        alert(`תודה ${name}!\n\nקיבלנו את ההודעה שלך.\nנחזור אליך ב-${email} או ב-${phone} בהקדם האפשרי.`);
        
        // Reset form
        this.reset();
    });
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add keyboard navigation for accessibility
document.addEventListener('keydown', function(e) {
    // Escape key to close modals (if any)
    if (e.key === 'Escape') {
        console.log('Escape pressed');
    }
});

// Reduce motion support
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
    document.documentElement.style.scrollBehavior = 'auto';
}