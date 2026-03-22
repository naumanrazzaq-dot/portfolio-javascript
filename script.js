// Theme Toggle Logic
const themeToggle = document.querySelector('#theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

// Check local storage for theme
if (localStorage.getItem('theme') === 'light') {
    body.setAttribute('data-theme', 'light');
    icon.classList.replace('fa-moon', 'fa-sun');
}

themeToggle.addEventListener('click', () => {
    if (body.hasAttribute('data-theme')) {
        body.removeAttribute('data-theme');
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'dark');
    } else {
        body.setAttribute('data-theme', 'light');
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'light');
    }
});

// Smooth Scroll Reveal
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 150;
        if (top >= offset) {
            sec.style.opacity = "1";
            sec.style.transform = "translateY(0)";
        }
    });
});