// ========================================
// DOM READY EVENT
// ========================================
document.addEventListener("DOMContentLoaded", function() {
    initializeCarousel();
    initializeContactPopup();
    initializeBookingPanel();
    initializeSmoothScroll();
    initializeNavbarScroll();
});

// ========================================
// CAROUSEL FUNCTIONALITY
// ========================================
function initializeCarousel() {
    const images = document.querySelectorAll('.carousel-item');
    const totalImages = images.length;
    let currentIndex = 0;

    if (totalImages === 0) return;

    const showImage = (index) => {
        images.forEach((image, i) => {
            image.classList.remove('active');
            if (i === index) {
                image.classList.add('active');
            }
        });
    };

    // Auto-rotate carousel every 6 seconds
    setInterval(() => {
        currentIndex = Math.floor(Math.random() * totalImages);
        showImage(currentIndex);
    }, 6000);
}

// ========================================
// CONTACT POPUP FUNCTIONALITY
// ========================================
function initializeContactPopup() {
    const contactUsButton = document.getElementById("contactUsButton");
    const popupPanel = document.getElementById("popupPanel");
    const closePopup = document.getElementById("closePopup");

    if (!contactUsButton || !popupPanel || !closePopup) return;

    // Toggle popup on button click
    contactUsButton.addEventListener("click", function(e) {
        e.stopPropagation();
        const isVisible = popupPanel.style.display === "block";
        popupPanel.style.display = isVisible ? "none" : "block";
    });

    // Close popup on close button click
    closePopup.addEventListener("click", function(e) {
        e.stopPropagation();
        popupPanel.style.display = "none";
    });

    // Close popup when clicking outside
    document.addEventListener("click", function(e) {
        if (!popupPanel.contains(e.target) && e.target !== contactUsButton) {
            popupPanel.style.display = "none";
        }
    });
}

// ========================================
// BOOKING PANEL FUNCTIONALITY
// ========================================
function initializeBookingPanel() {
    const bookNowButton = document.getElementById("bookNowButton");
    const bookingPanel = document.getElementById("bookingPanel");
    const submitBookingButton = document.getElementById("submitBooking");
    const demandField = document.getElementById("demandField");

    if (!bookNowButton || !bookingPanel || !submitBookingButton) return;

    // Toggle booking panel
    bookNowButton.addEventListener("click", function(e) {
        e.stopPropagation();
        const isVisible = bookingPanel.style.display === "block";
        bookingPanel.style.display = isVisible ? "none" : "block";
    });

    // Submit booking via WhatsApp
    submitBookingButton.addEventListener("click", function() {
        const demand = demandField.value.trim();
        
        if (!demand) {
            alert("Please enter your booking requirements");
            return;
        }

        const message = encodeURIComponent(`Booking Request: ${demand}`);
        const phoneNumber = "01319279738";
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
        
        // Open WhatsApp in new tab
        window.open(whatsappUrl, "_blank");
        
        // Clear and hide booking panel
        demandField.value = "";
        bookingPanel.style.display = "none";
    });

    // Close booking panel when clicking outside
    document.addEventListener("click", function(e) {
        if (!bookingPanel.contains(e.target) && e.target !== bookNowButton) {
            bookingPanel.style.display = "none";
        }
    });

    // Allow Enter key to submit
    demandField.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            submitBookingButton.click();
        }
    });
}

// ========================================
// SMOOTH SCROLL FUNCTIONALITY
// ========================================
function initializeSmoothScroll() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (!targetElement) return;
            
            // Calculate offset for fixed navbar
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const elementPosition = targetElement.offsetTop - navbarHeight;
            
            // Smooth scroll to target
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navbarCollapse = document.getElementById('navbarNav');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        });
    });
}

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
function initializeNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add shadow when scrolled
        if (scrollTop > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Animate on scroll (optional enhancement)
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .pricing-card');
    
    elements.forEach(element => {
        if (isInViewport(element)) {
            element.classList.add('animate-in');
        }
    });
}

// Optional: Add scroll animation
window.addEventListener('scroll', animateOnScroll);

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handler
const debouncedScrollHandler = debounce(animateOnScroll, 100);
window.addEventListener('scroll', debouncedScrollHandler);