import express from 'express';
import { verifyUserAuth } from '../middleware/userAuth.js';
import { createCheckoutSession, paymentVerification, sendAPIKey } from '../controller/paymentController.js';
const router = express.Router();

router.route('/create-checkout-session').post(verifyUserAuth,createCheckoutSession)
router.route('/getKey').get(verifyUserAuth,sendAPIKey)
router.route('/paymentVerification').post(paymentVerification)


export default router;