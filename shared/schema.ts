import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Content table for educational materials
export const content = pgTable("content", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  type: text("type").notNull(), // video, pdf, document, presentation
  category: text("category"),
  subject: text("subject").notNull(),
  grade: text("grade").notNull(),
  chapter: text("chapter"),
  class: text("class"),
  teacher: text("teacher"),
  filePath: text("file_path"),
  youtubeUrl: text("youtube_url"),
  accessLevel: text("access_level").default("public"), // public, restricted
  tags: text("tags").array(),
  views: integer("views").default(0),
  downloads: integer("downloads").default(0),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`),
});

export const insertContentSchema = createInsertSchema(content);
export type InsertContent = z.infer<typeof insertContentSchema>;
export type Content = typeof content.$inferSelect;
