
const contactButtons = document.querySelectorAll('[data-contact]');


contactButtons.forEach(function (button) {

  button.addEventListener('click', function () {

    document.getElementById('name').focus({ preventScroll: true });

    document.getElementById('contact').scrollIntoView({ block: 'start' });
  });
});


const questions = document.querySelectorAll('.faq-list details');
questions.forEach(function (question) {

  question.addEventListener('toggle', function () {
    if (question.open) {
      questions.forEach(function (other) {

        if (other !== question) other.open = false;
      });
    }
  });
});


const form = document.getElementById('contact-form');
const statusMessage = document.getElementById('form-status');


form.addEventListener('submit', function (event) {

  event.preventDefault();


  const phone = form.elements.phone.value.trim();


  const digits = phone.replace(/\D/g, '');

  if (!/^[+\d\s()\-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {

    statusMessage.textContent = 'Please enter a valid phone numbr.';

    form.elements.phone.focus();

    return;
  }
  if (!form.elements.name.value.trim() || !form.elements.message.value.trim()) {

    statusMessage.textContent = 'Please enter your name and message.';
    return;
  }
  statusMessage.textContent = 'Form validated. This is a frontend demo no message was sent.';
});
