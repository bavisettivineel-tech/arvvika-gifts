/**
 * Simple admin auth helpers using localStorage.
 * In production, replace with Supabase session checks.
 */

const ADMIN_KEY = "kcg_admin_auth";
const ADMIN_EMAIL = "customgifts@gmail.com";
const ADMIN_PASSWORD = "Customgifts56@";

export function adminLogin(email: string, password: string): boolean {
  if (
    email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
    password === ADMIN_PASSWORD
  ) {
    localStorage.setItem(ADMIN_KEY, JSON.stringify({ loggedIn: true, email }));
    return true;
  }
  return false;
}

export function adminLogout() {
  localStorage.removeItem(ADMIN_KEY);
}

export function isAdminLoggedIn(): boolean {
  try {
    const raw = localStorage.getItem(ADMIN_KEY);
    if (!raw) return false;
    return JSON.parse(raw)?.loggedIn === true;
  } catch {
    return false;
  }
}
