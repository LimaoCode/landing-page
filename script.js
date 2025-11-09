// Script: menu mobile, loading skeleton e formulário (validação simples)
document.addEventListener('DOMContentLoaded', function () {
  // Ano automático no rodapé
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Nav toggle (mobile)
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');
  navToggle && navToggle.addEventListener('click', function () {
    var expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', (!expanded).toString());
    mainNav && mainNav.classList.toggle('open');
  });

  // Fechar menu ao clicar em item
  var navLinks = mainNav ? mainNav.querySelectorAll('a') : [];
  navLinks.forEach(function (a) {
    a.addEventListener('click', function () {
      if (mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Simula loading inicial para skeletons
  var body = document.body;
  // pequena intenção: manter skeleton por 900ms e então revelar
  setTimeout(function () {
    body.classList.remove('is-loading');
    body.classList.add('loaded');
    // revelar hero text e CTA (animação suave)
    var heroTitle = document.querySelector('.hero-text h1');
    var heroParas = document.querySelectorAll('.hero-text p');
    var ctas = document.querySelectorAll('.cta-row a');
    heroTitle && (heroTitle.textContent = 'Olá, eu sou Seu Nome');
    heroParas.forEach(function(p, i){
      if (i === 0) p.textContent = 'Desenvolvedor(a) web / Criador(a) de soluções digitais. Ajudo a transformar ideias em experiências interativas.';
    });
    ctas.forEach(function(a){
      a.style.pointerEvents = '';
      a.removeAttribute('aria-hidden');
    });

    var heroImg = document.querySelector('.hero-image img');
    if (heroImg) heroImg.classList.add('revealed');
  }, 900);

  // Formulário: validação simples e simulação de envio com skeleton no envio
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();

      if (!name || !email || !message) {
        status.textContent = 'Por favor, preencha todos os campos.';
        return;
      }
      // validação simples de e-mail
      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email)) {
        status.textContent = 'Por favor, insira um e‑mail válido.';
        return;
      }

      // Mostrar skeleton na seção do cartão de contato enquanto "envia"
      var contactCard = document.querySelector('.contact-card');
      contactCard.classList.add('sending');
      var originalContent = contactCard.innerHTML;
      // Substitui conteúdo por skeleton simples
      contactCard.innerHTML = '<div class="skeleton" style="height:12px;width:50%;margin-bottom:12px;border-radius:8px"></div>'
        + '<div class="skeleton" style="height:10px;width:80%;margin-bottom:8px;border-radius:8px"></div>'
        + '<div class="skeleton" style="height:180px;border-radius:12px"></div>';

      status.textContent = 'Enviando...';

      setTimeout(function () {
        // Simula resposta positiva
        contactCard.classList.remove('sending');
        contactCard.innerHTML = originalContent;
        status.textContent = 'Mensagem enviada com sucesso! Obrigado.';
        form.reset();

        // Garantir que os event listeners do formulário sejam reaplicados ao restaurar o HTML
        reattachFormHandler();
      }, 1200);
    });
  }

  function reattachFormHandler() {
    // Re-bind form submit handler após restaurar o innerHTML do card
    form = document.getElementById('contact-form');
    status = document.getElementById('form-status');
    if (!form) return;
    // remove any existing handlers by cloning
    var newForm = form.cloneNode(true);
    form.parentNode.replaceChild(newForm, form);
    form = document.getElementById('contact-form');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();

      if (!name || !email || !message) {
        status.textContent = 'Por favor, preencha todos os campos.';
        return;
      }
      var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email)) {
        status.textContent = 'Por favor, insira um e‑mail válido.';
        return;
      }

      // pequena simulação
      status.textContent = 'Enviando...';
      setTimeout(function () {
        status.textContent = 'Mensagem enviada com sucesso! Obrigado.';
        form.reset();
      }, 900);
    });
  }
});
