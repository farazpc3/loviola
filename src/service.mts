import { compute } from '@prisma/composer-prisma-cloud';
import nextjsBuild from '@prisma/composer/nextjs';
import { dataContract, postgres } from '@prisma/composer-prisma-cloud/orm';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './prisma/contract.d.js';
import contractJson from './prisma/contract.json' with { type: 'json' };

/** The shop's database contract, emitted from `src/prisma/contract.prisma` by `prisma contract emit`. */
export const catalogData = dataContract(
  contractFromJson<Contract>(contractJson),
);

const web = compute({
  name: 'web',
  deps: { db: postgres(catalogData) },
  build: nextjsBuild({ module: import.meta.url, appDir: '..' }),
});

export default web;
