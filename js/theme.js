const toggle = document.getElementById('theme-toggle');
const root   = document.documentElement;

// Initialize theme from localStorage or default to dark
const saved = localStorage.getItem('theme');
if (saved) {
  console.log('Loaded saved theme:', saved);
  root.setAttribute('data-theme', saved);
} else {
  // Default to dark theme
  console.log('No saved theme, defaulting to dark');
  root.setAttribute('data-theme', 'dark');
  localStorage.setItem('theme', 'dark');
}

// Log current theme on load
console.log('Current theme:', root.getAttribute('data-theme'));

// Toggle on button click
toggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  console.log('Switching theme to:', current);
  root.setAttribute('data-theme', current);
  localStorage.setItem('theme', current);
  console.log('Theme set to:', root.getAttribute('data-theme'));
});