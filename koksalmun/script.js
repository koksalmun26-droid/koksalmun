// Hamburger menü
document.getElementById('hamburger').addEventListener('click', function() {
  document.getElementById('mobileMenu').classList.toggle('open');
});
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.remove('open');
  });
});

// Navbar scroll shadow
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.style.boxShadow = window.scrollY > 50 ? '0 4px 30px rgba(0,0,0,0.5)' : 'none';
});

// Countdown — 27 Mart 2026
function updateCountdown() {
  const days    = document.getElementById('cd-days');
  const hours   = document.getElementById('cd-hours');
  const minutes = document.getElementById('cd-minutes');
  const seconds = document.getElementById('cd-seconds');
  if (!days) return;

  const target = new Date(2026, 2, 27, 0, 0, 0); // Ay 0-indexed: 2 = Mart
  const now    = new Date();
  const diff   = target - now;

  if (diff <= 0) {
    days.textContent = hours.textContent = minutes.textContent = seconds.textContent = '00';
    return;
  }

  days.textContent    = String(Math.floor(diff / 86400000)).padStart(2, '0');
  hours.textContent   = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
  minutes.textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  seconds.textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);
