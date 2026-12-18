export const apiBaseUrl = "https://dinmaegler.up.railway.app";
export const homesApiUrl = `${apiBaseUrl}/homes`;

export function getHomeImageUrl(path) {
  if (typeof path !== "string" || !path.startsWith("/")) {
    return null;
  }

  return `${apiBaseUrl}/file-bucket${path}`;
}
