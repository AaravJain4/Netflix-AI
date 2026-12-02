const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// At least 8 characters, one uppercase, one lowercase and one number.
const PASSWORD_REGEX = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

export const checkValidData = (email, password) => {
  const value = (email || "").trim();

  if (!value) return "Please enter your email address.";
  if (!EMAIL_REGEX.test(value)) return "Please enter a valid email address.";
  if (!password) return "Please enter your password.";
  if (!PASSWORD_REGEX.test(password)) {
    return "Password must be at least 8 characters and include an uppercase letter, a lowercase letter and a number.";
  }
  return null;
};

export const checkValidName = (name) => {
  const value = (name || "").trim();
  if (!value) return "Please enter your name.";
  if (value.length < 2) return "Your name must be at least 2 characters long.";
  return null;
};
