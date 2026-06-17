# Smart Contract Development Guide

## Overview

The `SupplyChain.sol` smart contract manages the core logic for supply chain tracking on the Ethereum blockchain.

## Contract Features

### 1. Product Management
- Create products with manufacturer and date information
- Track product authentication status
- Monitor product status (Manufactured → In Transit → In Warehouse → Delivered/Damaged)

### 2. Location Tracking
- Record GPS coordinates and location name
- Timestamp all location updates
- Maintain complete history for each product
- Track which address recorded each location

### 3. Alert System
- Create alerts for DELAY, DEVIATION, and DAMAGE
- Resolve alerts as issues are addressed
- Maintain alert history linked to products

### 4. Access Control
- Owner can manage authorized users
- Only authorized addresses can modify data
- Public can view all data

## Key Functions

### Admin Functions
```solidity
function addAuthorizedUser(address _user)
function removeAuthorizedUser(address _user)
```

### Product Functions
```solidity
function createProduct(string name, string manufacturer, uint256 manufacturingDate)
function authenticateProduct(uint256 _productId)
function updateProductStatus(uint256 _productId, ProductStatus _status)
```

### Location Functions
```solidity
function recordLocation(uint256 _productId, string _location, 
                       string _latitude, string _longitude)
function getProductLocations(uint256 _productId)
```

### Alert Functions
```solidity
function createAlert(uint256 _productId, string _alertType, string _message)
function resolveAlert(uint256 _productId, uint256 _alertIndex)
function getProductAlerts(uint256 _productId)
```

### View Functions
```solidity
function getProduct(uint256 _productId)
function getTotalProducts()
function getTotalAlerts()
```

## Events

```solidity
event ProductCreated(uint256 indexed productId, string name, address indexed creator)
event ProductAuthenticated(uint256 indexed productId)
event LocationUpdated(uint256 indexed productId, string location, uint256 timestamp)
event StatusChanged(uint256 indexed productId, ProductStatus status)
event AlertCreated(uint256 indexed alertId, uint256 indexed productId, string alertType)
event AlertResolved(uint256 indexed alertId)
```

## Gas Optimization Tips

1. **Use Events**: Data logged via events is cheaper than storage
2. **Mapping Over Arrays**: O(1) lookup vs O(n)
3. **Indexed Parameters**: For efficient filtering in logs
4. **Batch Operations**: Combine related operations

## Testing

### Test with Truffle
```bash
truffle test
```

### Sample Test File Structure
```javascript
const SupplyChain = artifacts.require("SupplyChain");

contract("SupplyChain", accounts => {
  let instance;
  const owner = accounts[0];
  const authorized = accounts[1];

  beforeEach(async () => {
    instance = await SupplyChain.new();
  });

  it("should create product", async () => {
    await instance.addAuthorizedUser(authorized);
    const tx = await instance.createProduct("Test", "Mfg", 1672531200, 
                                           {from: authorized});
    assert.isTrue(tx.receipt.status);
  });
});
```

## Upgrading the Contract

### Pattern: Proxy Contract
For production deployments, consider using proxy patterns:
1. Deploy logic contract
2. Deploy proxy pointing to logic
3. Upgrade by pointing to new logic contract

### Migration Steps
```javascript
// In migrations/2_deploy_contracts.js
const SupplyChain = artifacts.require("SupplyChain");

module.exports = function(deployer) {
  deployer.deploy(SupplyChain);
};
```

## Auditing Considerations

Before mainnet deployment:
1. Get professional security audit
2. Test edge cases thoroughly
3. Check integer overflow/underflow (use SafeMath if Solidity < 0.8)
4. Verify access control implementation
5. Review gas costs

## Common Modifications

### Add Price Tracking
```solidity
struct Product {
    // ... existing fields
    uint256 price;
    address seller;
}
```

### Add Recipient Info
```solidity
struct Shipment {
    uint256 productId;
    address recipient;
    string recipientLocation;
    uint256 expectedDeliveryDate;
}
```

### Add Multi-Signature Approval
```solidity
mapping(uint256 => mapping(address => bool)) approvals;

function requiresApproval(uint256 _productId, address _approver)
```

## Contract Interaction Examples

### From Backend (Web3.js)
```javascript
const web3 = new Web3(rpcUrl);
const contract = new web3.eth.Contract(ABI, contractAddress);

// Call view function
const product = await contract.methods.getProduct(0).call();

// Send transaction
const tx = await contract.methods.createProduct(
  "Product", "Manufacturer", Date.now()
).send({ from: senderAddress, gas: 300000 });
```

### From Frontend (Web3.js via MetaMask)
```javascript
const contract = new web3.eth.Contract(ABI, contractAddress);

const tx = await contract.methods.recordLocation(
  productId, location, lat, lng
).send({ from: userAddress });

// Listen to events
contract.events.LocationUpdated({
  filter: { productId: productId }
}).on('data', (event) => {
  console.log('Location updated:', event.returnValues);
});
```

## Gas Cost Reference

Approximate gas costs:
- `createProduct`: 50,000 - 70,000 gas
- `recordLocation`: 40,000 - 60,000 gas
- `createAlert`: 30,000 - 50,000 gas
- `getProduct` (call): 0 gas (view function)

## Best Practices

1. **Security First**: Use established patterns and libraries
2. **Clear Comments**: Document complex logic
3. **Modular Design**: Break into smaller contracts if needed
4. **Comprehensive Testing**: Test happy path and edge cases
5. **Efficient Storage**: Use appropriate data types
6. **Event Logging**: Emit events for important state changes
7. **Access Control**: Implement proper authorization

## Troubleshooting

### "Revert: User not authorized"
- Make sure address is added via `addAuthorizedUser()`
- Check you're using correct address

### "Gas estimation failed"
- Check function requirements (product exists, etc.)
- Increase gas limit
- Check contract is deployed at address

### "Invalid product ID"
- Verify product was created successfully
- Check product ID is correct
- Product ID starts at 0
