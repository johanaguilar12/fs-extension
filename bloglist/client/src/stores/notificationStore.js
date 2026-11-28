import { create } from 'zustand'

let timeoutId = null

const useNotificationStore = create(set => ({
  notification: null,
  actions: {
    notify: (message, type = 'success', seconds = 5) => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }

      set({ notification: { message, type } })
      timeoutId = setTimeout(() => {
        set({ notification: null })
        timeoutId = null
      }, seconds * 1000)
    }
  }
}))

export const useNotification = () => useNotificationStore(state => state.notification)

export const useNotificationActions = () => useNotificationStore(state => state.actions)
