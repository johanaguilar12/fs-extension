import { create } from 'zustand'
import blogService from '../services/blogs'

const useBlogStore = create(set => ({
  blogs: [],
  loaded: false,
  actions: {
    initializeBlogs: async () => {
      const blogs = await blogService.getAll()
      set({ blogs, loaded: true })
    },
    createBlog: async blogObject => {
      const returnedBlog = await blogService.create(blogObject)
      set(state => ({ blogs: state.blogs.concat(returnedBlog) }))
      return returnedBlog
    }
  }
}))

export const useBlogs = () => useBlogStore(state => state.blogs)
export const useBlogsLoaded = () => useBlogStore(state => state.loaded)
export const useBlogActions = () => useBlogStore(state => state.actions)
