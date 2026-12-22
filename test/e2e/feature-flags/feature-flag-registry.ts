/**
 * Feature Flag Registry
 *
 * Central source of truth for all feature flags used in MetaMask Extension.
 * This registry tracks every remote feature flag with its production default
 * value, so E2E tests run against production-accurate flag configurations
 * unless a test explicitly overrides a specific flag.
 *
 * The global E2E mock (mock-e2e.js) reads from this registry to return
 * production-accurate values when the extension fetches flags at runtime.
 *
 * To override a flag in a test, use:
 * - `manifestFlags: { remoteFeatureFlags: { flagName: value } }` (runtime override)
 * - `FixtureBuilder.withRemoteFeatureFlags({ flagName: value })` (fixture state)
 *
 * @see {@link https://client-config.api.cx.metamask.io/v1/flags?client=extension&distribution=main&environment=prod}
 */

import type { Json } from '@metamask/utils';

// ============================================================================
// Types
// ============================================================================

/**
 * Lifecycle status of a feature flag.
 */
export enum FeatureFlagStatus {
  /** Flag is actively used in production */
  Active = 'active',
  /** Flag is scheduled for removal */
  Deprecated = 'deprecated',
}

/**
 * Where the feature flag originates.
 */
export enum FeatureFlagType {
  /** Fetched from the client-config API at runtime */
  Remote = 'remote',
  /** Set at compile time via .metamaskrc / builds.yml environment variables */
  Build = 'build',
}

/**
 * A single entry in the feature flag registry.
 */
export type FeatureFlagRegistryEntry = {
  name: string;
  type: FeatureFlagType;
  inProd: boolean;
  productionDefault: Json;
  status: FeatureFlagStatus;
};

// ============================================================================
// Registry
// ============================================================================

/**
 * The feature flag registry.
 *
 * Each entry maps a flag name to its metadata and production default value.
 * Remote flag values are stored in the exact format returned by the production
 * client-config API, so they can be served directly by mock-e2e.js.
 *
 * Production defaults last synced: 2026-12-22
 * Source: https://client-config.api.cx.metamask.io/v1/flags?client=extension&distribution=main&environment=prod
 */
