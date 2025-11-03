import { v } from 'convex/values'
import { mutation, query } from './_generated/server'

export const sendMessage = mutation({
  args: {
    user: v.string(),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    console.log("this typescript function is runnning on the server")
    const message = {
      user: args.user,
      body: args.body,
    }
    await ctx.db.insert('messages', message)
  }
})

export const getMessages = query({
  handler: async (ctx) => {
    const messages =  await ctx.db.query('messages').take(50)
    return messages.reverse()

  }
})