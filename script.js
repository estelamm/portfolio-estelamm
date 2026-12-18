const btnHamburger = document.getElementById('hamburger-btn');
const navMenu = document.querySelector('.nav');

// Função 1: abre e fecha o menu ao clicar no botão
btnHamburger.addEventListener('click', () => {
  navMenu.classList.toggle('ativo');
});

// Função 2: fecha o menu ao clicar em um link
const linksMenu = navMenu.querySelectorAll('a');
linksMenu.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('ativo');
  });
});