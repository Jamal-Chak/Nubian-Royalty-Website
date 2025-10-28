// Mobile Menu Toggle
document.querySelector('.mobile-menu').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            document.querySelector('.nav-links').classList.remove('active');
        }
    });
});

// ROI Calculator Functionality
document.getElementById('calculate-btn').addEventListener('click', function() {
    calculateROI();
});

// Calculate ROI based on user input
function calculateROI() {
    const investment = parseFloat(document.getElementById('investment').value);
    const months = parseInt(document.getElementById('months').value);
    
    // Constants based on project assumptions
    const monthlyRevenue = 320000; // $320,000 per month
    const operationalCostPercentage = 0.4; // 40% operational costs
    const monthlyProfit = monthlyRevenue * (1 - operationalCostPercentage);
    
    // Calculate returns
    const totalProfit = monthlyProfit * months;
    const totalValue = investment + totalProfit;
    const annualROI = (monthlyProfit * 12) / investment * 100;
    
    // Update UI with formatted numbers
    document.getElementById('estimated-return').textContent = formatCurrency(totalProfit);
    document.getElementById('total-value').textContent = formatCurrency(totalValue);
    document.getElementById('annual-roi').textContent = annualROI.toFixed(1) + '%';
}

// Format currency for display
function formatCurrency(amount) {
    return '$' + amount.toLocaleString('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
}

// Initialize ROI calculator with default values
document.addEventListener('DOMContentLoaded', function() {
    calculateROI();
});

// Header background change on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(15, 20, 25, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = 'var(--dark)';
        header.style.backdropFilter = 'none';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll('.overview-card, .investment-card, .consideration-item, .timeline-content');
    
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Contact form handling
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;
    
    // In a real application, you would send this data to a server
    // For now, we'll just show a success message
    alert('Thank you for your interest! We will contact you soon.');
    this.reset();
});

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Set initial state
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
    });
});