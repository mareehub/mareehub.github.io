// Página /instalar (D409): o botão "Baixar" abre a instalação do navegador. Quando ele não oferece (iPhone, Safari,
// janela anônima, já instalado), destaca os passos do aparelho e explica em uma linha, sem janela por cima.
(function () {
  var TEXTOS = {
    'pt-BR': { outro: 'Abra habguest.com.br/instalar no aparelho em que quer instalar.', passos: 'Siga os três passos destacados.', semPedido: 'O navegador não abriu a instalação. Se o Habguest já está instalado, abra pelo ícone. Janela anônima não instala: use uma janela normal.', pronto: 'Instalado. Abra o Habguest pelo ícone.' },
    en: { outro: 'Open habguest.com.br/instalar on the device where you want it.', passos: 'Follow the three highlighted steps.', semPedido: 'The browser did not offer the installation. If Habguest is already installed, open it from its icon. Private windows cannot install: use a normal window.', pronto: 'Installed. Open Habguest from its icon.' },
    es: { outro: 'Abre habguest.com.br/instalar en el aparato donde quieres instalarlo.', passos: 'Sigue los tres pasos destacados.', semPedido: 'El navegador no abrió la instalación. Si Habguest ya está instalado, ábrelo por el ícono. La ventana de incógnito no instala: usa una ventana normal.', pronto: 'Instalado. Abre Habguest por el ícono.' }
  };
  var texto = function () { return TEXTOS[document.documentElement.lang] || TEXTOS['pt-BR']; };
  var aviso = function (chave) { var el = document.getElementById('baixarAviso'); if (el) el.textContent = texto()[chave]; };
  var pedido = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); pedido = e; });
  window.addEventListener('appinstalled', function () { pedido = null; aviso('pronto'); });

  var agente = navigator.userAgent;
  var meu = /iPhone|iPad|iPod/.test(agente) || (/Macintosh/.test(agente) && navigator.maxTouchPoints > 1) ? 'ios'
    : /Android/.test(agente) ? 'android' : /Windows/.test(agente) ? 'windows' : /Macintosh/.test(agente) ? 'mac' : '';
  // O aparelho de quem está vendo vem primeiro e destacado.
  var meuCartao = document.querySelector('.baixar-cartao[data-so="' + meu + '"]');
  if (meuCartao) { meuCartao.classList.add('meu'); meuCartao.parentNode.insertBefore(meuCartao, meuCartao.parentNode.firstChild); }

  document.addEventListener('click', function (e) {
    var botao = e.target.closest('[data-baixar]');
    if (!botao) return;
    var alvo = botao.getAttribute('data-baixar');
    document.querySelectorAll('.baixar-cartao').forEach(function (c) { c.classList.remove('destaque'); });
    if (alvo !== meu) return aviso('outro');
    if (pedido) { pedido.prompt(); pedido = null; return; }
    botao.closest('.baixar-cartao').classList.add('destaque');
    aviso(meu === 'ios' ? 'passos' : 'semPedido');
  });
})();
