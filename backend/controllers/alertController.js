class AlertController {
  static async createAlert(req, res) {
    try {
      const { productId, alertType, message } = req.body;
      const web3 = req.app.locals.web3;
      const contractAddress = req.app.locals.contractAddress;
      const contractABI = req.app.locals.contractABI;

      if (!productId || !alertType || !message) {
        return res.status(400).json({
          error: 'Missing required fields: productId, alertType, message'
        });
      }

      // Validate alertType
      const validAlertTypes = ['DELAY', 'DEVIATION', 'DAMAGE'];
      if (!validAlertTypes.includes(alertType)) {
        return res.status(400).json({
          error: `Invalid alert type. Must be one of: ${validAlertTypes.join(', ')}`
        });
      }

      const contract = new web3.eth.Contract(contractABI, contractAddress);
      const result = await contract.methods.createAlert(
        productId,
        alertType,
        message
      ).send({
        from: process.env.ETHEREUM_ADDRESS
      });

      res.status(201).json({
        success: true,
        message: 'Alert created successfully',
        transactionHash: result.transactionHash,
        data: {
          productId,
          alertType,
          message,
          createdAt: new Date().toISOString()
        }
      });
    } catch (error) {
      res.status(500).json({
        error: 'Failed to create alert',
        message: error.message
      });
    }
  }

  static async getProductAlerts(req, res) {
    try {
      const { productId } = req.params;
      const web3 = req.app.locals.web3;
      const contractAddress = req.app.locals.contractAddress;
      const contractABI = req.app.locals.contractABI;

      const contract = new web3.eth.Contract(contractABI, contractAddress);
      const alerts = await contract.methods.getProductAlerts(productId).call();

      res.json({
        success: true,
        productId,
        total: alerts.length,
        data: alerts
      });
    } catch (error) {
      res.status(500).json({
        error: 'Failed to retrieve alerts',
        message: error.message
      });
    }
  }

  static async resolveAlert(req, res) {
    try {
      const { productId, alertIndex } = req.params;
      const web3 = req.app.locals.web3;
      const contractAddress = req.app.locals.contractAddress;
      const contractABI = req.app.locals.contractABI;

      const contract = new web3.eth.Contract(contractABI, contractAddress);
      const result = await contract.methods.resolveAlert(productId, alertIndex).send({
        from: process.env.ETHEREUM_ADDRESS
      });

      res.json({
        success: true,
        message: 'Alert resolved successfully',
        transactionHash: result.transactionHash
      });
    } catch (error) {
      res.status(500).json({
        error: 'Failed to resolve alert',
        message: error.message
      });
    }
  }
}

module.exports = AlertController;
