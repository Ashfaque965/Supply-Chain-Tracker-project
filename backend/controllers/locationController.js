class LocationController {
  static async recordLocation(req, res) {
    try {
      const { productId, location, latitude, longitude } = req.body;
      const web3 = req.app.locals.web3;
      const contractAddress = req.app.locals.contractAddress;
      const contractABI = req.app.locals.contractABI;

      if (!productId || !location || !latitude || !longitude) {
        return res.status(400).json({
          error: 'Missing required fields: productId, location, latitude, longitude'
        });
      }

      const contract = new web3.eth.Contract(contractABI, contractAddress);
      const result = await contract.methods.recordLocation(
        productId,
        location,
        latitude,
        longitude
      ).send({
        from: process.env.ETHEREUM_ADDRESS
      });

      res.status(201).json({
        success: true,
        message: 'Location recorded successfully',
        transactionHash: result.transactionHash,
        data: {
          productId,
          location,
          latitude,
          longitude,
          recordedAt: new Date().toISOString()
        }
      });
    } catch (error) {
      res.status(500).json({
        error: 'Failed to record location',
        message: error.message
      });
    }
  }

  static async getProductLocations(req, res) {
    try {
      const { productId } = req.params;
      const web3 = req.app.locals.web3;
      const contractAddress = req.app.locals.contractAddress;
      const contractABI = req.app.locals.contractABI;

      const contract = new web3.eth.Contract(contractABI, contractAddress);
      const locations = await contract.methods.getProductLocations(productId).call();

      res.json({
        success: true,
        productId,
        total: locations.length,
        data: locations
      });
    } catch (error) {
      res.status(500).json({
        error: 'Failed to retrieve locations',
        message: error.message
      });
    }
  }
}

module.exports = LocationController;
