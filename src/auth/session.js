import { demoAccount } from "../data/demoAccount";

// Demo only: this keeps visitors on the login page first, it does not protect data
const KEY = "university-dashboard:signed-in";

export const isSignedIn = () => localStorage.getItem(KEY) === "true";

export const signIn = (email, password) => {
  const isValid =
    email.trim().toLowerCase() === demoAccount.email &&
    password === demoAccount.password;
  if (isValid) localStorage.setItem(KEY, "true");
  return isValid;
};

export const signOut = () => localStorage.removeItem(KEY);
