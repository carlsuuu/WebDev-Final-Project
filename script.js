const greetingText = document.getElementById('greeting-text');
if (greetingText) {
    const hour = new Date().getHours();
    let timeGreeting = 'Good evening';
    if (hour < 12) {
        timeGreeting = 'Good morning';
    } else if (hour < 18) {
        timeGreeting = 'Good afternoon';
    }
    greetingText.textContent = `${timeGreeting}! Welcome to My Portfolio Website!`;
}

const currentYearSpan = document.getElementById('current-year');
if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
}

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

const themeToggleBtn = document.getElementById('theme-toggle');

function applySavedTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if (themeToggleBtn) themeToggleBtn.textContent = 'Dark Mode';
    }
}
applySavedTheme();

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const isLight = document.body.classList.toggle('light-mode');
        themeToggleBtn.textContent = isLight ? 'Dark Mode' : 'Light Mode';
        localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
    });
}

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !message) {
            if (formStatus) {
                formStatus.textContent = 'Please fill in your name, email address, and message.';
                formStatus.classList.add('error');
            }
            alert('Please complete all fields before submitting the form.');
            return;
        }

        if (!emailPattern.test(email)) {
            if (formStatus) {
                formStatus.textContent = 'Please enter a valid email address.';
                formStatus.classList.add('error');
            }
            alert('Please enter a valid email address.');
            return;
        }

        alert(`Thank you for contacting me! Hi ${name}, your message has been received.`);

        if (formStatus) {
            formStatus.textContent = `Thank you for contacting me, ${name}!`;
            formStatus.classList.remove('error');
        }

        contactForm.reset();
    });
}

const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function highlightActiveLink() {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navAnchors.forEach((a) => {
                a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
        }
    });
}

window.addEventListener('scroll', highlightActiveLink);
highlightActiveLink();