import { useState } from 'react'

// Small toast used application-wide (rendered once in App.jsx).
export default function Notification({ message, type = 'info', onClose }) {
  if (!message) return null
  return (
    <div className={`notification notification-${type}`} role="status">
      <span>{message}</span>
      <button type="button" aria-label="Dismiss notification" onClick={onClose}>×</button>
    </div>
  )
}

// Hook so any component can raise a notification through context.
export function useNotification(setNotice) {
  return {
    notify: (message, type = 'info') => setNotice({ message, type, id: Date.now() }),
    clear: () => setNotice(null),
  }
}
