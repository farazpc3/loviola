import { appRoot } from '@prisma/composer';
import { postgres } from '@prisma/composer-prisma-cloud/orm';
import web, { catalogData } from './src/service.mjs';

export default appRoot('2026-11-30T16-11-46-537Z', ({ provision }) => {
  const database = provision(
    postgres({
      name: 'database',
      contract: catalogData,
      config: './prisma.config.ts',
      targetRef: '@contract',
    }),
  );
  provision(web, { deps: { db: database } });
});
