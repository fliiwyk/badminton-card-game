import { sqliteTable, text, integer, index } from 'drizzle-orm/sqlite-core'

export const matches = sqliteTable(
  'matches',
  {
    code: text('code').primaryKey(),
    host: text('host').notNull(),
    guest: text('guest'),
    hostKey: text('host_key').notNull().unique(),
    guestKey: text('guest_key'),
    hidden: integer('hidden').notNull(),
    goal: integer('goal').notNull(),
    updated: integer('updated').notNull(),
    status: text('status').notNull(),
    revision: integer('revision').notNull(),
    ready: integer('ready').notNull(),
    hostSeen: integer('host_seen').notNull().default(0),
    guestSeen: integer('guest_seen').notNull().default(0),
    messages: text('messages').notNull().default('[]'),
    data: text('data').notNull(),
  },
  (t) => [index('match_list').on(t.hidden, t.status, t.updated), index('match_age').on(t.updated)],
)
