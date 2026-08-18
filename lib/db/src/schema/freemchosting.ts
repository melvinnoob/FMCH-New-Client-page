import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const userRoleEnum = pgEnum("freemchosting_user_role", ["user", "admin"]);
export const serverStatusEnum = pgEnum("freemchosting_server_status", [
  "provisioning",
  "running",
  "suspended",
  "offline",
  "error",
]);

export const freemchostingUsersTable = pgTable(
  "freemchosting_users",
  {
    id: serial("id").primaryKey(),
    username: text("username").notNull(),
    email: text("email").notNull(),
    passwordHash: text("password_hash").notNull(),
    role: userRoleEnum("role").notNull().default("user"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
  },
  (table) => ({
    usernameIdx: uniqueIndex("freemchosting_users_username_idx").on(table.username),
    emailIdx: uniqueIndex("freemchosting_users_email_idx").on(table.email),
  }),
);

export const freemchostingSessionsTable = pgTable("freemchosting_sessions", {
  id: text("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => freemchostingUsersTable.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const freemchostingServersTable = pgTable(
  "freemchosting_servers",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull().references(() => freemchostingUsersTable.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    version: text("version").notNull(),
    status: serverStatusEnum("status").notNull().default("provisioning"),
    panelId: integer("panel_id"),
    identifier: text("identifier"),
    panelUrl: text("panel_url"),
    memory: integer("memory").notNull().default(2048),
    disk: integer("disk").notNull().default(10240),
    cpu: integer("cpu").notNull().default(100),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
  },
  (table) => ({
    oneServerPerUserIdx: uniqueIndex("freemchosting_servers_user_id_idx").on(table.userId),
  }),
);

export const freemchostingSettingsTable = pgTable("freemchosting_settings", {
  id: serial("id").primaryKey(),
  baseUrl: text("base_url").notNull().default(""),
  apiKeyCiphertext: text("api_key_ciphertext"),
  defaultEgg: integer("default_egg").notNull().default(1),
  defaultDockerImage: text("default_docker_image").notNull().default("ghcr.io/pterodactyl/yolks:java_17"),
  defaultStartup: text("default_startup").notNull().default("java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar server.jar"),
  defaultAllocation: integer("default_allocation").notNull().default(15),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertFreemchostingUserSchema = createInsertSchema(freemchostingUsersTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const insertFreemchostingServerSchema = createInsertSchema(freemchostingServersTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export const insertFreemchostingSettingsSchema = createInsertSchema(freemchostingSettingsTable).omit({
  id: true,
  updatedAt: true,
});

export type FreemchostingUser = typeof freemchostingUsersTable.$inferSelect;
export type FreemchostingSession = typeof freemchostingSessionsTable.$inferSelect;
export type FreemchostingServer = typeof freemchostingServersTable.$inferSelect;
export type FreemchostingSettings = typeof freemchostingSettingsTable.$inferSelect;
export type InsertFreemchostingUser = z.infer<typeof insertFreemchostingUserSchema>;
export type InsertFreemchostingServer = z.infer<typeof insertFreemchostingServerSchema>;