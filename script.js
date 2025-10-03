
const form = document.querySelector('.signup-form');
const firstName = document.getElementById('firstname');
const lastName = document.getElementById('lastname');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm-password');
const checkbox = document.getElementById('chkbox');


function ensureErrorEl(input, id, defaultMsg) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('div');
    el.id = id;
    el.className = 'error-msg';
    el.textContent = defaultMsg || '';
    input.parentNode.insertBefore(el, input.nextSibling); 
  }
  return el;
}

const firstNameError = ensureErrorEl(firstName, 'firstNameError', 'First name must be at least 3 characters');
const lastNameError  = ensureErrorEl(lastName,  'lastNameError',  'Last name must be at least 3 characters');
const emailError     = ensureErrorEl(email,     'emailError',     'Please enter a valid email address');
const passwordError  = ensureErrorEl(password,  'passwordError',  'Password must be 8+ chars, include UPPER, number & special char');
const confirmError   = ensureErrorEl(confirmPassword, 'confirmError', 'Passwords do not match');

const passwordHint = document.getElementById('passwordHint');


const patterns = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  password: /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
};

function showError(input, errorEl) {
  errorEl.classList.add('show');
  input.classList.add('invalid');
  input.classList.remove('valid');
}
function hideError(input, errorEl) {
  errorEl.classList.remove('show');
  input.classList.remove('invalid');
  input.classList.add('valid');
}


const touched = {};
['firstname','lastname','email','password','confirm-password'].forEach(id => { touched[id] = false; });

firstName.addEventListener('input', () => {
  touched[firstName.id] = true;
  if (firstName.value.trim().length < 3) showError(firstName, firstNameError);
  else hideError(firstName, firstNameError);
});
firstName.addEventListener('blur', () => {
  touched[firstName.id] = true;
  if (firstName.value.trim().length < 3) showError(firstName, firstNameError);
});


lastName.addEventListener('input', () => {
  touched[lastName.id] = true;
  if (lastName.value.trim().length < 2) showError(lastName, lastNameError);
  else hideError(lastName, lastNameError);
});
lastName.addEventListener('blur', () => {
  touched[lastName.id] = true;
  if (lastName.value.trim().length < 2) showError(lastName, lastNameError);
});


email.addEventListener('input', () => {
  touched[email.id] = true;
  if (!patterns.email.test(email.value.trim())) showError(email, emailError);
  else hideError(email, emailError);
});
email.addEventListener('blur', () => {
  touched[email.id] = true;
  if (!patterns.email.test(email.value.trim())) showError(email, emailError);
});


password.addEventListener('focus', () => passwordError.classList.add('visible'));
password.addEventListener('input', () => {
  passwordError.classList.add('visible');
  touched[password.id] = true;

  if (!patterns.password.test(password.value)) showError(password, passwordError);
  else hideError(password, passwordError);

 
  if (confirmPassword.value.length > 0) {
    if (confirmPassword.value !== password.value) showError(confirmPassword, confirmError);
    else hideError(confirmPassword, confirmError);
  }
});
password.addEventListener('blur', () => {
  if (password.value.trim() === "") passwordError.classList.remove('visible');
});


confirmPassword.addEventListener('input', () => {
  touched[confirmPassword.id] = true;
  if (confirmPassword.value !== password.value || confirmPassword.value === '') showError(confirmPassword, confirmError);
  else hideError(confirmPassword, confirmError);
});


document.querySelectorAll(".password-group i").forEach((eyeIcon) => {
  eyeIcon.addEventListener("click", function () {
    const input = this.parentElement.querySelector('input');
    if (!input) return;
    if (input.type === "password") {
      input.type = "text";
      this.classList.remove("fa-eye");
      this.classList.add("fa-eye-slash");
    } else {
      input.type = "password";
      this.classList.remove("fa-eye-slash");
      this.classList.add("fa-eye");
    }
  });
});


form.addEventListener('submit', function (e) {
  e.preventDefault();

 
  if (firstName.value.trim().length < 3) showError(firstName, firstNameError);
  if (lastName.value.trim().length < 3) showError(lastName, lastNameError);
  if (!patterns.email.test(email.value.trim())) showError(email, emailError);
  if (!patterns.password.test(password.value)) showError(password, passwordError);
  if (confirmPassword.value !== password.value || confirmPassword.value === '') showError(confirmPassword, confirmError);

  if (!checkbox.checked) {
    alert("You must accept the Terms and Conditions.");
    return;
  }

 
  const anyError = document.querySelectorAll('.error-msg.show').length > 0;
  if (anyError) {
    const firstInvalid = document.querySelector('.invalid');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

 
  alert("Sign Up successfully!");
  form.reset();


  document.querySelectorAll('.valid, .invalid').forEach(el => el.classList.remove('valid','invalid'));
  document.querySelectorAll('.error-msg').forEach(el => el.classList.remove('show'));
  passwordHint.classList.remove('visible');
});
