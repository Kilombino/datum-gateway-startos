import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '#kilombino:0.5.0:1',
  releaseNotes: {
    en_US: "Adds CONVOY #63: solo work is now masked with a random XOR key that never leaves the gateway, so hashers (for example rented hashrate) cannot see which share is a block and withhold it. On by default; new option Mining Settings > Mask solo work (mining.solo_xor_mask) to turn it off. Pooled work is unchanged. Still includes #7, #4, #38 and #40 on CONVOY v0.5.0beta."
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
