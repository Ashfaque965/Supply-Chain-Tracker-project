# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Currently using Ethereum address validation. In production, implement:
- JWT tokens
- API keys
- OAuth 2.0

## Response Format

All API responses follow this format:

### Success Response
```json
{
  "success": true,
  "data": {},
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "error": "Error type",
  "message": "Detailed error message"
}
```

## Endpoints

### Products

#### Create Product
```
POST /products
Content-Type: application/json

{
  "name": "Product Name",
  "manufacturer": "Manufacturer Name",
  "manufacturingDate": 1672531200
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "transactionHash": "0x...",
  "data": {
    "name": "Product Name",
    "manufacturer": "Manufacturer Name",
    "manufacturingDate": 1672531200,
    "createdAt": "2024-01-22T10:30:00Z"
  }
}
```

**Error (400 Bad Request):**
```json
{
  "error": "Missing required fields: name, manufacturer, manufacturingDate"
}
```

---

#### Get All Products
```
GET /products
```

**Response (200 OK):**
```json
{
  "success": true,
  "total": 5,
  "data": [
    {
      "id": 0,
      "name": "Product 1",
      "manufacturer": "MFG Co",
      "manufacturingDate": 1672531200,
      "authenticated": true,
      "createdAt": 1674388800,
      "status": 1
    },
    ...
  ]
}
```

---

#### Get Product by ID
```
GET /products/:id
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": 0,
    "name": "Product 1",
    "manufacturer": "MFG Co",
    "manufacturingDate": 1672531200,
    "authenticated": false,
    "createdAt": 1674388800,
    "status": 0
  }
}
```

---

#### Authenticate Product
```
POST /products/:id/authenticate
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product authenticated successfully",
  "transactionHash": "0x..."
}
```

---

#### Update Product Status
```
PUT /products/:id/status
Content-Type: application/json

{
  "status": 1
}
```

Status values:
- 0: MANUFACTURED
- 1: IN_TRANSIT
- 2: IN_WAREHOUSE
- 3: DELIVERED
- 4: DAMAGED

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product status updated successfully",
  "transactionHash": "0x..."
}
```

---

### Locations

#### Record Location
```
POST /locations
Content-Type: application/json

{
  "productId": 0,
  "location": "Shanghai Port",
  "latitude": "31.2304",
  "longitude": "121.4737"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Location recorded successfully",
  "transactionHash": "0x...",
  "data": {
    "productId": 0,
    "location": "Shanghai Port",
    "latitude": "31.2304",
    "longitude": "121.4737",
    "recordedAt": "2024-01-22T10:35:00Z"
  }
}
```

---

#### Get Product Locations
```
GET /locations/:productId
```

**Response (200 OK):**
```json
{
  "success": true,
  "productId": 0,
  "total": 3,
  "data": [
    {
      "productId": 0,
      "locationName": "Shanghai Port",
      "latitude": "31.2304",
      "longitude": "121.4737",
      "timestamp": 1674388800,
      "recordedBy": "0x..."
    },
    {
      "productId": 0,
      "locationName": "En Route",
      "latitude": "35.6762",
      "longitude": "139.6503",
      "timestamp": 1674475200,
      "recordedBy": "0x..."
    },
    ...
  ]
}
```

---

### Alerts

#### Create Alert
```
POST /alerts
Content-Type: application/json

{
  "productId": 0,
  "alertType": "DELAY",
  "message": "Package delayed at customs for 2 hours"
}
```

Alert types: `DELAY`, `DEVIATION`, `DAMAGE`

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Alert created successfully",
  "transactionHash": "0x...",
  "data": {
    "productId": 0,
    "alertType": "DELAY",
    "message": "Package delayed at customs for 2 hours",
    "createdAt": "2024-01-22T10:40:00Z"
  }
}
```

**Error (400 Bad Request):**
```json
{
  "error": "Invalid alert type. Must be one of: DELAY, DEVIATION, DAMAGE"
}
```

---

#### Get Product Alerts
```
GET /alerts/:productId
```

**Response (200 OK):**
```json
{
  "success": true,
  "productId": 0,
  "total": 2,
  "data": [
    {
      "id": 0,
      "productId": 0,
      "alertType": "DELAY",
      "message": "Customs delay",
      "createdAt": 1674388800,
      "resolved": false
    },
    {
      "id": 1,
      "productId": 0,
      "alertType": "DEVIATION",
      "message": "Route deviation detected",
      "createdAt": 1674475200,
      "resolved": true
    }
  ]
}
```

---

#### Resolve Alert
```
PUT /alerts/:productId/:alertIndex/resolve
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Alert resolved successfully",
  "transactionHash": "0x..."
}
```

---

### Health Check

#### Server Status
```
GET /health
```

**Response (200 OK):**
```json
{
  "status": "Server is running",
  "timestamp": "2024-01-22T10:45:00Z"
}
```

---

## Error Codes

| Code | Message | Cause |
|------|---------|-------|
| 400 | Bad Request | Invalid parameters |
| 404 | Not Found | Resource doesn't exist |
| 500 | Internal Server Error | Server error |

## Rate Limiting

Currently no rate limiting. Add for production:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use('/api/', limiter);
```

## Testing with cURL

### Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Electronics",
    "manufacturer": "TechCorp",
    "manufacturingDate": 1672531200
  }'
```

### Get Products
```bash
curl http://localhost:5000/api/products
```

### Record Location
```bash
curl -X POST http://localhost:5000/api/locations \
  -H "Content-Type: application/json" \
  -d '{
    "productId": 0,
    "location": "Shanghai",
    "latitude": "31.2304",
    "longitude": "121.4737"
  }'
```

### Create Alert
```bash
curl -X POST http://localhost:5000/api/alerts \
  -H "Content-Type: application/json" \
  -d '{
    "productId": 0,
    "alertType": "DELAY",
    "message": "Delivery delayed"
  }'
```

## Pagination

Add for large datasets:
```javascript
// Query params: ?page=1&limit=10
const page = req.query.page || 1;
const limit = req.query.limit || 10;
const skip = (page - 1) * limit;
```

## Filtering

Example filters to implement:
- By status: `/products?status=1`
- By date range: `/products?from=1672531200&to=1674388800`
- By manufacturer: `/products?manufacturer=TechCorp`

## Webhook Support

For real-time updates:
```javascript
app.post('/webhooks', (req, res) => {
  // Handle blockchain events
  // Update external systems
});
```

## Versioning

For API updates, use versioning:
```
/api/v1/products
/api/v2/products
```
