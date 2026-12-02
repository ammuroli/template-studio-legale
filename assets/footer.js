/* Footer condiviso — Studio Legale Esempio.
   Unico punto di verità del footer: ogni pagina contiene solo
   <footer id="site-footer"></footer> e include questo script.
   Il markup e la spaziatura vivono qui, così il footer non va
   riprodotto/manutenuto pagina per pagina.
   Il layout usa CSS dedicato (namespace .sf-) per non dipendere da
   classi Tailwind assenti nella build compilata statica. */
(function () {
  const CSS =
    ".sf-row{display:flex;flex-direction:column;gap:2.5rem}" +
    "@media(min-width:768px){.sf-row{flex-direction:row;gap:5rem}.sf-cols{margin-left:auto}}" + /* colonne spinte a dx */
    ".sf-brand{flex:0 0 auto;max-width:280px}" +
    ".sf-cols{flex:0 0 auto;display:grid;grid-template-columns:repeat(2,auto);gap:2em 3rem}"; /* spazio tra colonne */

  function col(title, links) {
    const items = links.map(function (l) {
      return '<li><a class="font-body-md text-body-md text-tertiary-fixed-dim opacity-80 hover:text-surface-bright transition-opacity duration-200" href="' + l[1] + '"' + (l[2] ? ' ' + l[2] : '') + '>' + l[0] + '</a></li>';
    }).join('');
    return '<div><h4 class="font-title-lg text-title-lg text-surface-container-lowest mb-4">' + title + '</h4><ul class="flex flex-col gap-2">' + items + '</ul></div>';
  }

  const HTML =
    '<footer class="bg-tertiary w-full">' +
      '<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">' +
        '<div class="sf-row">' +
          '<div class="sf-brand">' +
            '<img class="w-full max-w-[264px] mb-4" src="assets/logo-footer.svg" alt="Studio Legale Esempio" width="2262" height="464"/>' +
            '<p class="font-body-md text-body-md text-tertiary-fixed-dim opacity-80">© 2026 Studio Legale <br/> P.IVA 00000000000.<br/>Tutti i diritti riservati.</p>' +
          '</div>' +
          '<div class="sf-cols">' +
            col('Studio', [['Chi Siamo', 'chi-siamo.html'], ['I Professionisti', 'professionisti.html'], ['Contatti', 'contatti.html']]) +
            col('Legale', [['Privacy Policy', 'privacy-policy.html'], ['Cookie Policy', 'cookie-policy.html'], ['Preferenze Cookie', 'cookie-policy.html']]) +
          '</div>' +
        '</div>' +
      '</div>' +
    '</footer>';

  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const slot = document.getElementById('site-footer') || document.querySelector('footer');
  if (slot) { slot.outerHTML = HTML; }
  else { document.body.insertAdjacentHTML('beforeend', HTML); }
})();
