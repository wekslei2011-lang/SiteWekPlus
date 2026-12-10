'use strict';
// Número internacional (55 + DDD + telefone), sem espaços ou símbolos.
// Confirme o número antes de publicar. Altere aqui e nos hrefs do HTML se necessário.
const WHATSAPP = '5589999410723';
const DEFAULT_MESSAGE = 'Olá! Tenho interesse em criar meu site gratuitamente com a WekPlus. Gostaria de saber como funciona a hospedagem.';
document.querySelectorAll('[data-wa]').forEach(link => {
  link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(link.dataset.message || DEFAULT_MESSAGE)}`;
});
document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav-links');
function closeMenu(){toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Abrir menu'); nav.classList.remove('open');}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  if(!open){closeMenu();return;}
  toggle.setAttribute('aria-expanded','true'); toggle.setAttribute('aria-label','Fechar menu'); nav.classList.add('open');
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
document.addEventListener('keydown', e => {if(e.key==='Escape' && nav.classList.contains('open')){closeMenu();toggle.focus();}});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!toggle.contains(e.target)) closeMenu();});
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer = new IntersectionObserver(entries => entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible'); observer.unobserve(e.target);}}),{threshold:0.08});
  document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('animate');observer.observe(el);});
}
