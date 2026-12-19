/**
 * Simulates processing a payment asynchronously.
 * @param {Object} paymentDetails - The payment payload.
 * @param {number} paymentDetails.amount - Amount to charge.
 * @param {string} paymentDetails.currency - Currency code (e.g., 'INR', 'USD').
 * @param {string} paymentDetails.paymentMethod - Method (e.g., 'card', 'upi').
 * @returns {Promise<Object>} Resolves with a transaction receipt or rejects with an error.
 */
function processDummyPayment({ amount, currency = 'INR', paymentMethod = 'card' }) {
  return new Promise((resolve, reject) => {
    // 1. Basic validation
    if (!amount || amount <= 0) {
      return reject({
        success: false,
        error: 'INVALID_AMOUNT',
        message: 'Payment amount must be greater than zero.',
      });
    }

    // 2. Simulate network delay (1.5 seconds)
    setTimeout(() => {
      // Simulate an 80% success rate
      const isSuccess = Math.random() < 0.8;

      if (isSuccess) {
        resolve({
          success: true,
          transactionId: `txn_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
          amount,
          currency,
          paymentMethod,
          status: 'COMPLETED',
          timestamp: new Date().toISOString(),
        });
      } else {
        reject({
          success: false,
          error: 'PAYMENT_DECLINED',
          message: 'Dummy gateway declined the transaction. Please try again.',
          timestamp: new Date().toISOString(),
        });
      }
    }, 1500);
  });
}

// --- Example Usage (using async/await) ---
async function handleCheckout() {
  console.log('Initiating payment...');
  try {
    const receipt = await processDummyPayment({
      amount: 499,
      currency: 'INR',
      paymentMethod: 'upi',
    });
    console.log('Payment Succeeded:', receipt);
  } catch (err) {
    console.error('Payment Failed:', err);
  }
}

handleCheckout();
