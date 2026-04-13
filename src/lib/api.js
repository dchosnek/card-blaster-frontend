// In development, requests should go through the Vite proxy at the site root.
// In production, the app may be deployed under /cardblaster, so backend calls
// need that base path prepended.
const withBasePath = (path) => {
  if (import.meta.env.DEV) {
    return path;
  }

  const basePath = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL.slice(0, -1)
    : import.meta.env.BASE_URL;

  return `${basePath}${path}`;
};

// Card Blaster relies on a backend session, so API requests always include
// browser credentials.
const withCredentials = (options = {}) => ({
  credentials: 'include',
  ...options,
});

// Call a backend API route under /api/v1.
const apiFetch = (path, options = {}) =>
  fetch(withBasePath(`/api/v1${path}`), withCredentials(options));

// Call a backend auth route under /auth.
const authFetch = (path, options = {}) =>
  fetch(withBasePath(`/auth${path}`), withCredentials(options));

// Build the login URL used when the user explicitly starts the auth flow.
export const getAuthLoginUrl = () =>
  import.meta.env.DEV
    ? 'http://localhost:3000/auth/login'
    : withBasePath('/auth/login');

// Fetch the authenticated user's Webex room list.
export const getUserRooms = () => apiFetch('/user/rooms');

// Fetch session-backed user details for the initial app load.
export const getUserDetails = () => apiFetch('/user/details');

// Fetch recent card activity, including sends and deletes.
export const listCards = () => apiFetch('/card');

// Send one Adaptive Card payload to the backend for delivery.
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

// Delete a previously sent card by posting its message identifier to the backend.
export const deleteCard = (messageId) =>
  apiFetch('/card/delete', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id: messageId,
    }),
  });

// Fetch the list of previously uploaded image assets.
export const listImages = () => apiFetch('/images');

// Convert the public S3 image URL into the backend's image identifier by
// stripping the filename extension from the object key.
const getImageIdFromLink = (imageLink) => {
  const pathname = new URL(imageLink).pathname;
  const filename = pathname.split('/').pop() || '';

  return filename.replace(/\.[^.]+$/, '');
};

// Delete a previously uploaded image by posting its identifier to the backend.
export const deleteImage = (imageLink) =>
  apiFetch('/images/delete', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id: getImageIdFromLink(imageLink),
    }),
  });

// Upload an image and let the backend return a public URL for reuse in cards.
export const uploadImage = (formData) =>
  apiFetch('/images', {
    method: 'POST',
    body: formData,
  });

// Switch the active sending identity from the user to a supplied bot token.
export const switchToBotMode = (botToken) =>
  authFetch(`/bot/${encodeURIComponent(botToken)}`);

// End the current browser session with the backend.
export const logout = () => authFetch('/logout');
