(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const successEl = document.getElementById('formSuccess');
  const isZh = document.documentElement.lang.toLowerCase().startsWith('zh');
  const errorMessage = isZh
    ? '留言未能发送，请稍后重试，或直接电邮至 xiangyawen0628@gmail.com。'
    : 'Your message could not be sent. Please try again or email xiangyawen0628@gmail.com.';

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const data = new FormData(form);
    btn.disabled = true;

    fetch('https://formspree.io/f/xykqergr', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' }
    }).then(function (response) {
      if (response.ok) {
        successEl.hidden = false;
        successEl.classList.add('show');
        form.reset();
      } else {
        alert(errorMessage);
      }
    }).catch(function () {
      alert(errorMessage);
    }).finally(function () {
      btn.disabled = false;
    });
  });
})();
