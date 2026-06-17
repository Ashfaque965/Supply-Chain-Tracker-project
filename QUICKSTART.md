# Quick Start Guide

## Prerequisites

- Node.js v14+ and npm
- Git
- MetaMask browser extension
- Ganache CLI or GUI

## Setup Steps (5 minutes)

### 1. Clone/Extract Project
```bash
cd "Supply Chain Tracker project"
```

### 2. Install Dependencies

**Backend:**
```bash
cd backend
npm install
cd ..
```

**Frontend:**
```bash
cd frontend
npm install
cd ..
```

### 3. Start Ganache (Local Blockchain)
```bash
ganache-cli
```
Keep this terminal open. You'll see 10 accounts with 100 ETH each.

### 4. Deploy Smart Contract
In a new terminal:
```bash
truffle compile
truffle migrate --network development
```
Copy the deployed contract address from the output.

### 5. Configure Backend

Create `.env` file in backend folder:
```bash
cd backend
cp .env.example .env
```

Edit `.env` and update:
```
RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=0x... (from step 4)
ETHEREUM_ADDRESS=0x... (first account from Ganache)
ETHEREUM_PRIVATE_KEY=0x... (private key from Ganache)
```

### 6. Start Backend
```bash
npm start
# Should see: "Supply Chain Backend running on port 5000"
```

### 7. Configure Frontend

In a new terminal:
```bash
cd frontend
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

### 8. Start Frontend
```bash
npm start
# Should open http://localhost:3000 automatically
```

## First Steps in App

1. **Connect MetaMask**
   - Click "Connect Wallet"
   - Select a Ganache account

2. **Create a Product**
   - Go to "Create Product"
   - Enter product name and manufacturer
   - Click "Create Product"
   - Confirm MetaMask transaction

3. **View Dashboard**
   - See your product in the list
   - Click to view details
   - Check status and authentication

4. **Test Features**
   - Record locations
   - Create alerts
   - View tracking history

## Common Issues

### "Cannot find module 'web3'"
```bash
cd backend
npm install web3
```

### "Contract address is invalid"
- Make sure you're using correct address from deployment
- Check RPC_URL points to Ganache

### "MetaMask doesn't show network"
- Add Ganache as custom network in MetaMask
- Network: http://localhost:8545
- Chain ID: 5777

### Backend shows "Cannot connect to blockchain"
- Check Ganache is running
- Verify RPC_URL in .env
- Check contract address is deployed

## Testing API Endpoints

### Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "manufacturer": "Test Corp",
    "manufacturingDate": 1672531200
  }'
```

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Record Location
```bash
curl -X POST http://localhost:5000/api/locations \
  -H "Content-Type: application/json" \
  -d '{
    "productId": 0,
    "location": "Shanghai Port",
    "latitude": "31.2304",
    "longitude": "121.4737"
  }'
```

## Stop Services

Press `Ctrl+C` in each terminal to stop:
1. Frontend (`npm start`)
2. Backend (`npm start`)
3. Ganache (`ganache-cli`)

## Next Steps

- Read [ARCHITECTURE.md](ARCHITECTURE.md) for system design
- Check [README.md](README.md) for full documentation
- Explore [SupplyChain.sol](contracts/SupplyChain.sol) for contract details
- Review API examples in each controller file

## Useful Commands

```bash
# Backend
npm run dev          # Start with auto-reload
npm test             # Run tests

# Frontend
npm test             # Run tests
npm run build        # Create production build

# Contracts
truffle compile      # Compile contracts
truffle test         # Run contract tests
truffle migrate reset # Reset deployments
```

## Ganache Accounts (for testing)

First account (already configured):
```
Address: 0x627306090abaB3A6e1400e9345bC60c78a8BEf57
Private Key: 0xc87509a1c067bbde78beb793e6fa76530b6382a4c0241cdc130879874e1aa0f8e
```

## Frontend Navigation

- **Dashboard** (`/`): View all products
- **Create Product** (`/create`): Add new product
- **Product Details** (`/product/:id`): View product details, history, alerts
- **Alerts** (`/alerts`): System-wide alert management

## Production Deployment

Ready to go live?

1. Deploy contract to testnet/mainnet
2. Update contract address in backend .env
3. Deploy backend to cloud (AWS, Heroku, etc.)
4. Deploy frontend to CDN (Vercel, Netlify, etc.)
5. Configure domain and SSL
6. Update RPC_URL to use Infura or Alchemy

See [README.md](README.md) for detailed deployment instructions.
