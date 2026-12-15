// Mobile menu: the button shows and hides the menu list
var btn = document.getElementById('menu-btn');
var menu = document.getElementById('menu');
if (btn && menu) {
  btn.addEventListener('click', function () {
    menu.classList.toggle('open');
  });
}

// Contact form validation
var form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    var fields = ['name', 'email', 'subject', 'message'];
    fields.forEach(function (id) {
      var input = document.getElementById(id);
      var err = document.getElementById(id + '-error');
      err.textContent = '';
      if (input.value.trim() === '') {
        err.textContent = 'This field is required';
        ok = false;
      } else if (id === 'email' && input.value.indexOf('@') === -1) {
        err.textContent = 'Please enter a valid email address';
        ok = false;
      }
    });
    if (ok) {
      document.getElementById('form-msg').textContent = 'Thank you! Your message was sent.';
      form.reset();
    }
  });
}
