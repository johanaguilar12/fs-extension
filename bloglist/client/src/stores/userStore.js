import { create } from 'zustand'
import loginService from '../services/login'
import blogService from '../services/blogs'
import { getUser, saveUser, removeUser } from '../services/persistentUser'

const useUserStore = create(set => ({
  user: null,
  actions: {
    initializeUser: () => {
      const saved = getUser()
      if (saved) {
        blogService.setToken(saved.token)
        set({ user: saved })
      }
    },
    loginUser: async credentials => {
      const loggedUser = await loginService.login(credentials)
      saveUser(loggedUser)
      blogService.setToken(loggedUser.token)
      set({ user: loggedUser })
      return loggedUser
    },
    logoutUser: () => {
      removeUser()
      blogService.setToken(null)
      set({ user: null })
    }
  }
}))

export const useUser = () => useUserStore(state => state.user)
export const useUserActions = () => useUserStore(state => state.actions)
