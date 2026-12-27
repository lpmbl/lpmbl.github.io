const lang = /^es(-|$)/i.test(new URLSearchParams(location.search).get('lang') || navigator.language) ? 'es' : 'en';
document.documentElement.lang = lang;
const en = lang === 'en';
document.querySelector('nav [lang="'+lang+'"]').setAttribute('aria-current','page');
if (en) {
  document.querySelectorAll('[data-en]').forEach(n => n.textContent = n.dataset.en);
  document.querySelectorAll('[data-alt]').forEach(n => n.alt = n.dataset.alt);
}
document.querySelectorAll('[data-local]').forEach(n => n.href += '?lang=' + lang);