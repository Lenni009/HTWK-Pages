import { db } from './db';
import { users } from './schema';

// store user id and name abbreviation
export async function storeUser(userId: string) {
  const userObj = { userId };
  await db.insert(users).values(userObj).onConflictDoNothing();
}
