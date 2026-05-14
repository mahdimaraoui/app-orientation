interface UserData {
  fullName?: string;
  email?: string;
  password?: string;
}

export const validateUserData = (data: UserData): string | null => {
  const { fullName, email, password } = data;

  // Validate fullName
  if (fullName && (fullName.length < 2 || fullName.length > 50)) {
    return 'Le nom complet doit contenir entre 2 et 50 caractères';
  }

  // Validate email
  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return 'L\'adresse email n\'est pas valide';
    }
  }

  // Validate password
  if (password && password.length < 6) {
    return 'Le mot de passe doit contenir au moins 6 caractères';
  }

  return null;
}; 