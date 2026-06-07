const express = require('express');
const router = express.Router();

router.post('/create-payment-intent', (req, res) => {
  const { amount } = req.body;
  res.json({
    clientSecret: `mock_secret_${Date.now()}`,
    amount: amount || 0,
    status: 'succeeded',
    message: 'Mock payment processed successfully',
  });
});

router.get('/status/:orderId', (req, res) => {
  res.json({ status: 'completed', orderId: req.params.orderId });
});

module.exports = router;
