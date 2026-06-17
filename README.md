# Supply Chain Tracker

A blockchain-powered supply chain tracking system built with Ethereum, Node.js, and React.

## Features

- **Real-time Tracking**: Track products across the supply chain in real-time
- **Product Authentication**: Verify product authenticity using blockchain
- **Automated Alerts**: Get notified of delays, deviations, and damages
- **Location Tracking**: Record and monitor product locations with GPS coordinates
- **Transparent Ledger**: Immutable blockchain record of all supply chain events

## Tech Stack

- **Smart Contracts**: Solidity (Ethereum)
- **Backend**: Node.js with Express.js and Web3.js
- **Frontend**: React with React Router
- **Database**: MongoDB (optional, for caching)
- **Web3**: Web3.js for blockchain interaction

## Project Structure

```
supply-chain-tracker/
├── contracts/              # Smart contracts
│   └── SupplyChain.sol    # Main supply chain contract
├── backend/               # Node.js backend
│   ├── controllers/       # Request handlers
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── abi/               # Contract ABIs
│   ├── server.js          # Express server
│   ├── package.json
│   └── .env.example
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── hooks/         # Custom hooks
│   │   └── App.js
│   └── package.json
├── truffle-config.js      # Truffle configuration
├── tsconfig.json          # TypeScript config
└── README.md
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- Truffle Suite
- Ganache CLI or Ganache GUI
- MetaMask browser extension

### Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Update .env with your configuration
nano .env
```

### Frontend Setup

```bash
cd frontend
npm install

# Create .env file (if needed)
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

### Smart Contracts Deployment

```bash
# Compile contracts
truffle compile

# Deploy to local network
truffle migrate --network development

# Deploy to Ropsten testnet
truffle migrate --network ropsten
```

## Running the Application

### 1. Start Ganache (Local Blockchain)

```bash
ganache-cli
```

Or use Ganache GUI

### 2. Deploy Contracts

```bash
truffle migrate --network development
```

### 3. Start Backend Server

```bash
cd backend
npm start

# For development with auto-reload
npm run dev
```

Server runs on `http://localhost:5000`

### 4. Start Frontend

```bash
cd frontend
npm start
```

App runs on `http://localhost:3000`

## API Endpoints

### Products

- `POST /api/products` - Create new product
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products/:id/authenticate` - Authenticate product
- `PUT /api/products/:id/status` - Update product status

### Locations

- `POST /api/locations` - Record product location
- `GET /api/locations/:productId` - Get product tracking history

### Alerts

- `POST /api/alerts` - Create alert
- `GET /api/alerts/:productId` - Get product alerts
- `PUT /api/alerts/:productId/:alertIndex/resolve` - Resolve alert

## Smart Contract Functions

### Core Functions

- `createProduct(name, manufacturer, manufacturingDate)` - Create tracked product
- `authenticateProduct(productId)` - Mark product as authentic
- `updateProductStatus(productId, status)` - Update product status
- `recordLocation(productId, location, latitude, longitude)` - Record location
- `createAlert(productId, alertType, message)` - Create alert
- `resolveAlert(productId, alertIndex)` - Mark alert as resolved

### View Functions

- `getProduct(productId)` - Get product details
- `getProductLocations(productId)` - Get all locations for product
- `getProductAlerts(productId)` - Get all alerts for product
- `getTotalProducts()` - Get total product count

## Product Status Enum

- `0`: MANUFACTURED
- `1`: IN_TRANSIT
- `2`: IN_WAREHOUSE
- `3`: DELIVERED
- `4`: DAMAGED

## Alert Types

- `DELAY`: Product delayed from expected delivery
- `DEVIATION`: Product deviated from expected route
- `DAMAGE`: Product reported as damaged

## Environment Variables

### Backend (.env)

```
ETHEREUM_PRIVATE_KEY=your_private_key
RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=0x...
ETHEREUM_ADDRESS=0x...
NODE_ENV=development
PORT=5000
MONGODB_URL=mongodb://localhost:27017/supply-chain-tracker
JWT_SECRET=your_secret_key
```

### Frontend (.env)

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Usage Example

### Creating a Product

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Electronics Shipment",
    "manufacturer": "TechCorp Inc",
    "manufacturingDate": 1672531200
  }'
```

### Recording Location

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

### Creating Alert

```bash
curl -X POST http://localhost:5000/api/alerts \
  -H "Content-Type: application/json" \
  -d '{
    "productId": 0,
    "alertType": "DELAY",
    "message": "Package delayed at customs for 2 hours"
  }'
```

## Testing

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

## Deployment

### Smart Contracts

Deploy to Ethereum testnets or mainnet:

```bash
# Ropsten
truffle migrate --network ropsten

# Mainnet
truffle migrate --network mainnet
```

### Backend

Deploy to cloud services like:
- AWS EC2
- Heroku
- DigitalOcean
- Azure

### Frontend

Deploy static frontend to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## Security Considerations

- Never commit `.env` files with private keys
- Use environment variables for sensitive data
- Implement proper authorization and authentication
- Use HTTPS in production
- Validate all inputs on both backend and frontend
- Consider audit for smart contracts before mainnet deployment

## Gas Optimization

The smart contract is designed with gas efficiency in mind:
- Efficient data structures
- Minimal storage operations
- Batch operations where possible

## Future Enhancements

- IoT device integration
- Real-time notifications
- Advanced analytics dashboard
- Multi-signature authentication
- Cross-chain support
- Mobile app
- Machine learning for anomaly detection

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For support, email support@supplychain.com or open an issue on GitHub.

## Resources

- [Ethereum Documentation](https://ethereum.org/developers)
- [Web3.js Documentation](https://web3js.readthedocs.io/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [React Documentation](https://reactjs.org/)
- [Node.js Documentation](https://nodejs.org/)
- [Truffle Documentation](https://trufflesuite.com/docs/)
