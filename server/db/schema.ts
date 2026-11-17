import { foreignKey, integer, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { defaultMaxStoragePerUser } from '../../shared/variables/file'; // can't use the #shared import alias here because then the sql migrations cannot be generated
import { sql } from 'drizzle-orm';

// unique user id (`preferred_username` value from JWT, equals their user abbreviation)
export const users = sqliteTable('users', {
  userId: text().primaryKey(),
  uploadLimit: integer().notNull().default(defaultMaxStoragePerUser),
});

// projects, their owner and their size in bytes
export const projects = sqliteTable(
  'projects',
  {
    projectName: text().notNull(),
    userId: text()
      .notNull()
      .references(() => users.userId),
    size: integer().notNull().default(0),
    createdAt: integer()
      .notNull()
      .default(sql`(unixepoch())`),
    updatedAt: integer()
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (t) => [primaryKey({ columns: [t.projectName, t.userId] })],
);

export const apiTokens = sqliteTable(
  'api_tokens',
  {
    tokenId: integer().primaryKey({ autoIncrement: true }),
    tokenHash: text().unique(),
    tokenName: text().notNull(),
    userId: text().notNull(),
    projectName: text().notNull(),
    createdAt: integer()
      .notNull()
      .default(sql`(unixepoch())`),
    expiresAt: integer(),
    lastUsed: integer(),
    isRevoked: integer({ mode: 'boolean' }).notNull().default(false),
  },
  (t) => [
    foreignKey({
      columns: [t.userId, t.projectName],
      foreignColumns: [projects.userId, projects.projectName],
    })
      .onDelete('cascade')
      .onUpdate('cascade'),
  ],
);
