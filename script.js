// script.js
// --- 1. Theme Toggle Logic ---
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Function to set the theme
function setTheme(theme) {
    body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    } else {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
}

// Check for saved theme preference on load
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    setTheme(savedTheme);
} else {
    // Default to dark theme if no preference is set
    setTheme('dark');
}

// Event listener for button click
themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
});


// --- 2. Smooth Scroll for Nav Links ---
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// --- 3. Highlight Active Section in Nav ---
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('.content-section');
  const navLinks = document.querySelectorAll('nav a');

  let current = '';
  
  // Set a scroll offset (70px) to account for the sticky header
  const offset = 70;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    // Check if the scroll position is within the section boundaries
    if (pageYOffset >= sectionTop - offset && pageYOffset < sectionTop + sectionHeight - offset) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    // Check for the link corresponding to the current section
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
  
  // --- 4. EmailJS Contact Form Logic ---
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Stop page reload

    // 1. Immediate UI Feedback
    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;
    formStatus.innerText = "Please wait, sending your message...";
    formStatus.style.color = "#888"; // Neutral color while sending

    // 2. The Actual Send Call
    // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual IDs
    emailjs.sendForm('arunavabi08@gmail.com', 'template_5u93qfm', this)
      .then(() => {
        // SUCCESS STATE
        formStatus.innerText = "Sent Successfully! I'll get back to you soon.";
        formStatus.style.color = "#2dd4bf"; // Teal/Green success color
        contactForm.reset(); // Clear the form
      })
      .catch((error) => {
        // ERROR STATE
        console.error("EmailJS Error Details:", error);
        formStatus.innerText = "Error: Couldn't send message. Please try again.";
        formStatus.style.color = "#f87171"; // Red error color
      })
      .finally(() => {
        // 3. Reset Button State (Always runs)
        submitBtn.innerText = "Send Message";
        submitBtn.disabled = false;
        
        // Clear status message after 7 seconds
        setTimeout(() => {
          formStatus.innerText = "";
        }, 7000);
      });
  });
}
});     