import * as migration_20261211_135031_initial from './20261211_135031_initial';

export const migrations = [
  {
    up: migration_20261211_135031_initial.up,
    down: migration_20261211_135031_initial.down,
    name: '20261211_135031_initial'
  },
];
