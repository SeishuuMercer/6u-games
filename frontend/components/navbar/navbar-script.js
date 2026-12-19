const navbarButton = document.getElementById('navbar-button');
const navMenu = document.getElementById('nav-menu');
const navBackdrop = document.getElementById('nav-backdrop');

function toggleNavMenu() {
    navMenu.classList.toggle('active');
    navBackdrop.classList.toggle('active');
}
navbarButton.addEventListener('click', () => {toggleNavMenu();});
navBackdrop.addEventListener('click', () => {toggleNavMenu();});