import handleAsyncError from "../middleware/handleAsyncError.js";
import { instance } from "../server.js";

{/*export const processPayment = handleAsyncError(async (req, res) => {

    const paymentIntent = {
        amount: Number(req.body.amount*100),        // ₹100 (amount in paise)
        currency: "inr",
        metadata: { company: "My Coffee Shop" }
    };

    const order = await instance.paymentIntents.create(paymentIntent)

    res.status(200).json({
        success: true,
        clientSecret: paymentIntent.client_secret,
        order
    });
});*/}

// Send API Key
export const sendAPIKey = handleAsyncError(async(req,res) => {
    res.status(200).json({
        key:process.env.STRIPE_API_KEY
    });
})

export const createCheckoutSession = async (req, res) => {
  try {
    const stripe = instance;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: "ShopEasy Order",
            },
            unit_amount: req.body.amount * 100,
          },
          quantity: 1,
        },
      ],

      success_url: "http://localhost:5173/paymentSuccess?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "http://localhost:5173/payment-failed",

    });

    res.json({ url: session.url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const paymentVerification = handleAsyncError(async (req, res) => {
  const sessionId = req.body.session_id;

  console.log(sessionId);
  

  const session = await instance.checkout.sessions.retrieve(sessionId);
  const paymentIntent = await instance.paymentIntents.retrieve(
    session.payment_intent
  );

  res.status(200).json({
    success: true,
    session_id: session.id,
    payment_intent: paymentIntent.id,
    amount: paymentIntent.amount_received,
    status: paymentIntent.status,
  });
});




