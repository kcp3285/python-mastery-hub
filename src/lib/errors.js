const friendlyMessages = {
  'auth/email-already-in-use': 'An account already uses that email. Try signing in instead.',
  'auth/invalid-credential': 'That email or password does not match.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/popup-closed-by-user': 'Google sign-in was closed before it finished.',
  'auth/popup-blocked': 'Your browser blocked the sign-in window. Allow popups and try again.',
  'auth/too-many-requests': 'Too many attempts. Take a short break and try again.',
  'auth/weak-password': 'Use a password with at least 6 characters.',
}

export const friendlyError = (error) => friendlyMessages[error?.code] || error?.message || 'Something went wrong. Please try again.'
