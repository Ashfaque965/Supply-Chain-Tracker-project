# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (React)                          │
│  - Dashboard with product tracking visualization                │
│  - Create/manage products                                       │
│  - Real-time alert notifications                               │
│  - Location tracking map                                        │
└────────────────────┬────────────────────────────────────────────┘
                     │ HTTP REST API
┌────────────────────▼────────────────────────────────────────────┐
│                   Backend (Node.js/Express)                      │
│  - API Server with Route Handlers                               │
│  - Web3.js Integration for Blockchain                           │
│  - Transaction Management                                        │
│  - MongoDB Integration (optional caching)                        │
└────────────────────┬────────────────────────────────────────────┘
                     │ Web3.js
┌────────────────────▼────────────────────────────────────────────┐
│            Ethereum Blockchain Network                           │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │         Smart Contract: SupplyChain.sol                  │   │
│  │  - Product Registry & Authentication                     │   │
│  │  - Location Tracking & History                           │   │
│  │  - Alert Management                                      │   │
│  │  - Access Control & Authorization                        │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  Network Options:                                               │
│  - Local: Ganache (Development)                                │
│  - Testnet: Ropsten, Goerli                                   │
│  - Mainnet: Ethereum Mainnet                                  │
└───────────────────────────────────────────────────────────────────┘
```

## Component Interaction Flow

### Product Creation Flow
```
1. User enters product details in Create Product page
2. Frontend sends POST request to /api/products
3. Backend creates transaction using Web3.js
4. Smart Contract createProduct() is called
5. Transaction is mined on blockchain
6. Event: ProductCreated is emitted
7. Backend returns transaction hash to frontend
8. User is redirected to dashboard
```

### Location Tracking Flow
```
1. Supply chain personnel records location update
2. Frontend sends POST request to /api/locations
3. Backend calls recordLocation() contract function
4. GPS coordinates and location name are stored
5. Smart contract emits LocationUpdated event
6. Data is stored on immutable blockchain ledger
7. Frontend updates location history timeline
```

### Alert System Flow
```
1. Monitoring system detects delay/deviation/damage
2. Frontend sends POST request to /api/alerts
3. Backend creates alert record in smart contract
4. AlertCreated event is emitted
5. Real-time notification sent to dashboard
6. Alert appears in Alerts page
7. Authorized user can resolve alert
8. Alert marked as resolved on blockchain
```

## Data Structures

### Product
```solidity
struct Product {
    uint256 id;                    // Unique product identifier
    string name;                   // Product name
    string manufacturer;           // Manufacturing company
    uint256 manufacturingDate;     // Unix timestamp
    bool authenticated;            // Authentication status
    uint256 createdAt;             // Creation timestamp
    ProductStatus status;          // Current status (0-4)
}
```

### Location Record
```solidity
struct Location {
    uint256 productId;            // Reference to product
    string locationName;          // Location description
    string latitude;              // GPS latitude
    string longitude;             // GPS longitude
    uint256 timestamp;            // Recording timestamp
    address recordedBy;           // Address that recorded
}
```

### Alert
```solidity
struct Alert {
    uint256 id;                   // Alert identifier
    uint256 productId;            // Reference to product
    string alertType;             // Type: DELAY/DEVIATION/DAMAGE
    string message;               // Alert details
    uint256 createdAt;            // Creation timestamp
    bool resolved;                // Resolution status
}
```

## Authorization Model

- **Owner**: Full contract control, manage authorized users
- **Authorized Users**: Can create products, record locations, create/resolve alerts
- **Public**: Can only view product and alert data

## Gas Optimization Strategies

1. **Efficient Storage**: Use appropriate data types
2. **Event Logging**: Use events for data that doesn't need storage
3. **Mapping Usage**: Fast key-value lookups
4. **Batch Operations**: Group related operations
5. **Lazy Loading**: Load data on demand in frontend

## Security Measures

1. **Access Control**: Only authorized addresses can modify data
2. **Immutable Records**: Blockchain prevents tampering
3. **Event Auditing**: All changes logged via smart contract events
4. **Private Key Protection**: Environment variables, never commit keys
5. **HTTPS**: Always use in production
6. **Input Validation**: Server-side and contract-level validation

## Scalability Considerations

1. **Layer 2 Solutions**: Polygon, Arbitrum, Optimism
2. **Caching Layer**: MongoDB for frequently accessed data
3. **Off-chain Computation**: Process complex queries off-chain
4. **Batch Updates**: Group multiple transactions
5. **Database Indexing**: Optimize MongoDB queries

## Deployment Architecture

### Development
- Local Ganache network
- Single machine setup
- Full debugging capabilities

### Staging
- Ropsten/Goerli testnet
- Staging backend server
- Test environment data

### Production
- Mainnet or private network
- Multiple backend instances with load balancer
- CDN for frontend assets
- Database replication
- Monitoring and alerting
