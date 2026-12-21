const toggle = document.querySelector('.toggle');
const menu = document.querySelector('#menu');
const showMenu = open => {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
};
toggle.hidden = false;
document.documentElement.classList.add('js');
toggle.addEventListener('click', () => showMenu(!menu.classList.contains('open')));
menu.addEventListener('click', () => showMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});
for (const link of document.querySelectorAll('aside a')) {
  if (link.pathname === location.pathname) link.setAttribute('aria-current','page');
}

