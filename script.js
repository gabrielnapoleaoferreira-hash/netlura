// Theme Toggle Functionality
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const htmlElement = document.documentElement;

// Detectar tema preferido do usuário
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
const savedTheme = localStorage.getItem('theme');

// Define tema inicial
const initialTheme = savedTheme || (prefersLight ? 'light' : 'dark');
setTheme(initialTheme);

// Event listener para botão de toggle
themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
  localStorage.setItem('theme', newTheme);
});

// Função para alternar tema
function setTheme(theme) {
  htmlElement.setAttribute('data-theme', theme);
  
  if (theme === 'dark') {
    themeIcon.textContent = '☀️';
    themeIcon.style.transform = 'rotate(180deg)';
  } else {
    themeIcon.textContent = '🌙';
    themeIcon.style.transform = 'rotate(0deg)';
  }
}

// Monitorar mudanças no sistema (se o usuário trocar tema no SO)
window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    setTheme(e.matches ? 'light' : 'dark');
  }
});

// Profile Selection Functionality
document.addEventListener('DOMContentLoaded', () => {
  const profileLinks = document.querySelectorAll('.profile a');
  
  profileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const figure = link.querySelector('figure');
      const img = figure.querySelector('img');
      const figcaption = figure.querySelector('figcaption');
      
      const profileData = {
        name: figcaption.textContent.trim(),
        image: img.src,
        alt: img.alt
      };
      
      console.log('Perfil armazenado:', profileData);
      localStorage.setItem('activeProfile', JSON.stringify(profileData));
    });
  });
});


