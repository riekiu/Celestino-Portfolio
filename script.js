// Scroll animations
const faders = document.querySelectorAll('.fade');
const sliders = document.querySelectorAll('.slide');
const appear = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting) entry.target.classList.add('show');
    });
});
faders.forEach(el => appear.observe(el));
sliders.forEach(el => appear.observe(el));

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => { navLinks.classList.toggle('open'); });

// Email panel functionality
const openEmailForm = document.getElementById('openEmailForm');
const closeEmailForm = document.getElementById('closeEmailForm');
const emailFormPanel = document.getElementById('emailFormPanel');
const sendEmailBtn = document.getElementById('sendEmailBtn');
const emailStatus = document.getElementById('emailStatus');

openEmailForm.addEventListener('click', () => { emailFormPanel.style.display = 'flex'; emailStatus.textContent = ''; });
closeEmailForm.addEventListener('click', () => { emailFormPanel.style.display = 'none'; });
sendEmailBtn.addEventListener('click', () => {
    emailStatus.textContent = 'Email sent successfully!';
    setTimeout(() => { emailFormPanel.style.display = 'none'; }, 1500);
});