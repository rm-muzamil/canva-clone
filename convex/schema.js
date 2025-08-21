import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    picture: v.string(),
    subscriptionId: v.optional(v.string()),
  }),
  designs: defineSchema({
    name: v.string(),
    width: v.string(),
    height: v.string(),
    jsonTemplate: v.optional(v.string()),
    imagePreview: v.optional(v.string()),
    uid: v.id("users"),
  }),
});
