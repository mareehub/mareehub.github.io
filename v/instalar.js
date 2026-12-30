// "Instalar o app" na página pública (D404): abre a instalação do navegador; quando ele não oferece, mostra o passo a passo.
(function () {
  var TEXTOS = {
    'pt-BR': { titulo: 'Instalar o Habguest', ios: 'No iPhone ou iPad: toque em Compartilhar (o quadrado com a seta) e depois em "Adicionar à Tela de Início".', android: 'Toque no menu do navegador (⋮) e depois em "Instalar app" ou "Adicionar à tela inicial".', computador: 'No Chrome ou Edge: clique no ícone de instalar na barra de endereço, ou no menu (⋮) procure "Instalar". No Safari do Mac: Arquivo e depois "Adicionar ao Dock".' },
    en: { titulo: 'Install Habguest', ios: 'On iPhone or iPad: tap Share (the square with the arrow), then "Add to Home Screen".', android: 'Open the browser menu (⋮), then tap "Install app" or "Add to Home screen".', computador: 'In Chrome or Edge: click the install icon in the address bar, or look for "Install" in the (⋮) menu. In Safari on Mac: File, then "Add to Dock".' },
    es: { titulo: 'Instalar Habguest', ios: 'En iPhone o iPad: toca Compartir (el cuadrado con la flecha) y luego "Añadir a pantalla de inicio".', android: 'Abre el menú del navegador (⋮) y toca "Instalar aplicación" o "Añadir a pantalla principal".', computador: 'En Chrome o Edge: haz clic en el icono de instalar en la barra de direcciones, o busca "Instalar" en el menú (⋮). En Safari de Mac: Archivo y luego "Añadir al Dock".' }
  };
  var pedido = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); pedido = e; });

  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-instalar]');
    if (!link) return;
    if (pedido) { e.preventDefault(); pedido.prompt(); pedido = null; return; }
    var janela = document.getElementById('instalarJanela');
    if (!janela || !janela.showModal) return; // navegador antigo: o link leva ao sistema, que explica.
    e.preventDefault();
    var t = TEXTOS[document.documentElement.lang] || TEXTOS['pt-BR'];
    var agente = navigator.userAgent;
    var ios = /iPhone|iPad|iPod/.test(agente) || (/Macintosh/.test(agente) && navigator.maxTouchPoints > 1);
    document.getElementById('instalarTitulo').textContent = t.titulo;
    document.getElementById('instalarPassos').textContent = ios ? t.ios : /Android/.test(agente) ? t.android : t.computador;
    janela.showModal();
  });
})();
