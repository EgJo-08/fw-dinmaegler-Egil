import { apiBaseUrl } from "./homes";

async function requestFavorites(path, token, { method = "GET", signal } = {}) {
  if (!token) {
    throw new Error("Log ind for at administrere dine favoritter.");
  }

  const response = await fetch(`${apiBaseUrl}/favorites${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    signal,
  });
  const responseText = await response.text();
  let responseData = null;

  if (responseText) {
    try {
      responseData = JSON.parse(responseText);
    } catch {
      responseData = responseText;
    }
  }

  if (!response.ok) {
    const message =
      typeof responseData === "string"
        ? responseData
        : responseData?.message || responseData?.error;
    throw new Error(message || "Favoritterne kunne ikke opdateres.");
  }

  return responseData;
}

export async function getFavorites(token, signal) {
  const response = await requestFavorites("", token, { signal });

  if (!Array.isArray(response?.data)) {
    throw new Error("Favoritlisten har et ugyldigt format.");
  }

  return response.data;
}

export function addFavorite(homeId, token) {
  return requestFavorites(`/add/${encodeURIComponent(homeId)}`, token, {
    method: "POST",
  });
}

export function removeFavorite(homeId, token) {
  return requestFavorites(`/remove/${encodeURIComponent(homeId)}`, token, {
    method: "DELETE",
  });
}

export function getFavoriteHomeId(favorite) {
  if (typeof favorite === "string") {
    return favorite;
  }

  const id =
    favorite?.homeId ??
    favorite?.home?.id ??
    favorite?.home?._id ??
    favorite?.id;

  return id === undefined || id === null ? null : String(id);
}

export function getFavoriteHomeRecord(favorite) {
  return favorite?.home && typeof favorite.home === "object"
    ? favorite.home
    : favorite;
}
