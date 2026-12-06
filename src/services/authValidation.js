const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return emailPattern.test(email.trim());
}

export function validateRegistration({ name, email, phone, password, confirmPassword, terms }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your full name.";
  if (!email.trim()) errors.email = "Enter your email address.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";

  const phoneDigits = phone.replace(/\D/g, "");
  if (!phone.trim()) errors.phone = "Enter your phone number.";
  else if (!/^\+?[0-9\s()-]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Enter a valid phone number with 7 to 15 digits.";
  }

  if (!password) errors.password = "Create a password.";
  else if (
    password.length < 8 ||
    !/[A-Z]/.test(password) ||
    !/[0-9]/.test(password) ||
    !/[^A-Za-z0-9]/.test(password)
  ) {
    errors.password =
      "Use at least 8 characters, including an uppercase letter, a number and a special character.";
  }
  if (!confirmPassword) errors.confirmPassword = "Confirm your password.";
  else if (confirmPassword !== password) {
    errors.confirmPassword = "Your passwords do not match.";
  }
  if (!terms) errors.terms = "Please agree to continue.";
  return errors;
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = "Enter your email address.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Enter your password.";
  return errors;
}
