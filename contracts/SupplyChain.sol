// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SupplyChain {
    // Product struct
    struct Product {
        uint256 id;
        string name;
        string manufacturer;
        uint256 manufacturingDate;
        bool authenticated;
        uint256 createdAt;
        ProductStatus status;
    }

    // Location struct for tracking
    struct Location {
        uint256 productId;
        string locationName;
        string latitude;
        string longitude;
        uint256 timestamp;
        address recordedBy;
    }

    // Alert struct
    struct Alert {
        uint256 id;
        uint256 productId;
        string alertType; // "DELAY", "DEVIATION", "DAMAGE"
        string message;
        uint256 createdAt;
        bool resolved;
    }

    enum ProductStatus { 
        MANUFACTURED, 
        IN_TRANSIT, 
        IN_WAREHOUSE, 
        DELIVERED, 
        DAMAGED 
    }

    // State variables
    mapping(uint256 => Product) public products;
    mapping(uint256 => Location[]) public productLocations;
    mapping(uint256 => Alert[]) public productAlerts;
    mapping(address => bool) public authorizedUsers;

    uint256 public productCounter = 0;
    uint256 public alertCounter = 0;

    address public owner;

    // Events
    event ProductCreated(uint256 indexed productId, string name, address indexed creator);
    event ProductAuthenticated(uint256 indexed productId);
    event LocationUpdated(uint256 indexed productId, string location, uint256 timestamp);
    event StatusChanged(uint256 indexed productId, ProductStatus status);
    event AlertCreated(uint256 indexed alertId, uint256 indexed productId, string alertType);
    event AlertResolved(uint256 indexed alertId);

    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    modifier onlyAuthorized() {
        require(authorizedUsers[msg.sender], "User not authorized");
        _;
    }

    // Constructor
    constructor() {
        owner = msg.sender;
        authorizedUsers[msg.sender] = true;
    }

    // Owner functions
    function addAuthorizedUser(address _user) public onlyOwner {
        authorizedUsers[_user] = true;
    }

    function removeAuthorizedUser(address _user) public onlyOwner {
        authorizedUsers[_user] = false;
    }

    // Product functions
    function createProduct(
        string memory _name,
        string memory _manufacturer,
        uint256 _manufacturingDate
    ) public onlyAuthorized returns (uint256) {
        uint256 productId = productCounter++;
        
        products[productId] = Product({
            id: productId,
            name: _name,
            manufacturer: _manufacturer,
            manufacturingDate: _manufacturingDate,
            authenticated: false,
            createdAt: block.timestamp,
            status: ProductStatus.MANUFACTURED
        });

        emit ProductCreated(productId, _name, msg.sender);
        return productId;
    }

    function authenticateProduct(uint256 _productId) public onlyAuthorized {
        require(products[_productId].createdAt > 0, "Product does not exist");
        products[_productId].authenticated = true;
        emit ProductAuthenticated(_productId);
    }

    function updateProductStatus(uint256 _productId, ProductStatus _status) public onlyAuthorized {
        require(products[_productId].createdAt > 0, "Product does not exist");
        products[_productId].status = _status;
        emit StatusChanged(_productId, _status);
    }

    // Location tracking functions
    function recordLocation(
        uint256 _productId,
        string memory _location,
        string memory _latitude,
        string memory _longitude
    ) public onlyAuthorized {
        require(products[_productId].createdAt > 0, "Product does not exist");
        
        Location memory newLocation = Location({
            productId: _productId,
            locationName: _location,
            latitude: _latitude,
            longitude: _longitude,
            timestamp: block.timestamp,
            recordedBy: msg.sender
        });

        productLocations[_productId].push(newLocation);
        emit LocationUpdated(_productId, _location, block.timestamp);
    }

    function getProductLocations(uint256 _productId) 
        public 
        view 
        returns (Location[] memory) 
    {
        return productLocations[_productId];
    }

    // Alert functions
    function createAlert(
        uint256 _productId,
        string memory _alertType,
        string memory _message
    ) public onlyAuthorized returns (uint256) {
        require(products[_productId].createdAt > 0, "Product does not exist");
        
        uint256 alertId = alertCounter++;
        
        Alert memory newAlert = Alert({
            id: alertId,
            productId: _productId,
            alertType: _alertType,
            message: _message,
            createdAt: block.timestamp,
            resolved: false
        });

        productAlerts[_productId].push(newAlert);
        emit AlertCreated(alertId, _productId, _alertType);
        return alertId;
    }

    function resolveAlert(uint256 _productId, uint256 _alertIndex) public onlyAuthorized {
        require(_alertIndex < productAlerts[_productId].length, "Alert does not exist");
        Alert storage alert = productAlerts[_productId][_alertIndex];
        alert.resolved = true;
        emit AlertResolved(alert.id);
    }

    function getProductAlerts(uint256 _productId) 
        public 
        view 
        returns (Alert[] memory) 
    {
        return productAlerts[_productId];
    }

    // View functions
    function getProduct(uint256 _productId) 
        public 
        view 
        returns (Product memory) 
    {
        require(products[_productId].createdAt > 0, "Product does not exist");
        return products[_productId];
    }

    function getTotalProducts() public view returns (uint256) {
        return productCounter;
    }

    function getTotalAlerts() public view returns (uint256) {
        return alertCounter;
    }
}
