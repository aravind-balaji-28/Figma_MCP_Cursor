const themeToggle = document.querySelector('[data-theme-toggle]');
const toast = document.querySelector('[data-toast]');
const cards = document.querySelectorAll('[data-product-card]');

let toastTimer;
console.log('Checking - 1')

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2200);
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);

  if (themeToggle) {
    const isDark = theme === 'dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.textContent = isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme';
  }
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    showToast(`Switched to ${nextTheme} theme`);
  });
}

cards.forEach((card) => {
  const favoriteBtn = card.querySelector('[data-favorite]');
  const addBtn = card.querySelector('[data-add-to-cart]');

  if (favoriteBtn) {
    favoriteBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      favoriteBtn.classList.toggle('is-active');
      const isActive = favoriteBtn.classList.contains('is-active');
      showToast(isActive ? 'Added to favorites' : 'Removed from favorites');
    });
  }

  if (addBtn) {
    addBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      card.classList.add('is-selected');
      showToast('Refreshing Tea added to cart — $ 2,88');
    });
  }

  card.addEventListener('click', () => {
    card.classList.add('is-selected');
    showToast('Viewing Refreshing Tea');

    cards.forEach((other) => {
      if (other !== card) other.classList.remove('is-selected');
    });
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      card.click();
    }
  });
});

setTheme('light');
