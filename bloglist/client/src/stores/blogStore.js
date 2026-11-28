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
    },
    likeBlog: async blog => {
      const updatedBlogData = {
        user: blog.user?.id || blog.user,
        likes: blog.likes + 1,
        author: blog.author,
        title: blog.title,
        url: blog.url
      }
      const returnedBlog = await blogService.update(blog.id, updatedBlogData)
      const blogWithUser =
        returnedBlog.user && typeof returnedBlog.user === 'object'
          ? returnedBlog
          : { ...returnedBlog, user: blog.user }

      set(state => ({
        blogs: state.blogs.map(b => (b.id !== blog.id ? b : blogWithUser))
      }))
    },
    deleteBlog: async id => {
      await blogService.remove(id)
      set(state => ({
        blogs: state.blogs.filter(b => b.id !== id)
      }))
    },
    commentBlog: async (id, comment) => {
      const returnedBlog = await blogService.addComment(id, comment)
      set(state => ({
        blogs: state.blogs.map(b => (b.id !== id ? b : returnedBlog))
      }))
    }
  }
}))

export const useBlogs = () => useBlogStore(state => state.blogs)
export const useBlogsLoaded = () => useBlogStore(state => state.loaded)
export const useBlogActions = () => useBlogStore(state => state.actions)
