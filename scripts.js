// ==================== NAVIGATION ====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ==================== SCROLL TO SECTION ====================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================== SHOPPING CART ====================
let cart = [];
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');

function addToCart(vehicleName, price) {
    // Check if item already in cart
    const existingItem = cart.find(item => item.name === vehicleName);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: vehicleName,
            price: price,
            quantity: 1,
            id: Date.now()
        });
    }
    
    // Show notification
    showNotification(`${vehicleName} added to cart!`);
    updateCart();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
}

function updateCart() {
    // Clear cart items display
    cartItems.innerHTML = '';
    
    // Calculate total
    let total = 0;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999;">Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    // Display each item
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div class="item-name">${item.name}</div>
            <div style="display: flex; align-items: center; gap: 1rem;">
                <span style="color: #999;">Qty: ${item.quantity}</span>
                <div class="item-price">$${itemTotal.toLocaleString()}</div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItems.appendChild(itemDiv);
    });
    
    cartTotal.textContent = total.toLocaleString();
}

function openCart() {
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === cartModal) {
        closeCart();
    }
});

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your purchase!\n\nTotal Amount: $${total.toLocaleString()}\n\nYour vehicles will be delivered within 30 days.`);
    
    // Clear cart
    cart = [];
    updateCart();
    closeCart();
}

// Add a cart button to the navbar (for easy access)
document.addEventListener('DOMContentLoaded', () => {
    const cartBtn = document.createElement('button');
    cartBtn.innerHTML = `<i class="fas fa-shopping-cart"></i> Cart (${cart.length})`;
    cartBtn.style.cssText = `
        background: linear-gradient(135deg, #00d4ff, #00a8cc);
        color: #1a1a2e;
        border: none;
        padding: 0.8rem 1.5rem;
        border-radius: 25px;
        cursor: pointer;
        font-weight: bold;
        margin-left: 1rem;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    
    cartBtn.addEventListener('click', openCart);
    cartBtn.addEventListener('mouseenter', (e) => {
        e.target.style.transform = 'translateY(-3px)';
        e.target.style.boxShadow = '0 10px 25px rgba(0, 212, 255, 0.3)';
    });
    cartBtn.addEventListener('mouseleave', (e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = 'none';
    });
    
    document.querySelector('.nav-container').appendChild(cartBtn);
});

// ==================== STATISTICS ANIMATION ====================
function animateStats() {
    const stats = [
        { id: 'stat1', target: 15000, label: 'Vehicles Sold' },
        { id: 'stat2', target: 12500, label: 'Happy Customers' },
        { id: 'stat3', target: 45, label: 'Countries' },
        { id: 'stat4', target: 500000000, label: 'Miles Driven' }
    ];
    
    stats.forEach(stat => {
        let current = 0;
        const element = document.getElementById(stat.id);
        const increment = stat.target / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= stat.target) {
                current = stat.target;
                clearInterval(timer);
            }
            
            if (stat.target > 1000000) {
                element.textContent = (current / 1000000).toFixed(0) + 'M+';
            } else if (stat.target > 1000) {
                element.textContent = (current / 1000).toFixed(0) + 'K+';
            } else {
                element.textContent = Math.floor(current) + '+';
            }
        }, 30);
    });
}

// Trigger stats animation when section is in view
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.target.classList.contains('stats') && entry.isIntersecting) {
            animateStats();
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
});

// ==================== CONTACT FORM ====================
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const phone = contactForm.querySelector('input[type="tel"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            // Validate inputs
            if (!name || !email || !phone || !message) {
                showNotification('Please fill in all fields!', 'error');
                return;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email!', 'error');
                return;
            }
            
            // Validate phone
            const phoneRegex = /^[\d\-\s\+\(\)]+$/;
            if (!phoneRegex.test(phone)) {
                showNotification('Please enter a valid phone number!', 'error');
                return;
            }
            
            // Send message
            sendContactMessage(name, email, phone, message);
        });
    }
});

