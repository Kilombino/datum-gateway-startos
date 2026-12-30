import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '#kilombino:0.5.0:2',
  releaseNotes: {
    en_US: "Initialise libsodium explicitly on solo gateways before the first XOR key (review on CONVOY PR #63); keys were already random."
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
    other: {
        ['*']: {
            up: async ({ effects }) => {},
        }
    }
  },
})
