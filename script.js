// script.js

// --- 1. Theme Toggle Logic ---
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = themeToggle?.querySelector('i');

// Function to set the theme
function setTheme(theme) {
  body.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (themeIcon) {
    if (theme === 'dark') {
      themeIcon.classList.replace('fa-sun', 'fa-moon');
    } else {
      themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
  }
}

// Check for saved theme preference on load
const savedTheme = localStorage.getItem('theme');
setTheme(savedTheme || 'dark');

// Event listener for button click
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });
}

// --- 2. Smooth Scroll for Nav Links ---
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// --- 3. Highlight Active Section in Nav ---
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('.content-section');
  const navLinks = document.querySelectorAll('nav a');

  let current = '';
  const offset = 70; // account for sticky header

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - offset && pageYOffset < sectionTop + sectionHeight - offset) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// --- 4. EmailJS Contact Form Logic ---
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Stop page reload

    // Immediate UI Feedback
    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;
    formStatus.innerText = "Please wait, sending your message...";
    formStatus.style.color = "#888";

    // Actual EmailJS Send Call
    // Replace with your actual SERVICE_ID, TEMPLATE_ID, and PUBLIC_KEY
    emailjs.sendForm('arunavabi08@gmail.com', 'template_5u93qfm', this, 'p-A6JcIll_xSCZfn0')
      .then(() => {
        formStatus.innerText = "Sent Successfully! I'll get back to you soon.";
        formStatus.style.color = "#2dd4bf";
        contactForm.reset();
      })
      .catch((error) => {
        console.error("EmailJS Error Details:", error);
        formStatus.innerText = "Error: Couldn't send message. Please try again.";
        formStatus.style.color = "#f87171";
      })
      .finally(() => {
        submitBtn.innerText = "Send Message";
        submitBtn.disabled = false;

        setTimeout(() => {
          formStatus.innerText = "";
        }, 7000);
      });
  });
}
