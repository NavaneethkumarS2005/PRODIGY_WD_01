// Select the navigation bar element
const navbar = document.getElementById('navbar');

// Listen for scroll events on the window
window.addEventListener('scroll', () => {
    // Check if the page is scrolled down more than 50 pixels
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled'); // Add styled background and shadow
    } else {
        navbar.classList.remove('scrolled'); // Revert to transparent
    }
});

// Mobile menu elements
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

// Toggle mobile menu on clicking the hamburger icon
burger.addEventListener('click', () => {
    // Toggle the active class to show/hide the menu
    nav.classList.toggle('nav-active');
    
    // Toggle the burger icon lines for animation
    burger.classList.toggle('toggle');
});

// Automatically close the mobile menu when a navigation link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (nav.classList.contains('nav-active')) {
            nav.classList.remove('nav-active');
            burger.classList.remove('toggle');
        }
    });
});