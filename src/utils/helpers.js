// src/utils/helpers.js

// Format date nicely
export const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleDateString() + " " + date.toLocaleTimeString();
};

// Calculate progress (e.g., objects learned)
export const calculateProgress = (total, completed) => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

// Notification helper for daily magic card
export const showNotification = (title, message) => {
  if (!("Notification" in window)) return;
  if (Notification.permission === "granted") {
    new Notification(title, { body: message });
  } else if (Notification.permission !== "denied") {
    Notification.requestPermission().then(permission => {
      if (permission === "granted") new Notification(title, { body: message });
    });
  }
};
