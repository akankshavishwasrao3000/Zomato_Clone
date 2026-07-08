const menuToggle = document.getElementById('menuToggle');
const navPanel = document.getElementById('navPanel');
const searchInput = document.getElementById('search2');
const locationInput = document.getElementById('locationInput');
const cards = document.querySelectorAll('.card');
const toast = document.getElementById('toast');
const authButtons = document.querySelectorAll('.log, .sign');

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
}

if (menuToggle && navPanel) {
  menuToggle.addEventListener('click', () => {
    navPanel.classList.toggle('is-open');
    menuToggle.classList.toggle('active');
  });
}

if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    const query = event.target.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const cardText = card.textContent.toLowerCase();
      const matches = cardText.includes(query);
      card.style.display = matches ? 'block' : 'none';
      if (matches) visibleCount += 1;
    });

    if (query) {
      showToast(visibleCount ? `Showing ${visibleCount} matching dishes` : 'No matching dishes found');
    }
  });
}

if (locationInput) {
  locationInput.addEventListener('focus', () => {
    showToast('Enter your preferred location');
  });
}

authButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const label = button.classList.contains('sign') ? 'Sign up opened' : 'Login opened';
    showToast(label);

    if (window.innerWidth <= 575 && navPanel) {
      navPanel.classList.remove('is-open');
    }
  });
});

document.querySelectorAll('.card .btn-primary').forEach((button) => {
  button.addEventListener('click', (event) => {
    event.preventDefault();

    const card = button.closest('.card');
    if (card) {
      card.classList.add('selected');
      setTimeout(() => card.classList.remove('selected'), 1200);
    }

    showToast('Added to your food list!');
  });
});
