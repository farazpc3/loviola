#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/4ddf02a1217abf504e8f9b3267c7d8dfae9d0e0d1c99ed04bbccbda478e42a54/contract';
import endContract from '../../snapshots/4ddf02a1217abf504e8f9b3267c7d8dfae9d0e0d1c99ed04bbccbda478e42a54/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/baf53ca28f942896a625f1f7d335591424b1fd594ed02a8fe765066caaa75251/contract';
import startContract from '../../snapshots/baf53ca28f942896a625f1f7d335591424b1fd594ed02a8fe765066caaa75251/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'Product',
        column: col('details', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
