const path = require('path');

module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 8545,
      network_id: "*"
    },
    ropsten: {
      provider: () => new (require('truffle-hdwallet-provider'))(
        process.env.ETHEREUM_PRIVATE_KEY,
        "https://ropsten.infura.io/v3/" + process.env.INFURA_KEY
      ),
      network_id: 3,
      gas: 5500000,
      confirmations: 2,
      timeoutBlocks: 200,
      skipDryRun: true
    },
    mainnet: {
      provider: () => new (require('truffle-hdwallet-provider'))(
        process.env.ETHEREUM_PRIVATE_KEY,
        "https://mainnet.infura.io/v3/" + process.env.INFURA_KEY
      ),
      network_id: 1,
      gas: 5500000,
      confirmations: 2,
      timeoutBlocks: 200,
      skipDryRun: true
    }
  },

  compilers: {
    solc: {
      version: "0.8.0"
    }
  },

  db: {
    enabled: false
  }
};
