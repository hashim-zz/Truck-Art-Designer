const form = document.getElementById('contactForm');
const successMessage = document.getElementById('formSuccess');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    event.stopPropagation();
    form.classList.add('was-validated');
  } else {  
    successMessage.classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');

    setTimeout(() => {
      successMessage.classList.add('d-none');
    }, 5000);
  }
});