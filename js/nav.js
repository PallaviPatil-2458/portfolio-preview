(function () {
  var nav = document.querySelector('.nav');
  var burger = document.querySelector('.nav__burger');
  if (!nav || !burger) return;
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.textContent = open ? '✕' : '☰';
    burger.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('.nav__link, .nav__btn-gradient').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open');
      burger.textContent = '☰';
    });
  });
})();
