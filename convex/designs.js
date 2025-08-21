import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const createNewDesign = mutation({
  args: {
    name: v.string(),
    width: v.string(),
    height: v.string(),
    uid: v.id("users"),
  },
  handler: async (ctx, args) => {
    const result = await ctx.db.insert("designs", {
      name: args.name,
      width: args.width,
      height: args.height,
      uid: args.uid,
    });

    return result;
  },
});