function sendContactMessage(name, email, phone, message) {
    // Simulate sending message
    console.log('Sending message:', { name, email, phone, message });
    
    // Show success notification
    showNotification('Thank you for your message! We will get back to you soon.', 'success');
    
    // Reset form
    document.getElementById('contactForm').reset();
}

// ==================== NOTIFICATIONS ====================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#ff3380' : '#00d4ff'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        font-weight: bold;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== SMOOTH SCROLL ACTIVE LINK ====================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== SCROLL ANIMATION FOR ELEMENTS ====================
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            scrollObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.feature-card, .vehicle-card, .tech-item, .info-item').forEach(el => {
        el.style.opacity = '0';
        scrollObserver.observe(el);
    });
});

// Add animation style
const animStyle = document.createElement('style');
animStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(animStyle);

// ==================== PARALLAX EFFECT ====================
window.addEventListener('scroll', () => {
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        const scrollPosition = window.pageYOffset;
        heroBackground.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// ==================== SEARCH FUNCTIONALITY ====================
function searchVehicles(query) {
    const vehicles = document.querySelectorAll('.vehicle-card');
    const lowerQuery = query.toLowerCase();
    
    vehicles.forEach(vehicle => {
        const title = vehicle.querySelector('h3').textContent.toLowerCase();
        if (title.includes(lowerQuery)) {
            vehicle.style.display = 'block';
            vehicle.style.animation = 'fadeInUp 0.3s ease';
        } else {
            vehicle.style.display = 'none';
        }
    });
}

// ==================== DARK MODE TOGGLE ====================
let isDarkMode = localStorage.getItem('darkMode') === 'true';

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    localStorage.setItem('darkMode', isDarkMode);
    applyDarkMode();
}

function applyDarkMode() {
    if (isDarkMode) {
        document.body.style.background = '#0a0a0a';
        document.body.style.color = '#fff';
    } else {
        document.body.style.background = '#fff';
        document.body.style.color = '#1a1a2e';
    }
}

// Initialize dark mode on load
document.addEventListener('DOMContentLoaded', () => {
    applyDarkMode();
});

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
    // Press 'C' to open cart
    if (e.key.toLowerCase() === 'c') {
        openCart();
    }
    // Press 'H' for home
    if (e.key.toLowerCase() === 'h') {
        scrollToSection('home');
    }
    // Press 'F' for features
    if (e.key.toLowerCase() === 'f') {
        scrollToSection('features');
    }
});

// ==================== PERFORMANCE OPTIMIZATION ====================
// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
}

// ==================== VOICE ASSISTANT (Browser Support) ====================
function initVoiceAssistant() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        
        recognition.onstart = () => {
            console.log('Voice assistant started...');
        };
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.toLowerCase();
            console.log('You said:', transcript);
            
            if (transcript.includes('show vehicles')) {
                scrollToSection('vehicles');
            } else if (transcript.includes('contact us')) {
                scrollToSection('contact');
            } else if (transcript.includes('features')) {
                scrollToSection('features');
            }
        };
        
        recognition.onerror = (event) => {
            console.log('Voice error:', event.error);
        };
    }
}

// ==================== REAL-TIME CLOCK ====================
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    console.log(`Current Time: ${hours}:${minutes}:${seconds}`);
}

setInterval(updateClock, 1000);

// ==================== PAGE LOAD ANALYTICS ====================
window.addEventListener('load', () => {
    console.log('AutoVerse website fully loaded!');
    console.log('Welcome to the future of automotive industry');
    
    // Log performance metrics
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page load time: ${pageLoadTime}ms`);
    }
});

// ==================== EXPORT CART DATA ====================
function exportCartData() {
    if (cart.length === 0) {
        showNotification('Cart is empty!', 'error');
        return;
    }
    
    const dataStr = JSON.stringify(cart, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'autoverse-cart.json';
    link.click();
    URL.revokeObjectURL(url);
}

// Make exportCartData globally available
window.exportCartData = exportCartData;
window.openCart = openCart;
window.closeCart = closeCart;
window.searchVehicles = searchVehicles;
window.toggleDarkMode = toggleDarkMode;