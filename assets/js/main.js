
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Theme toggle
  const toggle = document.getElementById('themeToggle');
  let dark = true;

  toggle?.addEventListener('click', () => {
    dark = !dark;

    if (dark) {
      // Dark theme
      document.body.classList.add('bg-dark', 'text-light');
      document.body.classList.remove('bg-light', 'text-dark');
      document.body.style.backgroundColor = '';

      document.querySelectorAll('.card-dark').forEach(el => {
        el.style.background = 'var(--card)';
        el.style.color = '#fff';
        el.style.borderColor = 'rgba(255, 255, 255, 0.96)';
      });
    } else {
      // Light theme
      document.body.classList.remove('bg-dark', 'text-light');
      document.body.classList.add('bg-light', 'text-dark');
      document.body.style.backgroundColor = '#f7f7fb';

      document.querySelectorAll('.card-dark').forEach(el => {
        el.style.background = '#ffffff';
        el.style.color = '#111827';
        el.style.borderColor = 'rgba(17,24,39,0.08)';
      });
    }
  });

  // Contact form (demo only)
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      alert('Please fill all fields.');
      return;
    }

    alert(`Thanks, ${name}! Your message has been recorded (demo).`);
    form.reset();
  });
});
