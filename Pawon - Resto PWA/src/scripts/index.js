import 'regenerator-runtime';
import '../styles/main.css';
import '../styles/responsive.css';
import App from '../views/app';
import swRegister from './utils/sw-register';

import 'lazysizes';
import 'lazysizes/plugins/parent-fit/ls.parent-fit';
 

const app = new App({
  content: document.querySelector('#main-content'),
});

document.addEventListener('DOMContentLoaded', () => {
  app.renderPage();
  swRegister();
});

window.addEventListener('hashchange', () => {
  app.renderPage();
});


const menuButton = document.getElementById('menu');
const drawer = document.getElementById('drawer');

menuButton.addEventListener('click', function () {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', !isExpanded);
    drawer.classList.toggle('open');
});
