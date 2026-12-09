import 'dotenv/config';
import { definePrismaConfig } from 'prisma/config';
import { defineConfig as ormConfig, postgres18, postgresDriver } from '@prisma/orm-postgres/config';
import { defineConfig as composerConfig } from '@prisma/composer/config';
import { prismaCloud, prismaState } from '@prisma/composer-prisma-cloud/control';
import { nextjsBuild } from '@prisma/composer/nextjs/control';

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./src/prisma/contract.prisma",
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
  }),
  composer: composerConfig({
    entry: './module.mjs',
    extensions: [prismaCloud(), nextjsBuild()],
    state: prismaState(),
  }),
});
