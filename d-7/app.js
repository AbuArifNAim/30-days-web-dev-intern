const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// 1. পেজ লোড হওয়ার সময় Saved Theme চেক করো
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark');
  themeToggle.textContent = '☀️ Light Mode';
}

// 2. Button Click Event
themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark'); // dark class add/remove

  // 3. কোন Theme আছে চেক করে LocalStorage এ Save করো
  let theme = 'light';
  if (body.classList.contains('dark')) {
    theme = 'dark';
    themeToggle.textContent = '☀️ Light Mode';
  } else {
    themeToggle.textContent = '🌙 Dark Mode';
  }
  
  localStorage.setItem('theme', theme); // Browser এ Save
});