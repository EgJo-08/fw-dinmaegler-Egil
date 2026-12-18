export const AUTH_CHANGE_EVENT = "auth-change";

export function subscribeToAuthChanges(callback) {
  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  return () => window.removeEventListener(AUTH_CHANGE_EVENT, callback);
}

export function getAuthToken() {
  return sessionStorage.getItem("authToken");
}

export function getServerAuthToken() {
  return null;
}

export function getIsLoggedIn() {
  return Boolean(getAuthToken());
}

export function getServerIsLoggedIn() {
  return false;
}

export function notifyAuthChange() {
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}
