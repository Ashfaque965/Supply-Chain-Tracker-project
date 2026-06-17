const Web3 = require('web3');

class ProductController {
  static async createProduct(req, res) {
    try {
      const { name, manufacturer, manufacturingDate } = req.body;
      const web3 = req.app.locals.web3;
      const contractAddress = req.app.locals.contractAddress;
      const contractABI = req.app.locals.contractABI;

      // Validate inputs
      if (!name || !manufacturer || !manufacturingDate) {
        return res.status(400).json({ 
          error: 'Missing required fields: name, manufacturer, manufacturingDate' 
        });
      }

      // Initialize contract
      const contract = new web3.eth.Contract(contractABI, contractAddress);

      // Call smart contract
      const result = await contract.methods.createProduct(
        name,
        manufacturer,
        manufacturingDate
      ).send({
        from: process.env.ETHEREUM_ADDRESS
      });

      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        transactionHash: result.transactionHash,
        data: {
          name,
          manufacturer,
          manufacturingDate,
          createdAt: new Date().toISOString()
        }
      });
    } catch (error) {
      res.status(500).json({
        error: 'Failed to create product',
        message: error.message
      });
    }
  }

  static async getProduct(req, res) {
    try {
      const { id } = req.params;
      const web3 = req.app.locals.web3;
      const contractAddress = req.app.locals.contractAddress;
      const contractABI = req.app.locals.contractABI;

      const contract = new web3.eth.Contract(contractABI, contractAddress);
      const product = await contract.methods.getProduct(id).call();

      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(500).json({
        error: 'Failed to retrieve product',
        message: error.message
      });
    }
  }

  static async getAllProducts(req, res) {
    try {
      const web3 = req.app.locals.web3;
      const contractAddress = req.app.locals.contractAddress;
      const contractABI = req.app.locals.contractABI;

      const contract = new web3.eth.Contract(contractABI, contractAddress);
      const totalProducts = await contract.methods.getTotalProducts().call();

      const products = [];
      for (let i = 0; i < totalProducts; i++) {
        const product = await contract.methods.getProduct(i).call();
        products.push(product);
      }

      res.json({
        success: true,
        total: totalProducts,
        data: products
      });
    } catch (error) {
      res.status(500).json({
        error: 'Failed to retrieve products',
        message: error.message
      });
    }
  }

  static async authenticateProduct(req, res) {
    try {
      const { id } = req.params;
      const web3 = req.app.locals.web3;
      const contractAddress = req.app.locals.contractAddress;
      const contractABI = req.app.locals.contractABI;

      const contract = new web3.eth.Contract(contractABI, contractAddress);
      const result = await contract.methods.authenticateProduct(id).send({
        from: process.env.ETHEREUM_ADDRESS
      });

      res.json({
        success: true,
        message: 'Product authenticated successfully',
        transactionHash: result.transactionHash
      });
    } catch (error) {
      res.status(500).json({
        error: 'Failed to authenticate product',
        message: error.message
      });
    }
  }

  static async updateProductStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const web3 = req.app.locals.web3;
      const contractAddress = req.app.locals.contractAddress;
      const contractABI = req.app.locals.contractABI;

      if (status === undefined) {
        return res.status(400).json({ error: 'Missing status field' });
      }

      const contract = new web3.eth.Contract(contractABI, contractAddress);
      const result = await contract.methods.updateProductStatus(id, status).send({
        from: process.env.ETHEREUM_ADDRESS
      });

      res.json({
        success: true,
        message: 'Product status updated successfully',
        transactionHash: result.transactionHash
      });
    } catch (error) {
      res.status(500).json({
        error: 'Failed to update product status',
        message: error.message
      });
    }
  }
}

module.exports = ProductController;
