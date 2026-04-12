const withCredentials = (options = {}) => ({
  credentials: 'include',
  ...options,
});

const apiFetch = (path, options = {}) =>
  fetch(`/api/v1${path}`, withCredentials(options));

const authFetch = (path, options = {}) =>
  fetch(`/auth${path}`, withCredentials(options));

export const getUserRooms = () => apiFetch('/user/rooms');

export const getUserDetails = () => apiFetch('/user/details');

export const listCards = () => apiFetch('/card');

export const sendCard = ({ roomId, card, type, roomTitle }) =>
  apiFetch('/card', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      roomId,
      card,
      type,
      roomTitle,
    }),
  });

export const deleteCard = (messageId) =>
  apiFetch(`/card/${encodeURIComponent(messageId)}`, {
    method: 'DELETE',
  });

export const listImages = () => apiFetch('/images');

export const uploadImage = (formData) =>
  apiFetch('/images', {
    method: 'POST',
    body: formData,
  });

export const switchToBotMode = (botToken) =>
  authFetch(`/bot/${encodeURIComponent(botToken)}`);

export const logout = () => authFetch('/logout');
