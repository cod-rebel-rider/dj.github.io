/* ==========================================================================
   COD REBEL DJ · comportamento mínimo
   Só o que HTML/CSS não resolvem: menu no celular e entrada discreta de
   elementos. Sem dependências. Se este arquivo não carregar, o site continua
   legível e navegável (o menu fica aberto por padrão).
   ========================================================================== */
(function () {
  'use strict';

  /* --- menu mobile (disclosure) ------------------------------------------ */
  var toggle = document.querySelector('[data-nav-toggle]');
  var panel = document.getElementById('menu');

  function closeMenu() {
    if (!toggle || !panel) return;
    toggle.setAttribute('aria-expanded', 'false');
    panel.removeAttribute('data-open');
  }

  if (toggle && panel) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      if (open) {
        closeMenu();
      } else {
        toggle.setAttribute('aria-expanded', 'true');
        panel.setAttribute('data-open', '');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        toggle.focus();
      }
    });

    /* fecha ao navegar ou ao voltar para o desktop */
    panel.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) closeMenu();
    });
  }

  /* --- agenda: esconde datas que já passaram ------------------------------
     A lista é gerada a partir de docs/shows.md. Se ninguém rodar o gerador
     depois de um show, a data vencida some sozinha no navegador. */
  var today = new Date();
  var iso = today.getFullYear() + '-' +
    ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
  var agendas = document.querySelectorAll('[data-agenda]');
  for (var a = 0; a < agendas.length; a++) {
    var items = agendas[a].querySelectorAll('[data-date]');
    var left = 0;
    for (var d = 0; d < items.length; d++) {
      if (items[d].getAttribute('data-date') < iso) items[d].hidden = true;
      else left++;
    }
    var empty = agendas[a].parentNode.querySelector('[data-agenda-empty]');
    if (!left && empty) { empty.hidden = false; agendas[a].hidden = true; }
  }

  /* --- entrada discreta de elementos ------------------------------------- */
  var targets = document.querySelectorAll('[data-reveal]');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!targets.length) return;

  if (reduced || !('IntersectionObserver' in window)) {
    for (var i = 0; i < targets.length; i++) targets[i].setAttribute('data-revealed', '');
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.setAttribute('data-revealed', '');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  for (var j = 0; j < targets.length; j++) {
    targets[j].setAttribute('data-reveal-pending', '');
    observer.observe(targets[j]);
  }
})();
