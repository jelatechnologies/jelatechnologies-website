// Login modal toggle
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeLogin = document.getElementById('closeLogin');

loginBtn.addEventListener('click', () => loginModal.classList.remove('hidden'));
closeLogin.addEventListener('click', () => loginModal.classList.add('hidden'));

// FAQ expand/collapse
document.querySelectorAll('.faq-item button').forEach(btn => {
  btn.addEventListener('click', () => {
    const p = btn.nextElementSibling;
    if (p.style.display === 'block') {
      p.style.display = 'none';
      btn.textContent = '+';
    } else {
      p.style.display = 'block';
      btn.textContent = '−';
    }
  });
});

// Smooth scroll navigation
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});
