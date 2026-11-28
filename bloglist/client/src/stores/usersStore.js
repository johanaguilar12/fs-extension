import { create } from 'zustand'
import usersService from '../services/users'

const useUsersStore = create(set => ({
  users: [],
  loaded: false,
  actions: {
    initializeUsers: async () => {
      const users = await usersService.getAll()
      set({ users, loaded: true })
    }
  }
}))

export const useUsers = () => useUsersStore(state => state.users)
export const useUsersLoaded = () => useUsersStore(state => state.loaded)
export const useUsersActions = () => useUsersStore(state => state.actions)
