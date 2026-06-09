// Get the canvas and context
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

// Set canvas to full window size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Initialize canvas size
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Star class
class Star {
    constructor() {
        this.reset();
    }
    
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * 2000;
        this.pz = this.z;
        this.color = `hsl(${Math.random() * 60 + 200}, 100%, ${Math.random() * 30 + 70}%)`;
    }
    
    update(speed, mouseX, mouseY) {
        // Move star toward viewer (faster when interacting)
        this.z -= speed;
        
        // Add subtle mouse influence
        if (mouseX !== null && mouseY !== null) {
            const dx = this.x - mouseX;
            const dy = this.y - mouseY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 200) {
                const force = (200 - distance) / 200;
                this.x += dx * force * 0.02;
                this.y += dy * force * 0.02;
            }
        }
        
        // Reset star if it passes the viewer
        if (this.z <= 0) {
            this.reset();
        }
    }
    
    draw() {
        // Calculate 3D projection
        const x = (this.x - canvas.width / 2) * (2000 / this.z) + canvas.width / 2;
        const y = (this.y - canvas.height / 2) * (2000 / this.z) + canvas.height / 2;
        
        const px = (this.x - canvas.width / 2) * (2000 / this.pz) + canvas.width / 2;
        const py = (this.y - canvas.height / 2) * (2000 / this.pz) + canvas.height / 2;
        
        // Calculate star size based on distance
        const size = Math.max(0.1, (1 - this.z / 2000) * 2);
        
        // Draw star trail
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(x, y);
        ctx.strokeStyle = this.color;
        ctx.lineWidth = size;
        ctx.stroke();
        
        // Draw star
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        
        this.pz = this.z;
    }
}

// Create stars
const stars = [];
const starCount = 1000;

for (let i = 0; i < starCount; i++) {
    stars.push(new Star());
}

// Mouse position tracking
let mouseX = null;
let mouseY = null;

canvas.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

canvas.addEventListener('mouseleave', () => {
    mouseX = null;
    mouseY = null;
});

// Touch support for mobile devices
canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    mouseX = e.touches[0].clientX;
    mouseY = e.touches[0].clientY;
}, { passive: false });

canvas.addEventListener('touchend', () => {
    mouseX = null;
    mouseY = null;
});

// Animation variables
let speed = 10;
let time = 0;

// Animation loop
function animate() {
    // Clear canvas with a semi-transparent black for trail effect
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Update speed based on time for subtle variation
    time += 0.01;
    const baseSpeed = 10 + Math.sin(time) * 2;
    
    // Apply mouse influence to speed
    let currentSpeed = baseSpeed;
    if (mouseX !== null && mouseY !== null) {
        currentSpeed = baseSpeed * 1.5;
    }
    
    // Update and draw stars
    stars.forEach(star => {
        star.update(currentSpeed, mouseX, mouseY);
        star.draw();
    });
    
    requestAnimationFrame(animate);
}

// Start animation
animate();

// Hide instructions after 5 seconds (not used in portfolio but kept for consistency)
setTimeout(() => {
    const instructions = document.querySelector('.instructions');
    if (instructions) {
        instructions.style.transition = 'opacity 2s';
        instructions.style.opacity = '0';
        setTimeout(() => {
            instructions.style.display = 'none';
        }, 2000);
    }
}, 5000);

// Portfolio-specific JavaScript

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '15px 0';
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    } else {
        navbar.style.padding = '20px 0';
        navbar.style.background = 'rgba(10, 10, 10, 0.9)';
    }
});

// Form submission
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Stop default form submission

    const form = event.target;
    const data = new FormData(form);

    fetch(form.action, {
        method: form.method,
        body: data,
        headers: { 'Accept': 'application/json' }
    }).then(response => {
        if (response.ok) {
            alert('Message sent successfully!');
            window.location.reload(); // Reload the page
        } else {
            alert('There was a problem sending the message.');
        }
    }).catch(() => {
        alert('Error occurred. Please try again.');
    });
});


// Animation for elements when they come into view
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});