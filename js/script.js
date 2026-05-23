/* script.js - accessible nav toggle and contact form handling */

document.addEventListener('DOMContentLoaded', function(){
  // Nav toggles (one listener supports multiple pages)
  var toggles = document.querySelectorAll('.nav-toggle');
  toggles.forEach(function(btn){
    btn.addEventListener('click', function(){
      var nav = document.getElementById('primary-nav');
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      if(nav){
        nav.classList.toggle('open');
      }
    });
  });

  // Close mobile nav when focus moves outside
  document.addEventListener('click', function(e){
    var nav = document.getElementById('primary-nav');
    if(!nav) return;
    var toggled = nav.classList.contains('open');
    if(toggled && !nav.contains(e.target) && !Array.from(document.querySelectorAll('.nav-toggle')).some(t=>t.contains(e.target))){
      nav.classList.remove('open');
      document.querySelectorAll('.nav-toggle').forEach(t=>t.setAttribute('aria-expanded','false'));
    }
  });

  // Simple accessible form handling
  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();
      var status = document.getElementById('formStatus');

      if(!name || !email || !message){
        status.textContent = 'Please complete all required fields.';
        status.style.color = 'var(--accent)';
        return;
      }

      // Basic email pattern check
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!emailPattern.test(email)){
        status.textContent = 'Please enter a valid email address.';
        status.style.color = 'var(--accent)';
        return;
      }

      // Simulate successful submission
      status.textContent = 'Thanks — your message was sent.';
      form.reset();
    });
  }

});