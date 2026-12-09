import service from '../service.mts';

/**
 * The typed Prisma ORM client, from the service's `db` dependency.
 * Call this where the queries run — inside a page, route handler or server
 * action — never at module scope: `next build` imports every route module
 * without the runtime environment.
 */
export function getDb() {
  return service.load().db.client;
}
