// Phone menu. Without JavaScript the links are always visible.
(function () {
  var header = document.querySelector('.site-header');
  var button = header.querySelector('.menu-button');
  var nav = header.querySelector('.site-nav');

  header.classList.add('has-menu');
  button.hidden = false;

  function setOpen(open) {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  header.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
})();
