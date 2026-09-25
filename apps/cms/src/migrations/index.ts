import * as migration_20260924_173222_initial from './20260924_173222_initial';
import * as migration_20260925_165257_drop_stat_sources from './20260925_165257_drop_stat_sources';
import * as migration_20260925_184115_add_experience_role from './20260925_184115_add_experience_role';

export const migrations = [
  {
    up: migration_20260924_173222_initial.up,
    down: migration_20260924_173222_initial.down,
    name: '20260924_173222_initial',
  },
  {
    up: migration_20260925_165257_drop_stat_sources.up,
    down: migration_20260925_165257_drop_stat_sources.down,
    name: '20260925_165257_drop_stat_sources',
  },
  {
    up: migration_20260925_184115_add_experience_role.up,
    down: migration_20260925_184115_add_experience_role.down,
    name: '20260925_184115_add_experience_role'
  },
];
