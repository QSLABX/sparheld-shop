(function(){
  if (localStorage.getItem('sparheld_dsgvo_ok') === '1') return;
  var bar = document.createElement('div');
  bar.className = 'dsgvo-banner';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Datenschutzhinweis');
  bar.innerHTML = '<span><strong>Datenschutz:</strong> Sparheld.shop nutzt derzeit keine Analyse- oder Werbe-Tracker. Beim Klick auf externe Anbieter- oder Partnerlinks gelten die Datenschutzregeln des jeweiligen Anbieters. Details in der <a href="/datenschutz.html">Datenschutzerklärung</a>.</span><button type="button" class="dsgvo-btn">Hinweis schließen</button>';
  bar.querySelector('button').addEventListener('click', function(){
    localStorage.setItem('sparheld_dsgvo_ok', '1');
    bar.remove();
  });
  document.body.appendChild(bar);
})();