export const FEATURE_FLAG_REGISTRY: Record<string, FeatureFlagRegistryEntry> = {
  addBitcoinAccount: {
    name: 'addBitcoinAccount',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  addBitcoinAccountDummyFlag: {
    name: 'addBitcoinAccountDummyFlag',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  addSolanaAccount: {
    name: 'addSolanaAccount',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  bitcoinAccounts: {
    name: 'bitcoinAccounts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.9.0',
    },
    status: FeatureFlagStatus.Active,
  },

  bitcoinTestnetsEnabled: {
    name: 'bitcoinTestnetsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  enableMultichainAccounts: {
    name: 'enableMultichainAccounts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.0.0',
      enabled: true,
      featureVersion: '1',
    },
    status: FeatureFlagStatus.Active,
  },

  enableMultichainAccountsState2: {
    name: 'enableMultichainAccountsState2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      featureVersion: '2',
      minimumVersion: '13.5.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  isSolanaBuyable: {
    name: 'isSolanaBuyable',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  solanaCardEnabled: {
    name: 'solanaCardEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  solanaTestnetsEnabled: {
    name: 'solanaTestnetsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  tronAccounts: {
    name: 'tronAccounts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.13.2',
    },
    status: FeatureFlagStatus.Active,
  },
  additionalNetworksBlacklist: {
    name: 'additionalNetworksBlacklist',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: ['0x32'],
    status: FeatureFlagStatus.Active,
  },

  assetsAccountApiBalances: {
    name: 'assetsAccountApiBalances',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      '0x1',
      '0xe708',
      '0x38',
      '0x89',
      '0x2105',
      '0xa',
      '0xa4b1',
    ],
    status: FeatureFlagStatus.Active,
  },

  assetsDefiPositionsEnabled: {
    name: 'assetsDefiPositionsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  assetsEnableNotificationsByDefault: {
    name: 'assetsEnableNotificationsByDefault',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  assetsEnableNotificationsByDefaultV2: {
    name: 'assetsEnableNotificationsByDefaultV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        value: true,
        name: 'feature is ON',
        scope: { type: 'threshold', value: 1 },
      },
      {
        scope: { type: 'threshold', value: 0 },
        value: false,
        name: 'feature is OFF',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  assetsUnifyState: {
    name: 'assetsUnifyState',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '13.43.0': {
          featureVersion: '1',
          minimumVersion: '13.38.0',
          tracesEnabled: false,
          deprecatedControllers: [
            'TokenListController',
            'TokenDetectionController',
            'TokensController',
            'CurrencyRateController',
            'TokenRatesController',
            'TokenBalancesController',
            'AccountTrackerController',
            'MultichainAssetsController',
            'MultichainAssetsRatesController',
            'MultichainBalancesController',
          ],
          enabled: true,
        },
        '13.46.1': {
          minimumVersion: '13.38.0',
          tracesEnabled: false,
          useUnlockCleanup: true,
          deprecatedControllers: [
            'TokenListController',
            'TokenDetectionController',
            'TokensController',
            'CurrencyRateController',
            'TokenRatesController',
            'TokenBalancesController',
            'AccountTrackerController',
            'MultichainAssetsController',
            'MultichainAssetsRatesController',
            'MultichainBalancesController',
          ],
          enabled: true,
          featureVersion: '1',
        },
        '13.15.0': {
          featureVersion: null,
          minimumVersion: null,
          deprecatedControllers: [],
          enabled: false,
        },
        '13.37.0': {
          deprecatedControllers: ['TokenListController'],
          enabled: true,
          featureVersion: '1',
          minimumVersion: '13.38.0',
        },
        '13.42.0': {
          deprecatedControllers: [
            'TokenListController',
            'TokenDetectionController',
            'TokensController',
            'CurrencyRateController',
            'TokenRatesController',
            'TokenBalancesController',
            'AccountTrackerController',
            'MultichainAssetsController',
            'MultichainAssetsRatesController',
            'MultichainBalancesController',
          ],
          enabled: true,
          featureVersion: '1',
          minimumVersion: '13.38.0',
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  staticAssetsPollingOptions: {
    name: 'staticAssetsPollingOptions',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      supportedChains: ['0x10e6'],
      topX: 5,
      cacheExpirationTime: 3600000,
      interval: 10800000,
      occurrenceFloor: {},
    },
    status: FeatureFlagStatus.Active,
  },
  bridgeConfig: {
    name: 'bridgeConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      maxRefreshCount: 5,
      sse: {
        enabled: true,
        minimumVersion: '13.9.0',
      },
      support: true,
      bip44DefaultPairs: {
        eip155: {
          other: {},
          standard: {
            'eip155:1/slip44:60':
              'eip155:1/erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
          },
        },
        solana: {
          other: {},
          standard: {
            'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp/slip44:501':
              'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp/token:EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
          },
        },
        bip122: {
          standard: {
            'bip122:000000000019d6689c085ae165831e93/slip44:0':
              'eip155:1/slip44:60',
          },
          other: {},
        },
      },
      chainRanking: [
        {
          name: 'Ethereum',
          chainId: 'eip155:1',
        },
        {
          chainId: 'eip155:56',
          name: 'BNB Chain',
        },
        {
          chainId: 'eip155:4663',
          name: 'Robinhood',
        },
        {
          chainId: 'bip122:000000000019d6689c085ae165831e93',
          name: 'BTC',
        },
        {
          name: 'Solana',
          chainId: 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp',
        },
        {
          name: 'Tron',
          chainId: 'tron:728126428',
        },
        {
          chainId: 'eip155:8453',
          name: 'Base',
        },
        {
          name: 'Stellar',
          chainId: 'stellar:pubnet',
        },
        {
          name: 'Arbitrum',
          chainId: 'eip155:42161',
        },
        {
          chainId: 'eip155:59144',
          name: 'Linea',
        },
        {
          name: 'Polygon',
          chainId: 'eip155:137',
        },
        {
          chainId: 'eip155:43114',
          name: 'Avalanche',
        },
        {
          chainId: 'eip155:10',
          name: 'Optimism',
        },
        {
          chainId: 'eip155:143',
          name: 'Monad',
        },
        {
          name: 'Sei',
          chainId: 'eip155:1329',
        },
        {
          chainId: 'eip155:4326',
          name: 'MegaETH',
        },
        {
          name: 'HyperEVM',
          chainId: 'eip155:999',
        },
        {
          name: 'Arc',
          chainId: 'eip155:5042',
        },
        {
          chainId: 'eip155:324',
          name: 'zkSync Era',
        },
      ],
      chains: {
        '1': {
          batchSellDestStablecoins: [
            'eip155:1/erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
            'eip155:1/erc20:0xdac17f958d2ee523a2206206994597c13d831ec7',
          ],
          isActiveDest: true,
          isActiveSrc: true,
          isGaslessSwapEnabled: true,
          isSingleSwapBridgeButtonEnabled: true,
          noFeeAssets: [],
          stablecoins: [
            '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
            '0xdac17f958d2ee523a2206206994597c13d831ec7',
          ],
          topAssets: ['0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'],
        },
        '10': {
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
          stablecoins: [
            '0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85',
            '0x7F5c764cBc14f9669B88837ca1490cCa17c31607',
            '0x94b008aA00579c1307B0EF2c499aD98a8ce58e58',
          ],
          isActiveDest: true,
        },
        '56': {
          isActiveSrc: true,
          isGaslessSwapEnabled: true,
          isSingleSwapBridgeButtonEnabled: true,
          stablecoins: [
            '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d',
            '0x55d398326f99059ff775485246999027b3197955',
          ],
          batchSellDestStablecoins: [
            'eip155:56/erc20:0x55d398326f99059ff775485246999027b3197955',
          ],
          isActiveDest: true,
        },
        '137': {
          isActiveDest: true,
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
          stablecoins: [
            '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
            '0x2791bca1f2de4661ed88a30c99a7a9449aa84174',
            '0xc2132d05d31c914a87c6611c10748aeb04b58e8f',
          ],
          batchSellDestStablecoins: [
            'eip155:137/erc20:0x3c499c542cef5e3811e1192ce70d8cc03d5c3359',
          ],
        },
        '143': {
          isSingleSwapBridgeButtonEnabled: true,
          isActiveDest: true,
          isActiveSrc: true,
        },
        '324': {
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
          stablecoins: [
            '0x1d17CBcF0D6D143135aE902365D2E5e2A16538D4',
            '0x3355df6D4c9C3035724Fd0e3914dE96A5a83aaf4',
            '0x493257fD37EDB34451f62EDf8D2a0C418852bA4C',
          ],
          isActiveDest: true,
        },
        '999': {
          stablecoins: ['0xb88339CB7199b77E23DB6E890353E22632Ba630f'],
          isActiveDest: true,
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
        },
        '1329': {
          isActiveDest: true,
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
          stablecoins: ['0x3894085Ef7Ff0f0aeDf52E2A2704928d1Ec074F1'],
        },
        '4326': {
          isActiveDest: true,
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
          stablecoins: ['0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb'],
        },
        '4663': {
          topAssets: [
            '0x5d3a1Ff2b6BAb83b63cd9AD0787074081a52ef34',
            '0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168',
          ],
          isActiveDest: true,
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
        },
        '5042': {
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
          topAssets: [
            '0x171A4217b86A807A64eB94757Db6849fb4bDbAA0',
            '0xbEf5f6d51CB62b58e6A8f77868681825C6fe21c1',
            '0x3600000000000000000000000000000000000000',
          ],
          isActiveDest: true,
        },
        '8453': {
          isActiveSrc: true,
          isGaslessSwapEnabled: true,
          isSingleSwapBridgeButtonEnabled: true,
          stablecoins: ['0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'],
          batchSellDestStablecoins: [
            'eip155:8453/erc20:0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
          ],
          isActiveDest: true,
        },
        '42161': {
          batchSellDestStablecoins: [
            'eip155:42161/erc20:0xaf88d065e77c8cc2239327c5edb3a432268e5831',
          ],
          isActiveDest: true,
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
          stablecoins: [
            '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
            '0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8',
            '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
          ],
        },
        '43114': {
          stablecoins: [
            '0xb97ef9ef8734c71904d8002f8b6bc66dd9c48a6e',
            '0xa7d7079b0fead91f3e65f86e8915cb59c1a4c664',
            '0x9702230a8ea53601f5cd2dc00fdbc13d4df4a8c7',
            '0xc7198437980c041c805a1edcba50c1ce5db95118',
          ],
          isActiveDest: true,
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
        },
        '59144': {
          isActiveDest: true,
          isActiveSrc: true,
          isGaslessSwapEnabled: true,
          isSingleSwapBridgeButtonEnabled: true,
          noFeeAssets: [],
          stablecoins: [
            '0x176211869cA2b568f2A7D4EE941E073a821EE1ff',
            '0xA219439258ca9da29E9Cc4cE5596924745e12B93',
          ],
          topAssets: ['0x176211869ca2b568f2a7d4ee941e073a821ee1ff'],
          batchSellDestStablecoins: [
            'eip155:59144/erc20:0xaca92e438df0b2401ff60da7e4337b687a2435da',
          ],
        },
        '728126428': {
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
          isActiveDest: true,
        },
        '20000000000002': {
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: false,
          isActiveDest: true,
        },
        '1151111081099710': {
          isSnapConfirmationEnabled: true,
          refreshRate: 10000,
          topAssets: [
            'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
            '6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN',
            'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
            '7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxsDx8F8k8k3uYw1PDC',
            '3iQL8BFS2vE7mww4ehAqQHAsbmRNCrPxizWAT2Zfyr9y',
            '9zNQRsGLjNKwCUU5Gq5LR8beUCPzQMVMqKAi3SSZh54u',
            'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
            'rndrizKT3MK1iimdxRdWabcF7Zg7AR5T4nud4EkHBof',
            '21AErpiB8uSb94oQKRcwuHqyHF93njAxBSbdUrpupump',
            'pumpCmXqMfrsAkQ5r49WcJnRayYRqmXz6ae8H7H9Dfn',
          ],
          isActiveDest: true,
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
        },
        '20000000000001': {
          isActiveSrc: true,
          isSingleSwapBridgeButtonEnabled: true,
          isActiveDest: true,
        },
      },
      refreshRate: 30000,
      priceImpactThreshold: {
        gasless: 0.2,
        normal: 0.05,
      },
      minimumVersion: '0.0.0',
      stablecoins: [
        'eip155:1/erc20:0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
        'eip155:1/erc20:0xdac17f958d2ee523a2206206994597c13d831ec7',
        'eip155:59144/erc20:0x176211869ca2b568f2a7d4ee941e073a821ee1ff',
        'eip155:59144/erc20:0xa219439258ca9da29e9cc4ce5596924745e12b93',
        'eip155:137/erc20:0x3c499c542cef5e3811e1192ce70d8cc03d5c3359',
        'eip155:137/erc20:0x2791bca1f2de4661ed88a30c99a7a9449aa84174',
        'eip155:137/erc20:0xc2132d05d31c914a87c6611c10748aeb04b58e8f',
        'eip155:42161/erc20:0xaf88d065e77c8cc2239327c5edb3a432268e5831',
        'eip155:42161/erc20:0xff970a61a04b1ca14834a43f5de4533ebddb5cc8',
        'eip155:42161/erc20:0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9',
        'eip155:8453/erc20:0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
        'eip155:10/erc20:0x0b2c639c533813f4aa9d7837caf62653d097ff85',
        'eip155:10/erc20:0x7f5c764cbc14f9669b88837ca1490cca17c31607',
        'eip155:10/erc20:0x94b008aa00579c1307b0ef2c499ad98a8ce58e58',
        'eip155:56/erc20:0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d',
        'eip155:56/erc20:0x55d398326f99059ff775485246999027b3197955',
        'eip155:43114/erc20:0xb97ef9ef8734c71904d8002f8b6bc66dd9c48a6e',
        'eip155:43114/erc20:0xa7d7079b0fead91f3e65f86e8915cb59c1a4c664',
        'eip155:43114/erc20:0x9702230a8ea53601f5cd2dc00fdbc13d4df4a8c7',
        'eip155:43114/erc20:0xc7198437980c041c805a1edcba50c1ce5db95118',
        'eip155:324/erc20:0x1d17cbcf0d6d143135ae902365d2e5e2a16538d4',
        'eip155:324/erc20:0x3355df6d4c9c3035724fd0e3914de96a5a83aaf4',
        'eip155:324/erc20:0x493257fd37edb34451f62edf8d2a0c418852ba4c',
        'eip155:1329/erc20:0x3894085ef7ff0f0aedf52e2a2704928d1ec074f1',
        'eip155:4326/erc20:0xb8ce59fc3717ada4c02eadf9682a9e934f625ebb',
        'eip155:999/erc20:0xb88339cb7199b77e23db6e890353e22632ba630f',
        'eip155:5042/erc20:0x3600000000000000000000000000000000000000',
        'eip155:4663/erc20:0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34',
        'eip155:4663/erc20:0x5fc5360d0400a0fd4f2af552add042d716f1d168',
      ],
    },
    status: FeatureFlagStatus.Active,
  },

  dappSwapMetrics: {
    name: 'dappSwapMetrics',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      origins: ['https://app.uniswap.org', 'https://metamask.github.io'],
      // eslint-disable-next-line @typescript-eslint/naming-convention
      bridge_quote_fees: 250,
    },
    status: FeatureFlagStatus.Active,
  },

  dappSwapQa: {
    name: 'dappSwapQa',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: { enabled: false },
    status: FeatureFlagStatus.Active,
  },

  dappSwapUi: {
    name: 'dappSwapUi',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: { enabled: false },
    status: FeatureFlagStatus.Active,
  },
  // eslint-disable-next-line @typescript-eslint/naming-convention
  confirmations_eip_7702: {
    name: 'confirmations_eip_7702',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      contracts: {
        '0x1079': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Tempo',
            signature:
              '0x810496170fb570d0d976c58273ad4a423252bac1f2e10c8a63adbbbfc4e79d2c5d894bae20c28e90a577338e68506138ac6dea142a1e80a31c0c2dd2999efa651b',
          },
        ],
        '0x531': [
          {
            name: 'Sei Mainnet',
            signature:
              '0xde089fc9af662bc4b0f873e4dc79760f6c3539f6f1cf32d9bc46baccf86ebae070a9062436f29ee86d04cc55699b27579f657922a2292ec2f1c5170d587917401b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0xaa36a7': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Sepolia - Official',
            signature:
              '0x1aba1c0dafadab6663efdd6086764a9b9fa5ab5c002e88ebae85edea162fbc425c398b2b93afdc036503f12361c05a7ff0b409ee523d5277e0b4d0a840679e591c',
          },
          {
            address: '0xCd8D6C5554e209Fbb0deC797C6293cf7eAE13454',
            name: 'Sepolia - Testing',
            signature:
              '0x016cf109489c415ba28e695eb3cb06ac46689c5c49e2aba101d7ec2f68c890282563b324f5c8df5e0536994451825aa235438b7346e8c18b4e64161d990781891c',
          },
        ],
        '0x19': [
          {
            name: 'Cronos',
            signature:
              '0xa1856ef8c948b0a5204da687d53231848de2a585def9faac05c23c47412615dc476db943010164356b1d2ca8a8a66a8b0ae2d30c11b6b2aaf1cca116f0a333761c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x38': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'BNB',
            signature:
              '0x28ae371904b3ba71344e426c8de0e2cee0b8529a9510c059b412671655881ad646b8cf544342a5f8e0753eda83221e14e3c9dae5435417401f5fee8ee1d63dce1b',
          },
        ],
        '0xb405d': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Katana Bokuto',
            signature:
              '0x9b978802508b217c324d6460da78c71228d80ed23dc17fff6c6291611e86357632086f8899e7494edf64156abd1c3e6c7064337ba0aa5f60d0520f30a42829ab1b',
          },
        ],
        '0x13fb': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Citrea Testnet',
            signature:
              '0xf9e4aa35fc098468212352c2b9662022f9565bd713ca66e634c804f9820b5e0c266d710afba58aed00e5b7e24134dd9b52e2e331076de745137531a6d245a7521b',
          },
        ],
        '0x1012': [
          {
            name: 'Citrea',
            signature:
              '0x6818c8c50d25e23dd3810758f3fc45d41c5444bec8fe0983660387414fab00366f6d8a0462b2e8985c16cdff5898d6bf9787e255b1a668d083728b448a5c3f641c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x13882': [
          {
            signature:
              '0x472bb78ebb6686ddf0bb2e75265e1f4266cd050f8b498e88f97e9380afd8bfbd169c4d3221ec8845cb81ba7e9ddb7de9b819a15617803e20aee2aaa07664b6c81b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Polygon Amoy Testnet',
          },
        ],
        '0x3909': [
          {
            signature:
              '0xc092cc0bcf804f95eb659d281c00586bc72018a242d66fefacdc33a990faf99478c368612277cbbf72aee4a10b7ace6d8666f2c8c4fece9daada40cb360190631b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Sonic Testnet',
          },
        ],
        '0x89': [
          {
            name: 'Polygon',
            signature:
              '0x302aa2d59940e88f35d2fa140fe6a1e9dc682218a444a7fb2d88f007fbe7792b2b8d615f5ae1e4f184533a02c47d8ac0f6ba3f591679295dff93c65095c0f03d1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0xaa37dc': [
          {
            name: 'Optimism Sepolia',
            signature:
              '0xa60cab833af6a8aa2dcc80d5e12d9e1566edb6cdf51c38e7cf43d441dac561007f05643e73e6b00107e18dbf15de98aae14192306276e92d654f62bd7c3023241c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x27d8': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Chiado',
            signature:
              '0x0ff531d6afcc191c3b3bdffc1596d9ce8d1d52fa500ea2097c0823820a66f97963b88b646d4d4edbc0f781127d7985b87132d89c62c3cb4ad42848ce289645fa1b',
          },
        ],
        '0x483': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Intuition Mainnet',
            signature:
              '0x0bb2e5471222492f516a6f1d92fd2b592645bf4124db1b53a6e1b2c505da9c3877fbbdc03642dc8be4ffdfb84a880662dde7b9be394114271b7dd1c217dca9ed1b',
          },
        ],
        '0xa4ec': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Celo Mainnet',
            signature:
              '0x1421ea4d014170a4fc5d0559f267974f4aa095a6e6047b107eff1807afa425774775f796a52a90b767810eade3b5919087bb361651a7b8f4f9679f1f46adb60e1b',
          },
        ],
        '0x152': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Cronos Testnet',
            signature:
              '0x8fec0190a311f6ba5dc9df8d76fef3673e6c4081c087f779bca7e3247bb40a5070d393d29c6b268deb3fa231a138b7914b25395cd6dec0fdf4b2b7701975e78b1c',
          },
        ],
        '0xa4b1': [
          {
            name: 'Arbitrum One',
            signature:
              '0xc3be82057efec197d92b0cbb7cef9d50dba0345646524687a3ae7235a8fcb1706ba79f197d45fcf4c6cfb5808ef70258c5f6bb29b7e3553a4b9660692eb5e81d1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0xe708': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Linea',
            signature:
              '0x8bad472a54f1be8adbcce8badc512045a467d64aa2affce55eb6ecb9b6eda8a142eee478bc99a81580ff52d5daea857eb9e482e457b1e121c0574191e01ec9f21c',
          },
        ],
        '0x530': [
          {
            signature:
              '0x91135fcd7bfb9e2456c227ff12905128c3854db36775278d47b96c3c669f730c4063e3a62d94884617769bbad2868f35d725cb3b611d9bd1231bceb5967724711c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Sei Testnet',
          },
        ],
        '0x138b': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Mantle Sepolia',
            signature:
              '0x79f782a65005a4e4a2e565ae98c47f91321f633f80e234310157b58162bfc3aa5f36256df5c2ca53be0e351c566f851c55c6e5c7dc6427cbaf3ce59a50e302671b',
          },
        ],
        '0x61': [
          {
            name: 'BNB Testnet',
            signature:
              '0x80aaf42c70b0b9efdf26e38ced69fce70f6b4f5496e7e59888819c14fb16290301ad049299d99e3650fa1a616a87bb80eb52ae9f02ddd8b53dd6b983275d0eb61b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0xaa044c': [
          {
            signature:
              '0x1590458cdfa10225e4fe734ed44deec95ac1887c877e63deb5ad35b41025c9ef2f33666cdd2c189b1999a78072ab9f8f122d93a52eaf12687fb2ff5b74d8de9f1c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Celo Sepolia',
          },
        ],
        '0x13b2': [
          {
            signature:
              '0xde6523202f8d3a6959af88a8fb316f8ab8cb283d0794eba79256ee83eecceca07b1ed3295cff0004aaea2006f4aec6cb710b94d7e009a825c55c28d75e3236331b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Arc',
          },
        ],
        '0x88bb0': [
          {
            name: 'Hoodi Testnet',
            signature:
              '0x23de8eb645a65b08721e5d2194063acead5f5f818474b7884ae767c7aaf9bb9b22233ab92684bc41087f8509e945d96083124ae1919a9357f2ae65267df4f0e21b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x1237': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Robinhood Chain',
            signature:
              '0x58bad06882c339b16db39cb62d2f7f57675c7c8dbe31d635e93141356aaaaff6496d04614ddf842c16c225bee6f6eb02eb10aec9daced3e47e11ff9a86c479f51c',
          },
        ],
        '0x138c5': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Berachain Testnet',
            signature:
              '0x66940bcb2c4b95ec2c1c1024fee1e3a8e51c8f072a52a9f0252a793604c8a6ba58ac3153d4dd041873d33eec349450c4a9acd51ddaed117bee448ed7a388208c1b',
          },
        ],
        '0xa': [
          {
            signature:
              '0x60e12ffc04e098bd26a897ed2a974e4e255fc6db3b052fe3a2647372bfbac76f096bf5236510ddc217e12b802e08617cc27292d69ca51b0467ba91c6df74cd7b1c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Optimism',
          },
        ],
        '0x82': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Unichain Mainnet',
            signature:
              '0x54c423b1af4abbd1fb226e260dddba757acbcd8881e6b55b842c6b839874fa3f0e2f77685389ad5c28e096f12ef22557cebf6a77f6064baa071453a445a4c7d51c',
          },
        ],
        '0xa4ba': [
          {
            name: 'Arbitrum Nova',
            signature:
              '0x818898e7f90f2f1f47dc7bec74dd683dfcc11efc7025d81f57644d366a3d9e442edb789731045ccb5ba89ee0d84bb517194bb9a097b152922bbd39ffd022ff421c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0xb67d2': [
          {
            name: 'Katana',
            signature:
              '0xb7fac9fa1549fe373b2d8ea57a7347625d13afd3ff9a5114442816ba3f94ee667f07444a0c599550be6b9744f61ec52a4c3f624dbe2868beee021da292aa79d91b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x92': [
          {
            name: 'Sonic Mainnet',
            signature:
              '0x9f2a94332f2b71bff8a772053f47dbb65e26e5286341be0a3c55270d5549351f1dddb7566be0619b0150d42d540b0847cb0acbd0ab118ff608a40a18400834711b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x18c6': [
          {
            name: 'MegaEth Testnet',
            signature:
              '0x6743135a8dfc8f58133d827b4997bc5316c8eb92883d2704a30b1d8a7bf494ce226b523e5f85a681eb5de8349c9564e62d389876d0e5fe5cc06fb9412d9d1cb61b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x515': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Unichain Sepolia',
            signature:
              '0x64487330691a05700a2321ee1db4092adce9590e7aded6e489df024838ecec734c935d182f74883818cb7659d5c784163573afdf8221252fa68d960cbe1c312f1b',
          },
        ],
        '0x66eee': [
          {
            signature:
              '0x6fdb53ecf8f575b85ff9895277b1f8e11349970fbb42225fe41587a072bbcef43e8d54303c4e1aa38d44cae9ba2c8bf825e9e138176d6b09a729cd82a14356cf1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Arbitrum Sepolia',
          },
        ],
        '0x279f': [
          {
            name: 'Monad Testnet',
            signature:
              '0x85ec60e9dbac6404b66803b5abace8517ce1325bb6391b7d1ff8ec4433bbe62f4363031873a11ed79364290e196a47830fc36346a9aaf2e44518c1101496983c1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x138de': [
          {
            signature:
              '0x2c2037ddedcdfb9b7d8ea7c546259eef371a86b0e3610192eb15ece0114c59d86134791cd9e9df4208bbbdc83776d80b30b1fea6bf1a05bb072575217492497a1b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Berachain',
          },
        ],
        '0x4cef52': [
          {
            signature:
              '0xc5cc9c91348b13e1085482abc9a2b90cc8183ed43324bec3e875690012887c7842c51f6c35f052c9183a5773108047c8c70bc2e2dfe280551e223854d1dc30a81b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Arc Testnet',
          },
        ],
        '0x2105': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Base',
            signature:
              '0xbdddd2e925cf2cc7e148d3c11b02c917995fba8f3a3dc0b73c0059d029feca88014e723b8a32b2310a60c5b1cc17dfb3ae180b5a39f1d3264f985314b9168e0a1c',
          },
        ],
        '0x14a34': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Base Sepolia',
            signature:
              '0xaed94ac035e745629423c547200eb2411fd7194d832a6b4cf459d3e3d34a6b62124e88640a0bf623146bdef63b0ce1c8797bd2a6c8357fab86c8be466744f55d1c',
          },
        ],
        '0x64': [
          {
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Gnosis',
            signature:
              '0xd0cfc2959c866e5218faf675f852e0c7021a454064e509d40256c5bec395e300381c19dcbec2e921b2f6d7d9a925a39dee8ea2e8dd8f595633b8dc333d91f1af1b',
          },
        ],
        '0x1388': [
          {
            name: 'Mantle',
            signature:
              '0x4c61526fecf5131c325291c7ba80ec8374fe0913cbb0f833156bb20a55e49fad67712115cb7a0a08581f6667427f631051e612cb9692c452aa50945c3ece02e01c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x8f': [
          {
            name: 'Monad',
            signature:
              '0x12d31e58c92cdc29dac8af0405883b3b0ee44156d7fdf5c3c2ffa4138f2461cc20e7f8625431dbd24bb784407d1a1d9bdb75b191a6cf127eac68b67d13bd11e41c',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
          },
        ],
        '0x1': [
          {
            signature:
              '0xffb37facfedf12f1e98b56203de1c855391b791a20ee361234c546f4b50eb11853283cfc311419049f0325ad0a806ec232cc519073e3b5d4ad59ff331964d2e71b',
            address: '0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B',
            name: 'Mainnet',
          },
        ],
      },
      supportedChains: [
        '0x1',
        '0x1012',
        '0x1079',
        '0x1237',
        '0x1388',
        '0x13882',
        '0x138b',
        '0x138c5',
        '0x138de',
        '0x13b2',
        '0x13fb',
        '0x14a34',
        '0x152',
        '0x18c6',
        '0x19',
        '0x2105',
        '0x279f',
        '0x27d8',
        '0x38',
        '0x3909',
        '0x483',
        '0x4cef52',
        '0x515',
        '0x530',
        '0x531',
        '0x61',
        '0x64',
        '0x66eee',
        '0x82',
        '0x88bb0',
        '0x89',
        '0x8f',
        '0x92',
        '0xa',
        '0xa4b1',
        '0xa4ba',
        '0xa4ec',
        '0xaa044c',
        '0xaa36a7',
        '0xaa37dc',
        '0xb405d',
        '0xb67d2',
        '0xe708',
      ],
    },
    status: FeatureFlagStatus.Active,
  },

  // eslint-disable-next-line @typescript-eslint/naming-convention
  confirmations_gas_buffer: {
    name: 'confirmations_gas_buffer',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      included: 1.5,
      perChainConfig: {
        '0xa4b1': {
          base: 1.2,
          name: 'arbitrum',
        },
        '0x1237': {
          base: 1.5,
          name: 'robinhood',
        },
        '0x18c6': {
          base: 1.3,
          name: 'megaeth',
        },
        '0x18c7': {
          name: 'megaeth',
          base: 1.3,
        },
        '0x2105': {
          eip7702: 1.3,
          name: 'base',
        },
        '0x38': {
          name: 'bnb',
          eip7702: 1.3,
        },
        '0xa': {
          name: 'optimism',
          eip7702: 1.3,
        },
      },
      default: 1,
    },
    status: FeatureFlagStatus.Active,
  },

  // eslint-disable-next-line @typescript-eslint/naming-convention
  confirmations_incoming_transactions: {
    name: 'confirmations_incoming_transactions',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      pollingIntervalMs: 86400000,
    },
    status: FeatureFlagStatus.Active,
  },

  // eslint-disable-next-line @typescript-eslint/naming-convention
  confirmations_transactions: {
    name: 'confirmations_transactions',
    type: FeatureFlagType.Remote,
    inProd: true,
    // Contains acceleratedPolling per-chain configs, batchSizeLimit, etc.
    // Storing simplified version; full value has ~100 chain entries.
    productionDefault: {
      batchSizeLimit: 10,
      gasEstimateFallback: {
        perChainConfig: {
          '0x1237': {
            fixed: 25000000,
          },
          '0x279f': {
            fixed: 1000000,
          },
        },
      },
      gasFeeRandomisation: {
        randomisedGasFeeDigits: {
          '0x2105': 5,
        },
      },
      replaceUnderpricedDappGasFees: {
        perChainConfig: {
          '0x13b2': true,
        },
      },
      timeoutAttempts: {
        perChainConfig: {
          '0x38': 300,
          '0x3e7': 240,
          '0xa4b1': 800,
          '0x2105': 100,
        },
        default: 30,
      },
      acceleratedPolling: {
        defaultIntervalMs: 3000,
        perChainConfig: {
          '0x1388': {
            chainId: '5000',
            countMax: 10,
            intervalMs: 1300,
            name: 'MANTLE',
            blockTime: 2000,
          },
          '0xa0c71fd': {
            countMax: 10,
            intervalMs: 1300,
            name: 'BLAST_SEPOLIA',
            blockTime: 2000,
            chainId: '168587773',
          },
          '0x62ef': {
            name: 'EVERCLEAR',
            blockTime: 250,
            chainId: '25327',
            countMax: 15,
            intervalMs: 500,
          },
          '0xe4': {
            intervalMs: 500,
            name: 'MIND',
            blockTime: 250,
            chainId: '228',
            countMax: 15,
          },
          '0x2105': {
            name: 'BASE',
            blockTime: 2000,
            chainId: '8453',
            countMax: 10,
            intervalMs: 1300,
          },
          '0x8274f': {
            chainId: '534351',
            countMax: 10,
            intervalMs: 2400,
            name: 'SCROLL_SEPOLIA',
            blockTime: 3667,
          },
          '0x5d979': {
            name: 'CHEESE',
            blockTime: 250,
            chainId: '383353',
            countMax: 15,
            intervalMs: 500,
          },
          '0xa1337': {
            countMax: 15,
            intervalMs: 500,
            name: 'XAI',
            blockTime: 250,
            chainId: '660279',
          },
          '0x82': {
            name: 'UNICHAIN',
            blockTime: 2000,
            chainId: '130',
            countMax: 10,
            intervalMs: 1300,
          },
          '0x1406f40': {
            chainId: '21000000',
            countMax: 15,
            intervalMs: 500,
            name: 'CORN',
            blockTime: 250,
          },
          '0xe49b1': {
            intervalMs: 500,
            name: 'LOGX',
            blockTime: 250,
            chainId: '936369',
            countMax: 15,
          },
          '0xa33fc': {
            countMax: 15,
            intervalMs: 500,
            name: 'CONWAI',
            blockTime: 250,
            chainId: '668668',
          },
          '0x123': {
            blockTime: 2000,
            chainId: '291',
            countMax: 10,
            intervalMs: 1300,
            name: 'ORDERLY',
          },
          '0x138de': {
            chainId: '80094',
            countMax: 10,
            intervalMs: 1300,
            name: 'BERACHAIN',
            blockTime: 2000,
          },
          '0x3bd': {
            intervalMs: 1300,
            name: 'LYRA',
            blockTime: 2000,
            chainId: '957',
            countMax: 10,
          },
          '0xaa36a7': {
            name: 'ETHEREUM_SEPOLIA',
            blockTime: 12000,
            chainId: '11155111',
            countMax: 10,
            intervalMs: 3000,
          },
          '0x2eb': {
            chainId: '747',
            countMax: 10,
            intervalMs: 700,
            name: 'FLOW',
            blockTime: 1000,
          },
          '0x1042': {
            name: 'SX_ROLLUP',
            blockTime: 250,
            chainId: '4162',
            countMax: 15,
            intervalMs: 500,
          },
          '0x82750': {
            chainId: '534352',
            countMax: 10,
            intervalMs: 700,
            name: 'SCROLL',
            blockTime: 1000,
          },
          '0xa86a': {
            name: 'AVALANCHE',
            blockTime: 1000,
            chainId: '43114',
            countMax: 10,
            intervalMs: 700,
          },
          '0x1142c': {
            chainId: '70700',
            countMax: 15,
            intervalMs: 500,
            name: 'PROOF_OF_PLAY_APEX',
            blockTime: 250,
          },
          '0x1b59': {
            chainId: '7001',
            countMax: 10,
            intervalMs: 2000,
            name: 'ZETACHAIN_TESTNET',
            blockTime: 3000,
          },
          '0x163e7': {
            countMax: 15,
            intervalMs: 500,
            name: 'HENEZ',
            blockTime: 250,
            chainId: '91111',
          },
          '0xab5': {
            chainId: '2741',
            countMax: 10,
            intervalMs: 2700,
            name: 'ABSTRACT',
            blockTime: 4000,
          },
          '0x279f': {
            name: 'MONAD_TESTNET',
            blockTime: 500,
            chainId: '10143',
            countMax: 15,
            intervalMs: 500,
          },
          '0x74c': {
            chainId: '1868',
            countMax: 10,
            intervalMs: 1300,
            name: 'SONEIUM',
            blockTime: 2000,
          },
          '0xc350': {
            chainId: '50000',
            countMax: 15,
            intervalMs: 500,
            name: 'CITRONUS',
            blockTime: 250,
          },
          '0x27bc86aa': {
            chainId: '666666666',
            countMax: 15,
            intervalMs: 500,
            name: 'DEGEN_CHAIN',
            blockTime: 250,
          },
          '0x8f': {
            intervalMs: 500,
            name: 'MONAD',
            blockTime: 500,
            chainId: '143',
            countMax: 15,
          },
          '0xd7cc': {
            chainId: '55244',
            countMax: 15,
            intervalMs: 500,
            name: 'SUPERPOSITION',
            blockTime: 250,
          },
          '0x13a': {
            intervalMs: 3000,
            name: 'FILECOIN',
            blockTime: 12000,
            chainId: '314',
            countMax: 10,
          },
          '0x88b': {
            countMax: 15,
            intervalMs: 500,
            name: 'GAME7',
            blockTime: 250,
            chainId: '2187',
          },
          '0xa867': {
            blockTime: 1200,
            chainId: '43111',
            countMax: 10,
            intervalMs: 800,
            name: 'HEMI',
          },
          '0x515': {
            countMax: 10,
            intervalMs: 1300,
            name: 'UNICHAIN_SEPOLIA',
            blockTime: 2000,
            chainId: '1301',
          },
          '0x659': {
            intervalMs: 500,
            name: 'GRAVITY',
            blockTime: 250,
            chainId: '1625',
            countMax: 15,
          },
          '0x64': {
            chainId: '100',
            countMax: 10,
            intervalMs: 3000,
            name: 'GNOSIS',
            blockTime: 5000,
          },
          '0xa3c3': {
            chainId: '41923',
            countMax: 15,
            intervalMs: 500,
            name: 'EDUCHAIN',
            blockTime: 250,
          },
          '0x52415249': {
            blockTime: 250,
            chainId: '1380012617',
            countMax: 15,
            intervalMs: 500,
            name: 'RARIBLE',
          },
          '0x142b6': {
            name: 'VEMP',
            blockTime: 250,
            chainId: '82614',
            countMax: 15,
            intervalMs: 500,
          },
          '0x1ecf': {
            intervalMs: 500,
            name: 'KINTO',
            blockTime: 250,
            chainId: '7887',
            countMax: 15,
          },
          '0xf4290': {
            intervalMs: 500,
            name: 'SCOREKOUNT',
            blockTime: 250,
            chainId: '1000080',
            countMax: 15,
          },
          '0x134b3cf': {
            blockTime: 250,
            chainId: '20231119',
            countMax: 15,
            intervalMs: 500,
            name: 'DERI',
          },
          '0x4268': {
            blockTime: 12000,
            chainId: '17000',
            countMax: 10,
            intervalMs: 3000,
            name: 'ETHEREUM_HOLESKY',
          },
          '0x13882': {
            name: 'POLYGON_AMOY',
            blockTime: 1667,
            chainId: '80002',
            countMax: 10,
            intervalMs: 1100,
          },
          '0x2f0': {
            chainId: '752',
            countMax: 15,
            intervalMs: 500,
            name: 'RIVALZ',
            blockTime: 250,
          },
          '0x9c4400': {
            name: 'ALIENX',
            blockTime: 250,
            chainId: '10241024',
            countMax: 15,
            intervalMs: 500,
          },
          '0xb9': {
            blockTime: 2000,
            chainId: '185',
            countMax: 10,
            intervalMs: 1300,
            name: 'MINT',
          },
          '0x144': {
            name: 'ZKSYNC',
            blockTime: 1000,
            chainId: '324',
            countMax: 10,
            intervalMs: 700,
          },
          '0x13bf8': {
            intervalMs: 500,
            name: 'ONYX',
            blockTime: 250,
            chainId: '80888',
            countMax: 15,
          },
          '0x42af': {
            blockTime: 250,
            chainId: '17071',
            countMax: 15,
            intervalMs: 500,
            name: 'ONCHAIN_POINTS',
          },
          '0x34fb5e38': {
            name: 'ANXIENT8',
            blockTime: 2000,
            chainId: '888888888',
            countMax: 10,
            intervalMs: 1300,
          },
          '0x1b254': {
            blockTime: 250,
            chainId: '111188',
            countMax: 15,
            intervalMs: 500,
            name: 'REAL',
          },
          '0x7cc': {
            blockTime: 250,
            chainId: '1996',
            countMax: 15,
            intervalMs: 500,
            name: 'SANKO',
          },
          '0xe708': {
            countMax: 10,
            intervalMs: 1300,
            name: 'LINEA',
            blockTime: 2000,
            chainId: '59144',
          },
          '0xa9': {
            blockTime: 2000,
            chainId: '169',
            countMax: 10,
            intervalMs: 1300,
            name: 'MANTA',
          },
          '0xa6': {
            name: 'OMNI',
            blockTime: 1333,
            chainId: '166',
            countMax: 10,
            intervalMs: 900,
          },
          '0x61': {
            chainId: '97',
            countMax: 10,
            intervalMs: 700,
            name: 'BNB_TESTNET',
            blockTime: 1000,
          },
          '0x2780b': {
            countMax: 15,
            intervalMs: 500,
            name: 'EVENTUM',
            blockTime: 250,
            chainId: '161803',
          },
          '0x99797f': {
            chainId: '10058111',
            countMax: 15,
            intervalMs: 500,
            name: 'SPOTLIGHT',
            blockTime: 250,
          },
          '0x2611': {
            countMax: 10,
            intervalMs: 700,
            name: 'PLASMA',
            blockTime: 1000,
            chainId: '9745',
          },
          '0x1331': {
            name: 'API3',
            blockTime: 250,
            chainId: '4913',
            countMax: 15,
            intervalMs: 500,
          },
          '0x18232': {
            chainId: '98866',
            countMax: 15,
            intervalMs: 500,
            name: 'PLUME',
            blockTime: 667,
          },
          '0x2272': {
            name: 'CLINK',
            blockTime: 250,
            chainId: '8818',
            countMax: 15,
            intervalMs: 500,
          },
          '0x14a34': {
            countMax: 15,
            intervalMs: 500,
            name: 'BASE_SEPOLIA_TESTNET',
            blockTime: 250,
            chainId: '84532',
          },
          '0xfee': {
            intervalMs: 500,
            name: 'COMETH',
            blockTime: 250,
            chainId: '4078',
            countMax: 15,
          },
          '0x76adf1': {
            countMax: 10,
            intervalMs: 1300,
            name: 'ZORA',
            blockTime: 2000,
            chainId: '7777777',
          },
          '0xe34': {
            chainId: '3636',
            countMax: 10,
            intervalMs: 3000,
            name: 'BOTANIX_TESTNET',
            blockTime: 6000,
          },
          '0xd0d0': {
            intervalMs: 500,
            name: 'DODO',
            blockTime: 250,
            chainId: '53456',
            countMax: 15,
          },
          '0x725': {
            intervalMs: 500,
            name: 'PLAYBLOCK',
            blockTime: 250,
            chainId: '1829',
            countMax: 15,
          },
          '0x15eb': {
            countMax: 10,
            intervalMs: 700,
            name: 'OPBNB_TESTNET',
            blockTime: 1000,
            chainId: '5611',
          },
          '0x343b': {
            chainId: '13371',
            countMax: 10,
            intervalMs: 1300,
            name: 'IMMUTABLE',
            blockTime: 2000,
          },
          '0x10e6': {
            chainId: '4326',
            countMax: 10,
            intervalMs: 700,
            name: 'MEGAETH_MAINNET',
            blockTime: 1000,
          },
          '0x15b43': {
            intervalMs: 500,
            name: 'UNITE',
            blockTime: 250,
            chainId: '88899',
            countMax: 15,
          },
          '0x2a': {
            intervalMs: 2700,
            name: 'LUKSO',
            blockTime: 4000,
            chainId: '42',
            countMax: 10,
          },
          '0xb67d2': {
            chainId: '747474',
            countMax: 10,
            intervalMs: 700,
            name: 'KATANA',
            blockTime: 1000,
          },
          '0x2ba': {
            chainId: '698',
            countMax: 10,
            intervalMs: 1300,
            name: 'MATCHAIN',
            blockTime: 2000,
          },
          '0x46f': {
            blockTime: 2000,
            chainId: '1135',
            countMax: 10,
            intervalMs: 1300,
            name: 'LISK',
          },
          '0x13881': {
            chainId: '80001',
            countMax: 10,
            intervalMs: 1300,
            name: 'POLYGON_MUMBAI',
            blockTime: 2000,
          },
          '0x2b2': {
            name: 'REDSTONE',
            blockTime: 2000,
            chainId: '690',
            countMax: 10,
            intervalMs: 1300,
          },
          '0xa1ef': {
            name: 'ALEPH_ZERO',
            blockTime: 250,
            chainId: '41455',
            countMax: 15,
            intervalMs: 500,
          },
          '0x8279': {
            chainId: '33401',
            countMax: 15,
            intervalMs: 500,
            name: 'SLINGSHOTDAO',
            blockTime: 250,
          },
          '0x868b': {
            chainId: '34443',
            countMax: 10,
            intervalMs: 1300,
            name: 'MODE',
            blockTime: 2000,
          },
          '0x8173': {
            name: 'APECHAIN',
            blockTime: 250,
            chainId: '33139',
            countMax: 15,
            intervalMs: 500,
          },
          '0x19': {
            chainId: '25',
            countMax: 15,
            intervalMs: 500,
            name: 'CRONOS',
            blockTime: 667,
          },
          '0x18c6': {
            chainId: '6342',
            countMax: 10,
            intervalMs: 700,
            name: 'MEGAETH_TESTNET',
            blockTime: 1000,
          },
          '0xb5f': {
            blockTime: 250,
            chainId: '2911',
            countMax: 15,
            intervalMs: 500,
            name: 'HYTOPIA',
          },
          '0x16fd8': {
            blockTime: 250,
            chainId: '94168',
            countMax: 15,
            intervalMs: 500,
            name: 'LUMITERRA',
          },
          '0x3e7': {
            blockTime: 1000,
            chainId: '999',
            countMax: 10,
            intervalMs: 700,
            name: 'HYPEREVM',
          },
          '0x13f8': {
            countMax: 10,
            intervalMs: 1300,
            name: 'HAM',
            blockTime: 2000,
            chainId: '5112',
          },
          '0xaa37dc': {
            chainId: '11155420',
            countMax: 10,
            intervalMs: 1300,
            name: 'OPTIMISM_SEPOLIA',
            blockTime: 2000,
          },
          '0x89': {
            countMax: 10,
            intervalMs: 1300,
            name: 'POLYGON',
            blockTime: 2000,
            chainId: '137',
          },
          '0x28c58': {
            name: 'TAIKO',
            blockTime: 6000,
            chainId: '167000',
            countMax: 10,
            intervalMs: 3000,
          },
          '0x13e31': {
            chainId: '81457',
            countMax: 10,
            intervalMs: 1300,
            name: 'BLAST',
            blockTime: 2000,
          },
          '0x9dd': {
            intervalMs: 500,
            name: 'INEVM',
            blockTime: 250,
            chainId: '2525',
            countMax: 15,
          },
          '0x98967f': {
            blockTime: 250,
            chainId: '9999999',
            countMax: 15,
            intervalMs: 500,
            name: 'FLUENCE',
          },
          '0x128ca': {
            intervalMs: 500,
            name: 'FUSION',
            blockTime: 250,
            chainId: '75978',
            countMax: 15,
          },
          '0x1': {
            chainId: '1',
            countMax: 10,
            intervalMs: 3000,
            name: 'ETHEREUM',
            blockTime: 12000,
          },
          '0x16876': {
            chainId: '92278',
            countMax: 15,
            intervalMs: 500,
            name: 'MIRACLE',
            blockTime: 250,
          },
          '0x13a43': {
            name: 'GEO_GENESIS',
            blockTime: 250,
            chainId: '80451',
            countMax: 15,
            intervalMs: 500,
          },
          '0x7c5': {
            blockTime: 250,
            chainId: '1989',
            countMax: 15,
            intervalMs: 500,
            name: 'LYDIA',
          },
          '0x11c3': {
            blockTime: 250,
            chainId: '4547',
            countMax: 15,
            intervalMs: 500,
            name: 'TRUMPCHAIN',
          },
          '0xe8': {
            blockTime: 25333,
            chainId: '232',
            countMax: 10,
            intervalMs: 3000,
            name: 'LENS',
          },
          '0x7ea': {
            intervalMs: 1300,
            name: 'EDGELESS',
            blockTime: 2000,
            chainId: '2026',
            countMax: 10,
          },
          '0x88bb0': {
            chainId: '560048',
            countMax: 10,
            intervalMs: 3000,
            name: 'HOODI',
            blockTime: 12000,
          },
          '0x1142d': {
            intervalMs: 500,
            name: 'PROOF_OF_PLAY_BOSS',
            blockTime: 250,
            chainId: '70701',
            countMax: 15,
          },
          '0xb1c9': {
            name: 'BLESSNET',
            blockTime: 250,
            chainId: '45513',
            countMax: 15,
            intervalMs: 500,
          },
          '0x1713c': {
            countMax: 15,
            intervalMs: 500,
            name: 'IDEX',
            blockTime: 250,
            chainId: '94524',
          },
          '0x34a1': {
            name: 'IMMUTABLE_TESTNET',
            blockTime: 2000,
            chainId: '13473',
            countMax: 10,
            intervalMs: 1300,
          },
          '0x3023': {
            name: 'HUDDLE01',
            blockTime: 250,
            chainId: '12323',
            countMax: 15,
            intervalMs: 500,
          },
          '0x316b8': {
            blockTime: 250,
            chainId: '202424',
            countMax: 15,
            intervalMs: 500,
            name: 'BLOCKFIT',
          },
          '0x974': {
            intervalMs: 500,
            name: 'DOGELON',
            blockTime: 250,
            chainId: '2420',
            countMax: 15,
          },
          '0x9c4401': {
            blockTime: 250,
            chainId: '10241025',
            countMax: 15,
            intervalMs: 500,
            name: 'ALIENX_TESTNET',
          },
          '0xfa': {
            blockTime: 4000,
            chainId: '250',
            countMax: 10,
            intervalMs: 2700,
            name: 'FANTOM',
          },
          '0x6f0': {
            blockTime: 667,
            chainId: '1776',
            countMax: 15,
            intervalMs: 500,
            name: 'INJECTIVE',
          },
          '0xfc': {
            countMax: 10,
            intervalMs: 1300,
            name: 'FRAXTAL',
            blockTime: 2000,
            chainId: '252',
          },
          '0x18c7': {
            name: 'MEGAETH_TESTNET_V2',
            blockTime: 1000,
            chainId: '6343',
            countMax: 10,
            intervalMs: 700,
          },
          '0x32': {
            name: 'XDC',
            blockTime: 2000,
            chainId: '50',
            countMax: 10,
            intervalMs: 1300,
          },
          '0xa4ba': {
            name: 'ARBITRUM_NOVA',
            blockTime: 250,
            chainId: '42170',
            countMax: 15,
            intervalMs: 500,
          },
          '0xcc': {
            intervalMs: 700,
            name: 'OPBNB',
            blockTime: 1000,
            chainId: '204',
            countMax: 10,
          },
          '0xca74': {
            intervalMs: 500,
            name: 'CHAINBOUNTY',
            blockTime: 250,
            chainId: '51828',
            countMax: 15,
          },
          '0xe35': {
            blockTime: 5667,
            chainId: '3637',
            countMax: 10,
            intervalMs: 3000,
            name: 'BOTANIX',
          },
          '0x28c61': {
            countMax: 10,
            intervalMs: 700,
            name: 'TAIKO_HEKLA',
            blockTime: 1000,
            chainId: '167009',
          },
          '0x6c1': {
            countMax: 15,
            intervalMs: 500,
            name: 'REYA',
            blockTime: 250,
            chainId: '1729',
          },
          '0x813df': {
            countMax: 15,
            intervalMs: 500,
            name: 'LAYER_K',
            blockTime: 250,
            chainId: '529375',
          },
          '0xbde31': {
            countMax: 15,
            intervalMs: 500,
            name: 'WINR',
            blockTime: 250,
            chainId: '777777',
          },
          '0x13c23': {
            intervalMs: 500,
            name: 'FORTA',
            blockTime: 250,
            chainId: '80931',
            countMax: 15,
          },
          '0xa': {
            name: 'OPTIMISM',
            blockTime: 2000,
            chainId: '10',
            countMax: 10,
            intervalMs: 1300,
          },
          '0x1b58': {
            chainId: '7000',
            countMax: 10,
            intervalMs: 2400,
            name: 'ZETACHAIN',
            blockTime: 3667,
          },
          '0xe705': {
            blockTime: 2000,
            chainId: '59141',
            countMax: 10,
            intervalMs: 1300,
            name: 'LINEA_SEPOLIA',
          },
          '0x38': {
            chainId: '56',
            countMax: 15,
            intervalMs: 500,
            name: 'BNB',
            blockTime: 667,
          },
          '0xa4b1': {
            countMax: 15,
            intervalMs: 500,
            name: 'ARBITRUM_ONE',
            blockTime: 250,
            chainId: '42161',
          },
          '0x171': {
            name: 'PULSECHAIN',
            blockTime: 10000,
            chainId: '369',
            countMax: 10,
            intervalMs: 3000,
          },
          '0x15a9': {
            countMax: 15,
            intervalMs: 500,
            name: 'DUCK',
            blockTime: 250,
            chainId: '5545',
          },
          '0x531': {
            blockTime: 667,
            chainId: '1329',
            countMax: 15,
            intervalMs: 500,
            name: 'SEI',
          },
        },
        defaultCountMax: 10,
      },
    },
    status: FeatureFlagStatus.Active,
  },
  smartTransactionsNetworks: {
    name: 'smartTransactionsNetworks',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0xe708': {
        sentinelUrl: 'https://tx-sentinel-linea-mainnet.api.cx.metamask.io',
        extensionActive: true,
        gaslessBridgeWith7702Enabled: true,
      },
      '0x144': {
        extensionActive: false,
        sentinelUrl: 'https://tx-sentinel-zksync-mainnet.api.cx.metamask.io',
      },
      default: {
        expectedDeadline: 45,
        extensionActive: false,
        extensionReturnTxHashAsap: true,
        extensionReturnTxHashAsapBatch: true,
        extensionSkipSmartTransactionStatusPage: false,
        gaslessBridgeWith7702Enabled: false,
        maxDeadline: 150,
        batchStatusPollingInterval: 1000,
      },
      '0x38': {
        extensionActive: true,
        gaslessBridgeWith7702Enabled: false,
        sentinelUrl: 'https://tx-sentinel-bsc-mainnet.api.cx.metamask.io',
      },
      '0xa86a': {
        sentinelUrl: 'https://tx-sentinel-avalanche-mainnet.api.cx.metamask.io',
        extensionActive: false,
      },
      '0x1': {
        expectedDeadline: 45,
        extensionActive: true,
        gaslessBridgeWith7702Enabled: false,
        maxDeadline: 160,
        sentinelUrl: 'https://tx-sentinel-ethereum-mainnet.api.cx.metamask.io',
      },
      '0xa4b1': {
        extensionActive: true,
        gaslessBridgeWith7702Enabled: true,
        sentinelUrl: 'https://tx-sentinel-arbitrum-mainnet.api.cx.metamask.io',
      },
      '0xa': {
        extensionActive: false,
        sentinelUrl: 'https://tx-sentinel-optimism-mainnet.api.cx.metamask.io',
      },
      '0x531': {
        extensionActive: false,
        sentinelUrl: 'https://tx-sentinel-sei-mainnet.api.cx.metamask.io',
      },
      '0x1237': {
        extensionActive: true,
        gaslessBridgeWith7702Enabled: true,
        sentinelUrl: 'https://tx-sentinel-robinhood-mainnet.api.cx.metamask.io',
      },
      '0x89': {
        sentinelUrl: 'https://tx-sentinel-polygon-mainnet.api.cx.metamask.io',
        extensionActive: true,
        gaslessBridgeWith7702Enabled: true,
      },
      '0x2105': {
        extensionActive: true,
        gaslessBridgeWith7702Enabled: true,
        sentinelUrl: 'https://tx-sentinel-base-mainnet.api.cx.metamask.io',
      },
      '0x8f': {
        gaslessBridgeWith7702Enabled: true,
        sentinelUrl: 'https://tx-sentinel-monad-mainnet.api.cx.metamask.io',
        extensionActive: false,
      },
    },
    status: FeatureFlagStatus.Active,
  },
  backendWebSocketConnection: {
    name: 'backendWebSocketConnection',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: { type: 'threshold', value: 1 },
        value: true,
        name: 'feature is ON',
      },
      {
        name: 'feature is OFF',
        scope: { type: 'threshold', value: 0 },
        value: false,
      },
    ],
    status: FeatureFlagStatus.Active,
  },
  configRegistryApiEnabled: {
    name: 'configRegistryApiEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  extensionPlatformAutoReloadAfterUpdate: {
    name: 'extensionPlatformAutoReloadAfterUpdate',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  platformSplitStateGradualRollout: {
    name: 'platformSplitStateGradualRollout',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        value: {
          enabled: 1,
          maxAccounts: 99999,
          maxNetworks: 99999,
        },
        name: 'feature is ON',
        scope: {
          value: 1,
          type: 'threshold',
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  walletFrameworkRpcFailoverEnabled: {
    name: 'walletFrameworkRpcFailoverEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },
  carouselBanners: {
    name: 'carouselBanners',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  contentfulCarouselEnabled: {
    name: 'contentfulCarouselEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  extensionSignedDeepLinkWarningEnabled: {
    name: 'extensionSignedDeepLinkWarningEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'Warning enabled',
        scope: { value: 1, type: 'threshold' },
        value: true,
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  extensionUpdatePromptMinimumVersion: {
    name: 'extensionUpdatePromptMinimumVersion',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: '0.0.0',
    status: FeatureFlagStatus.Active,
  },

  extensionUxDefaultAddressVersioned: {
    name: 'extensionUxDefaultAddressVersioned',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.28.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  extensionUxDefiReferralPartners: {
    name: 'extensionUxDefiReferralPartners',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      hyperliquid: true,
      variational: true,
      asterdex: true,
      gmx: true,
    },
    status: FeatureFlagStatus.Active,
  },

  extensionUxPna25: {
    name: 'extensionUxPna25',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  extensionUxSidepanel: {
    name: 'extensionUxSidepanel',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  neNetworkDiscoverButton: {
    name: 'neNetworkDiscoverButton',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0xe708': true,
      'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp': true,
      'stellar:pubnet': true,
      'tron:728126428': true,
      '0x531': true,
      '0x8f': false,
    },
    status: FeatureFlagStatus.Active,
  },

  sendRedesign: {
    name: 'sendRedesign',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: { enabled: true },
    status: FeatureFlagStatus.Active,
  },
  gasFeesSponsoredNetwork: {
    name: 'gasFeesSponsoredNetwork',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0x531': true,
      '0x8f': true,
      '0x38': false,
    },
    status: FeatureFlagStatus.Active,
  },
  perpsEnabled: {
    name: 'perpsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  perpsEnabledVersion: {
    name: 'perpsEnabledVersion',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.30.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsHip3AllowlistMarkets: {
    name: 'perpsHip3AllowlistMarkets',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: '',
    status: FeatureFlagStatus.Active,
  },
  rewardsEnabled: {
    name: 'rewardsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.32.0',
    },
    status: FeatureFlagStatus.Active,
  },

  rwaTokensEnabled: {
    name: 'rwaTokensEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  nonZeroUnusedApprovals: {
    name: 'nonZeroUnusedApprovals',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      'https://aerodrome.finance',
      'https://www.aerodrome.finance',
      'https://app.bio.xyz',
      'https://app.ethena.fi',
      'https://app.euler.finance',
      'https://app.rocketx.exchange',
      'https://app.seer.pm',
      'https://app.sky.money',
      'https://app.spark.fi',
      'https://app.tea-fi.com',
      'https://app.uniswap.org',
      'https://bridge.gravity.xyz',
      'https://dev-relay-sdk.vercel.app',
      'https://evm.ekubo.org',
      'https://flaunch.gg',
      'https://fluid.io',
      'https://flyingtulip.com',
      'https://jumper.exchange',
      'https://jumper.xyz',
      'https://linea.build',
      'https://pancakeswap.finance',
      'https://privacypools.com',
      'https://relay.link',
      'https://revoke.cash',
      'https://staging.relay.link',
      'https://superbridge.app',
      'https://swap.defillama.com',
      'https://toros.finance',
      'https://velodrome.finance',
      'https://walletstats.io',
      'https://www.bungee.exchange',
      'https://www.dev.relay.link',
      'https://www.fxhash.xyz',
      'https://www.hydrex.fi',
      'https://www.relay.link',
      'https://yearn.fi',
      'https://app.teller.org',
      'https://kalshi.com',
      'https://app.carbondefi.xyz',
      'https://celo.carbondefi.xyz',
      'https://sei.carbondefi.xyz',
      'https://matcha.xyz',
      'https://app.trysweep.finance',
      'https://app.ens.domains',
      'https://app.mibboverse.io',
    ],
    status: FeatureFlagStatus.Active,
  },
  addressResolution: {
    name: 'addressResolution',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '13.50.0',
    },
    status: FeatureFlagStatus.Active,
  },

  assetsAccountsApiV6: {
    name: 'assetsAccountsApiV6',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '13.52.0': [
          {
            value: true,
            name: 'feature is ON',
            scope: {
              type: 'threshold',
              value: 1,
            },
          },
          {
            value: false,
            name: 'feature is OFF',
            scope: {
              value: 1,
              type: 'threshold',
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  batchSell: {
    name: 'batchSell',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {},
    },
    status: FeatureFlagStatus.Active,
  },

  brazeBannerHomeMinVersion: {
    name: 'brazeBannerHomeMinVersion',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  bridgeQuoteStatusManager: {
    name: 'bridgeQuoteStatusManager',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '13.39.0': {
          enabled: true,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  cashtagInjection: {
    name: 'cashtagInjection',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.56.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  complianceEnabled: {
    name: 'complianceEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_enforced_simulations: {
    name: 'confirmations_enforced_simulations',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '0.0.0': {
          enabled: false,
        },
        '13.45.0': {
          enabled: true,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay: {
    name: 'confirmations_pay',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      predictWithdrawAnyToken: true,
      slippage: 0.02,
      perpsWithdrawAnyToken: false,
      payStrategies: {
        relay: {
          gaslessEnabled: false,
          enabled: true,
        },
      },
      relayFallbackGas: {
        estimate: '900001',
        max: '1500001',
      },
      attemptsMax: 4,
      bufferStep: 0.015,
      relayExecuteUrl: 'https://intents.api.cx.metamask.io/relay/execute',
      strategyOrder: ['relay'],
      relayQuoteUrl: 'https://intents.api.cx.metamask.io/relay/quote',
      bufferInitial: 0.015,
      slippageTokens: {
        '0xa4b1': {
          '0x0000000000000000000000000000000000000000': 0.005,
          '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1': 0.005,
          '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9': 0.005,
          '0xaf88d065e77c8cC2239327C5EDb3A432268e5831': 0.005,
        },
        '0xe708': {
          '0x176211869cA2b568f2A7D4EE941E073a821EE1ff': 0.005,
          '0xA219439258ca9da29E9Cc4cE5596924745e12B93': 0.005,
          '0xacA92E438df0B2401fF60dA7E4337B687a2435DA': 0.005,
          '0xe5D7C2a44FfDDf6b295A15c148167daaAf5Cf34f': 0.005,
          '0x0000000000000000000000000000000000000000': 0.005,
        },
        '0x1': {
          '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599': 0.005,
          '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48': 0.005,
          '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2': 0.005,
          '0xacA92E438df0B2401fF60dA7E4337B687a2435DA': 0.005,
          '0xdAC17F958D2ee523a2206206994597C13D831ec7': 0.005,
          '0x0000000000000000000000000000000000000000': 0.005,
        },
        '0x2105': {
          '0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2': 0.005,
          '0x0000000000000000000000000000000000000000': 0.005,
          '0x4200000000000000000000000000000000000006': 0.005,
          '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913': 0.005,
        },
        '0x38': {
          '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d': 0.005,
          '0x0000000000000000000000000000000000000000': 0.005,
          '0x0555E30da8f98308EdB960aa94C0Db47230d2B9c': 0.005,
          '0x2170Ed0880ac9A755fd29B2688956BD959F933F8': 0.005,
          '0x55d398326f99059fF775485246999027B3197955': 0.005,
        },
        '0x89': {
          '0x0000000000000000000000000000000000001010': 0.005,
          '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174': 0.005,
          '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359': 0.005,
          '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619': 0.005,
          '0xc2132D05D31c914a87C6611C10748AEb04B58e8F': 0.005,
        },
      },
      relayDisabledGasStationChains: [],
      bufferSubsequent: 0.05,
      allowedPredictWithdrawTokens: {
        '0x89': [
          '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
          '0x0000000000000000000000000000000000000000',
          '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619',
        ],
        '0x1': [
          '0x0000000000000000000000000000000000000000',
          '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
        ],
        '0x38': [
          '0x0000000000000000000000000000000000000000',
          '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_dapps: {
    name: 'confirmations_pay_dapps',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_extended: {
    name: 'confirmations_pay_extended',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      payStrategies: {
        relay: {
          atomicMaxEnabled: {
            default: false,
            transactionTypes: {
              moneyAccountDeposit: true,
            },
          },
          gaslessEnabled: true,
        },
      },
      prefilledAmount: {
        default: {
          enabled: false,
        },
        overrides: {
          perpsDeposit: {
            enabled: false,
          },
          moneyAccountDeposit: {
            enabled: true,
          },
        },
      },
      defaultPaySelectedSection: {
        perpsWithdraw: 'money-account',
      },
      depositLimit: {
        moneyAccountDeposit: 500000,
      },
      enableMoneyAccountTransactions: {
        perpsDeposit: true,
        perpsWithdraw: true,
      },
      excludeChainIdsFromInfura: ['0x8f'],
      maxBalanceRefreshInterval: {
        perpsWithdraw: 7000,
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_hardware: {
    name: 'confirmations_pay_hardware',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '13.55.0': {
          overrides: {
            musdConversion: {
              enabled: true,
            },
            moneyAccountDeposit: {
              enabled: true,
            },
          },
          default: {
            enabled: false,
          },
        },
        '0.0.0': {
          enabled: false,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_post_quote: {
    name: 'confirmations_pay_post_quote',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '13.43.0': {
          default: {
            enabled: true,
            hyperliquidActivationFee: {
              enabled: true,
            },
            tokens: {
              '0x1': [
                '0x0000000000000000000000000000000000000000',
                '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
                '0xdAC17F958D2ee523a2206206994597C13D831ec7',
                '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
                '0x6B175474E89094C44Da98b954EedeAC495271d0F',
              ],
              '0x1237': [
                '0x0000000000000000000000000000000000000000',
                '0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168',
              ],
              '0x2105': [
                '0x0000000000000000000000000000000000000000',
                '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
                '0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2',
              ],
              '0x38': [
                '0x0000000000000000000000000000000000000000',
                '0x55d398326f99059fF775485246999027B3197955',
                '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
              ],
              '0x89': [
                '0x0000000000000000000000000000000000001010',
                '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
                '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
                '0xc2132d05d31c914a87c6611c10748aeb04b58e8f',
                '0xC011a7E12a19f7B1f670d46F03B03f3342E82DFB',
              ],
              '0x8f': [
                '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                '0x754704Bc059F8C67012fEd69BC8A327a5aafb603',
              ],
              '0xa4b1': [
                '0x0000000000000000000000000000000000000000',
                '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
                '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
                '0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f',
              ],
              '0xe708': [
                '0x0000000000000000000000000000000000000000',
                '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
                '0x176211869cA2b568f2A7D4EE941E073a821EE1ff',
              ],
            },
          },
          overrides: {
            perpsWithdraw: {
              hyperliquidActivationFee: {
                enabled: true,
              },
              enabled: true,
            },
          },
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_rpc: {
    name: 'confirmations_pay_rpc',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      dapps: {
        'https://va-mmcx-terminal.vercel.app': {
          allowedTypes: ['perpsDeposit', 'perpsWithdraw'],
        },
        'http://localhost': {
          allowedTypes: ['perpsDeposit', 'perpsWithdraw'],
        },
        'https://terminal.metamask.com': {
          allowedTypes: ['perpsDeposit', 'perpsWithdraw'],
        },
      },
      allowedTypes: ['perpsDeposit', 'perpsWithdraw'],
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_pay_tokens: {
    name: 'confirmations_pay_tokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumRequiredTokenBalance: 10,
      preferredTokens: {
        default: [],
        overrides: {
          moneyAccountDeposit: [
            {
              name: 'ETH',
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x1',
            },
            {
              chainId: '0x1',
              name: 'USDC',
              address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eb48',
            },
            {
              chainId: '0xa4b1',
              name: 'USDC',
              address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
            },
            {
              name: 'USDT',
              address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
              chainId: '0x1',
            },
            {
              name: 'USDT',
              address: '0x55d398326f99059fF775485246999027B3197955',
              chainId: '0x38',
            },
            {
              name: 'ETH',
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0xa4b1',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x2105',
              name: 'ETH',
            },
            {
              address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
              chainId: '0xa4b1',
              name: 'USDT',
            },
            {
              address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
              chainId: '0x38',
              name: 'USDC',
            },
            {
              name: 'BNB',
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x38',
            },
            {
              name: 'POL',
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x89',
            },
            {
              name: 'MUSD',
              address: '0xe2fceAc20813592220b8C56999000d08C7844E6c',
              chainId: '0x1',
            },
            {
              address: '0xaca92e438df0b2401ff60da7e4337b687a2435da',
              chainId: '0x1',
              name: 'mUSD',
            },
            {
              address: '0x98c23e9d8f34fefb1b7bd6a91b7ff122f4e16f5c',
              chainId: '0x1',
              name: 'aEthUSDC',
            },
            {
              chainId: '0x1',
              name: 'aEthUSDT',
              address: '0x23878914efe38d27c4d67ab83ed1b93a74d4086a',
            },
            {
              address: '0x6b175474e89094c44da98b954eedeac495271d0f',
              chainId: '0x1',
              name: 'DAI',
            },
            {
              chainId: '0x1',
              name: 'aEthDAI',
              address: '0x018008bfb33d285247a21d44e50697654f754e63',
            },
            {
              address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
              chainId: '0x2105',
              name: 'USDC',
            },
            {
              chainId: '0x2105',
              name: 'aBasUSDC',
              address: '0x4e65fe4dba92790696d040ac24aa414708f5c0ab',
            },
            {
              chainId: '0x38',
              name: 'aBnbUSDC',
              address: '0x00901a076785e0906d1028c7d6372d247bec7d61',
            },
            {
              address: '0xa9251ca9de909cb71783723713b21e4233fbf1b1',
              chainId: '0x38',
              name: 'aBnbUSDT',
            },
            {
              chainId: '0x8f',
              name: 'USDC',
              address: '0x754704bc059f8c67012fed69bc8a327a5aafb603',
            },
            {
              name: 'mUSD',
              address: '0xaca92e438df0b2401ff60da7e4337b687a2435da',
              chainId: '0x8f',
            },
            {
              address: '0x724dc807b04555b71ed48a6896b6f41593b8c637',
              chainId: '0xa4b1',
              name: 'aArbUSDC',
            },
            {
              name: 'mUSD',
              address: '0xaca92e438df0b2401ff60da7e4337b687a2435da',
              chainId: '0xe708',
            },
          ],
          perpsDeposit: [
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x1',
              name: 'ETH',
            },
            {
              address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eb48',
              chainId: '0x1',
              name: 'USDC',
            },
            {
              name: 'USDC',
              address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
              chainId: '0xa4b1',
            },
            {
              name: 'USDT',
              address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
              chainId: '0x1',
            },
            {
              chainId: '0x38',
              name: 'USDT',
              address: '0x55d398326f99059fF775485246999027B3197955',
            },
            {
              chainId: '0xa4b1',
              name: 'ETH',
              address: '0x0000000000000000000000000000000000000000',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x2105',
              name: 'ETH',
            },
            {
              address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
              chainId: '0xa4b1',
              name: 'USDT',
            },
            {
              address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
              chainId: '0x38',
              name: 'USDC',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x38',
              name: 'BNB',
            },
            {
              address: '0x0000000000000000000000000000000000000000',
              chainId: '0x89',
              name: 'POL',
            },
            {
              chainId: '0x1',
              name: 'MUSD',
              address: '0xe2fceAc20813592220b8C56999000d08C7844E6c',
            },
          ],
          perpsWithdraw: [
            {
              address: '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
              chainId: '0x1',
              name: 'mUSD',
            },
          ],
        },
      },
      blockedTokens: {
        default: {
          chainIds: ['0xaa36a7', '0xe705', '0x4cef52', '0x531'],
          tokens: [
            {
              chainId: '0x1',
              address: '0x66a3c2fa3e467aa586e90912f977e648589cabaf',
            },
            {
              address: '0x1D2F0da169ceB9fC7B3144628dB156f3F6c60dBE',
              chainId: '0x38',
            },
            {
              chainId: '0x38',
              address: '0x5ca42204cdaa70d5c773946e69de942b85ca6706',
            },
            {
              address: '0x683e9dcf085e5efcc7925858aace94d4b8882024',
              chainId: '0x38',
            },
            {
              chainId: '0x38',
              address: '0xe90d1567ecEF9282CC1AB348D9e9E2ac95659B99',
            },
            {
              address: '0xEF1f39d8391cdDcaee62b8b383cB992F46a6ce4f',
              chainId: '0x38',
            },
            {
              address: '0xf0f9D895aCa5c8678f706FB8216fa22957685A13',
              chainId: '0x1',
            },
            {
              address: '0xb1ced2e320e3f4c8e3511b1dc59203303493f382',
              chainId: '0x38',
            },
            {
              address: '0x73a15fed60bf67631dc6cd7bc5b6e8da8190acf5',
              chainId: '0x1',
            },
            {
              address: '0xfecbda1b8dbd73c4eea7843c04db816107fa6666',
              chainId: '0x38',
            },
            {
              address: '0x8C907e0a72C3d55627E853f4ec6a96b0C8771145',
              chainId: '0x38',
            },
            {
              address: '0x619940C0F69f1612245f94b7659403623239Fb20',
              chainId: '0x38',
            },
            {
              chainId: '0x8f',
              address: '0x0000000000000000000000000000000000000000',
            },
          ],
        },
        overrides: {
          perpsDeposit: {
            chainIds: ['0xaa36a7', '0xe705', '0x4cef52', '0x531'],
            tokens: [
              {
                address: '0x33A3d962955A3862C8093D1273344719f03cA17C',
                chainId: '0x38',
              },
              {
                chainId: '0x1',
                address: '0x66a3c2fa3e467aa586e90912f977e648589cabaf',
              },
              {
                address: '0x1D2F0da169ceB9fC7B3144628dB156f3F6c60dBE',
                chainId: '0x38',
              },
              {
                chainId: '0x38',
                address: '0x5ca42204cdaa70d5c773946e69de942b85ca6706',
              },
              {
                address: '0x683e9dcf085e5efcc7925858aace94d4b8882024',
                chainId: '0x38',
              },
              {
                address: '0xe90d1567ecEF9282CC1AB348D9e9E2ac95659B99',
                chainId: '0x38',
              },
              {
                address: '0xEF1f39d8391cdDcaee62b8b383cB992F46a6ce4f',
                chainId: '0x38',
              },
              {
                chainId: '0x1',
                address: '0xf0f9D895aCa5c8678f706FB8216fa22957685A13',
              },
              {
                address: '0xb1ced2e320e3f4c8e3511b1dc59203303493f382',
                chainId: '0x38',
              },
              {
                address: '0x73a15fed60bf67631dc6cd7bc5b6e8da8190acf5',
                chainId: '0x1',
              },
              {
                address: '0xfecbda1b8dbd73c4eea7843c04db816107fa6666',
                chainId: '0x38',
              },
              {
                address: '0x8C907e0a72C3d55627E853f4ec6a96b0C8771145',
                chainId: '0x38',
              },
              {
                address: '0x619940C0F69f1612245f94b7659403623239Fb20',
                chainId: '0x38',
              },
              {
                address: '0x0000000000000000000000000000000000000000',
                chainId: '0x8f',
              },
            ],
          },
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_relay_fixed_spread: {
    name: 'confirmations_relay_fixed_spread',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      tokens: {
        eth_dai: '0x6b175474e89094c44da98b954eedeac495271d0f',
        monad_usdc: '0x754704bc059f8c67012fed69bc8a327a5aafb603',
        arbitrum_usdc: '0xaf88d065e77c8cc2239327c5edb3a432268e5831',
        base_usdc: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
        musd: '0xaca92e438df0b2401ff60da7e4337b687a2435da',
        arbitrum_ausdcn: '0x724dc807b04555b71ed48a6896b6f41593b8c637',
        eth_usdt: '0xdac17f958d2ee523a2206206994597c13d831ec7',
        base_ausdc: '0x4e65fe4dba92790696d040ac24aa414708f5c0ab',
        bsc_usdt: '0x55d398326f99059ff775485246999027b3197955',
        bsc_ausdc: '0x00901a076785e0906d1028c7d6372d247bec7d61',
        bsc_ausdt: '0xa9251ca9de909cb71783723713b21e4233fbf1b1',
        eth_adai: '0x018008bfb33d285247a21d44e50697654f754e63',
        eth_ausdc: '0x98c23e9d8f34fefb1b7bd6a91b7ff122f4e16f5c',
        eth_ausdt: '0x23878914efe38d27c4d67ab83ed1b93a74d4086a',
        bsc_usdc: '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d',
        eth_usdc: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
      },
      chains: {
        monad: '0x8f',
        arbitrum: '0xa4b1',
        base: '0x2105',
        bsc: '0x38',
        eth: '0x1',
        linea: '0xe708',
      },
      routes: [
        ['monad', 'musd', 'monad', 'musd'],
        ['monad', 'monad_usdc', 'monad', 'musd'],
        ['arbitrum', 'arbitrum_usdc', 'monad', 'musd'],
        ['arbitrum', 'arbitrum_ausdcn', 'monad', 'musd'],
        ['base', 'base_usdc', 'monad', 'musd'],
        ['base', 'base_ausdc', 'monad', 'musd'],
        ['bsc', 'bsc_usdc', 'monad', 'musd'],
        ['bsc', 'bsc_ausdc', 'monad', 'musd'],
        ['eth', 'eth_usdc', 'monad', 'musd'],
        ['eth', 'eth_ausdc', 'monad', 'musd'],
        ['eth', 'eth_dai', 'monad', 'musd'],
        ['eth', 'eth_adai', 'monad', 'musd'],
        ['eth', 'musd', 'monad', 'musd'],
        ['linea', 'musd', 'monad', 'musd'],
      ],
    },
    status: FeatureFlagStatus.Active,
  },

  confirmations_revoke_approvals: {
    name: 'confirmations_revoke_approvals',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '0.0.0': {
          enabled: false,
        },
        '13.62.0': {
          enabled: true,
          ignoredOrigins: [],
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  corePlatformRpcFailoverForceEnabled: {
    name: 'corePlatformRpcFailoverForceEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  corePlatformRpcFailoverMode: {
    name: 'corePlatformRpcFailoverMode',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: 'enabled',
    status: FeatureFlagStatus.Active,
  },

  coreUxBalanceBreakdown: {
    name: 'coreUxBalanceBreakdown',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '13.62.0',
    },
    status: FeatureFlagStatus.Active,
  },

  coreUxHyperliquidConnectionBar: {
    name: 'coreUxHyperliquidConnectionBar',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.61.0',
    },
    status: FeatureFlagStatus.Active,
  },

  coreCEUX1492AbtestWideScreenRedesign: {
    name: 'coreCEUX1492AbtestWideScreenRedesign',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '13.59.0': [
          {
            scope: {
              type: 'threshold',
              value: 0.9,
            },
            name: 'control',
          },
          {
            scope: {
              value: 1,
              type: 'threshold',
            },
            name: 'treatment',
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  coreExtensionUxCeux1024AbtestReferralUi: {
    name: 'coreExtensionUxCeux1024AbtestReferralUi',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [],
    status: FeatureFlagStatus.Active,
  },

  coreExtensionUxCeux1096AbtestReferralUi: {
    name: 'coreExtensionUxCeux1096AbtestReferralUi',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'control',
        scope: {
          type: 'threshold',
          value: 0.5,
        },
      },
      {
        scope: {
          type: 'threshold',
          value: 1,
        },
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  coreExtensionUxCeux1141AbtestBottomNav: {
    name: 'coreExtensionUxCeux1141AbtestBottomNav',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'control',
        scope: {
          value: 0,
          type: 'threshold',
        },
      },
      {
        scope: {
          value: 1,
          type: 'threshold',
        },
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  dappOpenSidepanelEnabled: {
    name: 'dappOpenSidepanelEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.44.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  defiControllerV2: {
    name: 'defiControllerV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '13.41.0': {
          enabled: false,
        },
        '13.47.0': [
          {
            scope: {
              type: 'threshold',
              value: 1,
            },
            thresholdName: 'feature is ON',
            thresholdVersion: 2,
            value: {
              pollInterval: 5000,
              enabled: true,
              maxAttempts: 5,
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  earnMerklCampaignClaiming: {
    name: 'earnMerklCampaignClaiming',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.24.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyAssetOverviewBalanceCtaEnabled: {
    name: 'earnMoneyAssetOverviewBalanceCtaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.57.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyDepositCtaTokenAddresses: {
    name: 'earnMoneyDepositCtaTokenAddresses',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0x89': [
        '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
        '0xA4D94019934D8333Ef880ABFFbF2FDd611C762BD',
      ],
      '0x8f': [
        '0x754704Bc059F8C67012fEd69BC8A327a5aafb603',
        '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
      ],
      '0xa4b1': [
        '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
        '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
        '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1',
        '0x625E7708f30cA75bfd92586e17077590C60eb4cD',
        '0x724dc807b04555b71ed48a6896b6f41593b8c637',
        '0x46850aD61C2B7d64d08c9C754F45254596696984',
      ],
      '0xe708': [
        '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
        '0x176211869cA2b568f2A7D4EE941E073a821EE1ff',
        '0xA219439258ca9da29E9Cc4cE5596924745e12B93',
        '0x4AF15ec2A0BD43Db75dd04E62FAA3B8EF36b00d5',
        '0x374D7860c4f2f604De0191298dD393703Cce84f3',
      ],
      '0x1': [
        '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
        '0xdAC17F958D2ee523a2206206994597C13D831ec7',
        '0x6B175474E89094C44Da98b954EedeAC495271d0F',
        '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
        '0x98C23E9d8f34FEFb1B7BD6a91B7FF122F4e16F5c',
        '0x23878914EFE38d27C4D67Ab83ed1b93A74D4086a',
        '0x018008bfb33d285247A21d44E50697654f754e63',
        '0x6c3ea9036406852006290770BEdFcAbA0e23A0e8',
      ],
      '0x2105': [
        '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
        '0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2',
        '0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb',
        '0x4e65fE4DbA92790696d040ac24Aa414708F5c0AB',
      ],
      '0x38': [
        '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        '0x55d398326f99059fF775485246999027B3197955',
        '0x00901a076785e0906d1028c7d6372d247bec7d61',
        '0xa9251ca9DE909CB71783723713B21E4233fbf1B1',
      ],
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyEarnBannerEnabled: {
    name: 'earnMoneyEarnBannerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyEarningSectionEnabled: {
    name: 'earnMoneyEarningSectionEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyTokenListItemCtaEnabled: {
    name: 'earnMoneyTokenListItemCtaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.57.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMoneyVaultApyControl: {
    name: 'earnMoneyVaultApyControl',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      premiumVaultApyFallback: 0,
      vaultApyFallback: 0,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionAssetOverviewCtaEnabled: {
    name: 'earnMusdConversionAssetOverviewCtaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '0.0.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionCtaTokens: {
    name: 'earnMusdConversionCtaTokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0x1': ['USDC', 'USDT', 'DAI'],
      '0xe708': ['USDC', 'USDT', 'DAI'],
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionFlowEnabled: {
    name: 'earnMusdConversionFlowEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.44.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionGeoBlockedCountries: {
    name: 'earnMusdConversionGeoBlockedCountries',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      blockedRegions: ['GB'],
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionMinAssetBalanceRequired: {
    name: 'earnMusdConversionMinAssetBalanceRequired',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: 0.01,
    status: FeatureFlagStatus.Active,
  },

  earnMusdConversionTokenListItemCtaEnabled: {
    name: 'earnMusdConversionTokenListItemCtaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConvertibleTokensAllowlist: {
    name: 'earnMusdConvertibleTokensAllowlist',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0x1': ['USDC', 'USDT', 'DAI'],
      '0xe708': ['USDC', 'USDT', 'DAI'],
    },
    status: FeatureFlagStatus.Active,
  },

  earnMusdConvertibleTokensBlocklist: {
    name: 'earnMusdConvertibleTokensBlocklist',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {},
    status: FeatureFlagStatus.Active,
  },

  earnMusdCtaEnabled: {
    name: 'earnMusdCtaEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.24.0',
    },
    status: FeatureFlagStatus.Active,
  },

  earnCONF1385AbtestPrefilledMaxAmount: {
    name: 'earnCONF1385AbtestPrefilledMaxAmount',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  enableFiatToggle: {
    name: 'enableFiatToggle',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  enabledAdvancedPermissions: {
    name: 'enabledAdvancedPermissions',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      permissions: [
        'native-token-stream',
        'native-token-periodic',
        'native-token-allowance',
        'erc20-token-stream',
        'erc20-token-periodic',
        'erc20-token-allowance',
        'token-approval-revocation',
      ],
    },
    status: FeatureFlagStatus.Active,
  },

  extensionTrustAndSecurityTdp: {
    name: 'extensionTrustAndSecurityTdp',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.44.0',
    },
    status: FeatureFlagStatus.Active,
  },

  extensionUxActiveDomainMetrics: {
    name: 'extensionUxActiveDomainMetrics',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.36.0',
      value: [
        'x.com',
        'twitter.com',
        'stocktwits.com',
        'uniswap.org',
        'opensea.io',
        'hyperliquid.xyz',
        'pancakeswap.finance',
        'aave.com',
        'relay.link',
        'jumper.xyz',
        'polymarket.com',
        'ponsfamily.com',
        'safe.global',
        'lighter.xyz',
        'revoke.cash',
        'finance.yahoo.com',
        'tradingview.com',
        'finviz.com',
        'seekingalpha.com',
        'investing.com',
        'nasdaq.com',
        'cnbc.com',
        'marketwatch.com',
        'benzinga.com',
        'barchart.com',
        'tipranks.com',
        'stockanalysis.com',
        'zacks.com',
        'morningstar.com',
        'simplywall.st',
        'macrotrends.net',
        'fool.com',
        'barrons.com',
        'bloomberg.com',
        'koyfin.com',
        'unusualwhales.com',
        'coinmarketcap.com',
        'coingecko.com',
        'defillama.com',
        'reddit.com',
      ],
    },
    status: FeatureFlagStatus.Active,
  },

  extensionUxActivityListRedesign: {
    name: 'extensionUxActivityListRedesign',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.36.0',
    },
    status: FeatureFlagStatus.Active,
  },

  extensionUxChainlistV2: {
    name: 'extensionUxChainlistV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.54.0',
    },
    status: FeatureFlagStatus.Active,
  },

  extensionUxNetworkManagement: {
    name: 'extensionUxNetworkManagement',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.38.0',
    },
    status: FeatureFlagStatus.Active,
  },

  extensionUxTokenManagementFilter: {
    name: 'extensionUxTokenManagementFilter',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.33.0',
    },
    status: FeatureFlagStatus.Active,
  },

  extensionBasicFunctionalityToggle: {
    name: 'extensionBasicFunctionalityToggle',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.50.0',
    },
    status: FeatureFlagStatus.Active,
  },

  extensionRegionFormatting: {
    name: 'extensionRegionFormatting',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.62.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  extensionSkipTransactionStatusPage: {
    name: 'extensionSkipTransactionStatusPage',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.32.0',
    },
    status: FeatureFlagStatus.Active,
  },

  extensionTransactionLabels: {
    name: 'extensionTransactionLabels',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  extensionUXSearch: {
    name: 'extensionUXSearch',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.45.0',
    },
    status: FeatureFlagStatus.Active,
  },

  extensionUpdatePromptDeprecatedVersion: {
    name: 'extensionUpdatePromptDeprecatedVersion',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: '0.0.0',
    status: FeatureFlagStatus.Active,
  },

  extensionUpdatePromptOnAnyRoute: {
    name: 'extensionUpdatePromptOnAnyRoute',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  extensionUpdatePromptOnNotification: {
    name: 'extensionUpdatePromptOnNotification',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  extensionUxChainlist: {
    name: 'extensionUxChainlist',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.41.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  extensionUxHyperliquidDepositPrompt: {
    name: 'extensionUxHyperliquidDepositPrompt',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.49.0',
    },
    status: FeatureFlagStatus.Active,
  },

  extensionUxTransactionEventToast: {
    name: 'extensionUxTransactionEventToast',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.36.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  ledgerDmk: {
    name: 'ledgerDmk',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      featureVersion: null,
      minimumVersion: null,
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  mfaUiKit: {
    name: 'mfaUiKit',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.55.0',
      enabled: true,
      methods: ['email_otp'],
    },
    status: FeatureFlagStatus.Active,
  },

  moneyAccountBalanceSource: {
    name: 'moneyAccountBalanceSource',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: 'rpc',
    status: FeatureFlagStatus.Active,
  },

  moneyAccountChompConfig: {
    name: 'moneyAccountChompConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      baseUrl: 'https://chomp.api.cx.metamask.io',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyAccountGeoBlockedCountries: {
    name: 'moneyAccountGeoBlockedCountries',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      blockedRegions: ['GB'],
    },
    status: FeatureFlagStatus.Active,
  },

  moneyAccountPremiumVaultConfig: {
    name: 'moneyAccountPremiumVaultConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      underlyingToken: '',
      accountantAddress: '',
      boringVault: '',
      chainId: '',
      lensAddress: '',
      tellerAddress: '',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyAccountVaultConfig: {
    name: 'moneyAccountVaultConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      boringVault: '0x1C8a336051D2024E318A229d01F9F6CF96efD316',
      chainId: '0x8f',
      lensAddress: '0xa3b5f71AB29BA99B9750327575Dcc456CadC550b',
      tellerAddress: '0xB30755C750E0A7E5BeD3dDAf0D9948Cf2b1CDc87',
      underlyingToken: '0xacA92E438df0B2401fF60dA7E4337B687a2435DA',
      accountantAddress: '0x98A45D90E81849a5743241d3ff765F9Fd788206a',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyBalanceShowMusdLabel: {
    name: 'moneyBalanceShowMusdLabel',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  moneyEnableActivityDetails: {
    name: 'moneyEnableActivityDetails',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: true,
    status: FeatureFlagStatus.Active,
  },

  moneyEnableHistoricalVaultShareValuations: {
    name: 'moneyEnableHistoricalVaultShareValuations',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  moneyEnableMoneyAccount: {
    name: 'moneyEnableMoneyAccount',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.52.0',
    },
    status: FeatureFlagStatus.Active,
  },

  moneyHomeScreenCardEnabled: {
    name: 'moneyHomeScreenCardEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  networkAssetsSnapsMigrationSolana: {
    name: 'networkAssetsSnapsMigrationSolana',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '13.56.0': {
          stage: 1,
          featureVersion: '1',
          minimumSnapVersion: '7.2.0',
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  networkAssetsSnapsMigrationStellar: {
    name: 'networkAssetsSnapsMigrationStellar',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '13.56.0': {
          featureVersion: '1',
          minimumSnapVersion: '2.0.0',
          stage: 1,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  networkAssetsSnapsMigrationTron: {
    name: 'networkAssetsSnapsMigrationTron',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '13.56.0': {
          featureVersion: '1',
          minimumSnapVersion: '4.3.0',
          stage: 1,
        },
      },
    },
    status: FeatureFlagStatus.Active,
  },

  perpsCrossMarginEnabled: {
    name: 'perpsCrossMarginEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.30.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsHip3BlocklistMarkets: {
    name: 'perpsHip3BlocklistMarkets',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: '',
    status: FeatureFlagStatus.Active,
  },

  perpsPerpTradingGeoBlockedCountriesV2: {
    name: 'perpsPerpTradingGeoBlockedCountriesV2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      blockedRegions: ['BE', 'US', 'CA-ON', 'GB', 'CU', 'IR', 'KP', 'SY'],
    },
    status: FeatureFlagStatus.Active,
  },

  perpsPerpTradingServiceInterruptionBannerEnabled: {
    name: 'perpsPerpTradingServiceInterruptionBannerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '0.0.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsSlippageConfig2: {
    name: 'perpsSlippageConfig2',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.30.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsClosePositionLimitOrderEnabled: {
    name: 'perpsClosePositionLimitOrderEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.42.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsOrderBookEnabled: {
    name: 'perpsOrderBookEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.43.0',
    },
    status: FeatureFlagStatus.Active,
  },

  perpsShowFullAssetNames: {
    name: 'perpsShowFullAssetNames',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.40.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTAT3382AbtestTabBadge: {
    name: 'perpsTAT3382AbtestTabBadge',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      versions: {
        '13.39.0': [
          {
            scope: {
              type: 'threshold',
              value: 1,
            },
            name: 'control',
          },
          {
            name: 'treatment',
            scope: {
              type: 'threshold',
              value: 1,
            },
          },
        ],
      },
    },
    status: FeatureFlagStatus.Active,
  },

  perpsTerminalBackendEnabled: {
    name: 'perpsTerminalBackendEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.40.0',
    },
    status: FeatureFlagStatus.Active,
  },

  productSafetyScamQuestionnaireEnabled: {
    name: 'productSafetyScamQuestionnaireEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'control',
        scope: {
          value: 0,
          type: 'threshold',
        },
      },
      {
        scope: {
          value: 1,
          type: 'threshold',
        },
        value: [
          'alfcasino-9672.com',
          'alfcasino.cz',
          'ardovextrade.com',
          'atlas-system.tech',
          'aurum.foundation',
          'bitnest.fi',
          'bitnest.finance',
          'coinpool.app',
          'defipulsex.com',
          'digitalglobetrust.com',
          'eth-et3.vip',
          'ethton.vip',
          'fusion-lots.com',
          'helpry.jp',
          'icb.community',
          'mak3-eth.vip',
          'marketsmaven.live',
          'merax.app',
          'mintora-nft.com',
          'neyro.network',
          'netmeta.icu',
          'nba-limited.app',
          'nodefi99.xyz',
          'ocdashboard.lol',
          'ocdashboard.vip',
          'open-gpt.world',
          'opus-finance.online',
          'optionsmarketpro.com',
          'patrimonialsrl.com',
          'tellidex.io',
          'titancreditfx.com',
          'veltrixfx.trade',
          'vortexax.com',
          'web3portal.partners',
        ],
        name: 'treatment',
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  rampsEnabled: {
    name: 'rampsEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.48.0',
    },
    status: FeatureFlagStatus.Active,
  },

  rampsServiceDisruption: {
    name: 'rampsServiceDisruption',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  rewardsMoneyControllerEnabled: {
    name: 'rewardsMoneyControllerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.0.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },

  sentry: {
    name: 'sentry',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      persistenceWriteSampleRate: 0.0001,
      transactionSampleRates: {
        'Swap Quote Fetch': 0.005,
      },
    },
    status: FeatureFlagStatus.Active,
  },

  settingsRedesign: {
    name: 'settingsRedesign',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: false,
    status: FeatureFlagStatus.Active,
  },

  smartTransactionsAllowedRpcHosts: {
    name: 'smartTransactionsAllowedRpcHosts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      '.infura.io',
      '.binance.org',
      'mainnet.base.org',
      'rpc.linea.build',
    ],
    status: FeatureFlagStatus.Active,
  },

  stableTokens: {
    name: 'stableTokens',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      '0x2105': [
        '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
        '0x4e65fe4dba92790696d040ac24aa414708f5c0ab',
      ],
      '0x38': [
        '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d',
        '0x00901a076785e0906d1028c7d6372d247bec7d61',
        '0x55d398326f99059ff775485246999027b3197955',
        '0xa9251ca9de909cb71783723713b21e4233fbf1b1',
      ],
      '0x8f': [
        '0x754704bc059f8c67012fed69bc8a327a5aafb603',
        '0xaca92e438df0b2401ff60da7e4337b687a2435da',
      ],
      '0xa4b1': [
        '0xaf88d065e77c8cc2239327c5edb3a432268e5831',
        '0x724dc807b04555b71ed48a6896b6f41593b8c637',
      ],
      '0xe708': ['0xaca92e438df0b2401ff60da7e4337b687a2435da'],
      '0x1': [
        '0xaca92e438df0b2401ff60da7e4337b687a2435da',
        '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
        '0x98c23e9d8f34fefb1b7bd6a91b7ff122f4e16f5c',
        '0xdac17f958d2ee523a2206206994597c13d831ec7',
        '0x23878914efe38d27c4d67ab83ed1b93a74d4086a',
        '0x6b175474e89094c44da98b954eedeac495271d0f',
        '0x018008bfb33d285247a21d44e50697654f754e63',
      ],
    },
    status: FeatureFlagStatus.Active,
  },

  stellarAccounts: {
    name: 'stellarAccounts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.50.0',
    },
    status: FeatureFlagStatus.Active,
  },

  stxMigrationBatchStatus: {
    name: 'stxMigrationBatchStatus',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        value: true,
        name: 'sentinel on',
        scope: {
          type: 'threshold',
          value: 1,
        },
      },
      {
        name: 'sentinel off',
        scope: {
          type: 'threshold',
          value: 0,
        },
        value: false,
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  stxMigrationCancel: {
    name: 'stxMigrationCancel',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'sentinel on',
        scope: {
          type: 'threshold',
          value: 1,
        },
        value: true,
      },
      {
        value: false,
        name: 'sentinel off',
        scope: {
          value: 0,
          type: 'threshold',
        },
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  stxMigrationGetFees: {
    name: 'stxMigrationGetFees',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        scope: {
          value: 1,
          type: 'threshold',
        },
        value: true,
        name: 'sentinel on',
      },
      {
        name: 'sentinel off',
        scope: {
          type: 'threshold',
          value: 0,
        },
        value: false,
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  stxMigrationSubmitTransactions: {
    name: 'stxMigrationSubmitTransactions',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [
      {
        name: 'sentinel on',
        scope: {
          value: 1,
          type: 'threshold',
        },
        value: true,
      },
      {
        name: 'sentinel off',
        scope: {
          type: 'threshold',
          value: 0,
        },
        value: false,
      },
    ],
    status: FeatureFlagStatus.Active,
  },

  swapsChainValueOrderOverride: {
    name: 'swapsChainValueOrderOverride',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      positionOverrides: [],
    },
    status: FeatureFlagStatus.Active,
  },

  swapsRebateBannerEnabled: {
    name: 'swapsRebateBannerEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: true,
      minimumVersion: '13.57.0',
    },
    status: FeatureFlagStatus.Active,
  },

  swapsSWAPS4827AbtestChainValueOrder: {
    name: 'swapsSWAPS4827AbtestChainValueOrder',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: [],
    status: FeatureFlagStatus.Active,
  },

  tempoConfig: {
    name: 'tempoConfig',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  tokenDetailsAdvancedCharts: {
    name: 'tokenDetailsAdvancedCharts',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.61.0',
      enabled: false,
    },
    status: FeatureFlagStatus.Active,
  },

  tokenDetailsAdvancedChartsTheming: {
    name: 'tokenDetailsAdvancedChartsTheming',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      enabled: false,
      minimumVersion: '13.58.0',
    },
    status: FeatureFlagStatus.Active,
  },

  vipProgramEnabled: {
    name: 'vipProgramEnabled',
    type: FeatureFlagType.Remote,
    inProd: true,
    productionDefault: {
      minimumVersion: '13.36.0',
      enabled: true,
    },
    status: FeatureFlagStatus.Active,
  },
};

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Returns the production flag defaults in the raw API response format
 * (array of single-key objects), suitable for use by mock-e2e.js.
 *
 * Only includes remote flags that are in production.
 *
 * @returns Array of `{ flagName: value }` objects matching the client-config API format
 */
export function getProductionRemoteFlagApiResponse(): Json[] {
  return Object.values(FEATURE_FLAG_REGISTRY)
    .filter((entry) => entry.type === FeatureFlagType.Remote && entry.inProd)
    .map((entry) => ({ [entry.name]: entry.productionDefault }));
}

/**
 * Returns production flag defaults as a flat key-value map.
 * This is the "resolved" format used in Redux state (after the controller
 * processes the API response).
 *
 * Useful for assertions in E2E tests and for FixtureBuilder.withRemoteFeatureFlags().
 *
 * @returns Record of flag name to production default value
 */
export function getProductionRemoteFlagDefaults(): Record<string, Json> {
  const defaults: Record<string, Json> = {};
  for (const entry of Object.values(FEATURE_FLAG_REGISTRY)) {
    if (entry.type === FeatureFlagType.Remote && entry.inProd) {
      defaults[entry.name] = entry.productionDefault;
    }
  }
  return defaults;
}

/**
 * Gets a single registry entry by flag name.
 *
 * @param name - The flag identifier
 * @returns The registry entry, or undefined if not found
 */
export function getRegistryEntry(
  name: string,
): FeatureFlagRegistryEntry | undefined {
  return FEATURE_FLAG_REGISTRY[name];
}

/**
 * Returns all flag names in the registry.
 *
 * @returns Array of flag name strings
 */
export function getRegisteredFlagNames(): string[] {
  return Object.keys(FEATURE_FLAG_REGISTRY);
}

/**
 * Returns all registry entries matching the given status.
 *
 * @param status - The status to filter by
 * @returns Array of matching registry entries
 */
export function getRegistryEntriesByStatus(
  status: FeatureFlagStatus,
): FeatureFlagRegistryEntry[] {
  return Object.values(FEATURE_FLAG_REGISTRY).filter(
    (entry) => entry.status === status,
  );
}

/**
 * Returns all deprecated flags. Useful for tracking flags that need removal.
 *
 * @returns Array of deprecated registry entries
 */
export function getDeprecatedFlags(): FeatureFlagRegistryEntry[] {
  return getRegistryEntriesByStatus(FeatureFlagStatus.Deprecated);
}
