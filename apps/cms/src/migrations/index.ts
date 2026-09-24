import * as migration_20260924_173222_initial from './20260924_173222_initial';

export const migrations = [
  {
    up: migration_20260924_173222_initial.up,
    down: migration_20260924_173222_initial.down,
    name: '20260924_173222_initial'
  },
];
