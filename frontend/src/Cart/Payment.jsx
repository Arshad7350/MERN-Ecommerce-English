import React, { useEffect } from 'react'
import '../CartStyles/Payment.css'
import PageTitle from '../components/PageTitle'
import Navbar from '../components/Navbar'
import CheckoutPath from './CheckoutPath'
import Footer from '../components/Footer'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useSelector } from 'react-redux'
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe("pk_test_51SGh3E67J7kdQUsD5QiKY1XMhUjvqE7oNflP8R7HyKDbL18HBbLgY9GJTvxffPx5iY77QvCq0mBYtfwqGACA4o3E00iTyUkE5U")

function Payment() {
  const orderItem = JSON.parse(sessionStorage.getItem('orderItem'))
  const { user } = useSelector(state => state.user)
  const { shippingInfo } = useSelector(state => state.cart)
  const navigate = useNavigate();
   const completePayment = async () => {
    try {
      const { data } = await axios.post("/api/v1/create-checkout-session", {
        amount: orderItem.total,
      });

      // 👉 Stripe Checkout Page Redirect
      window.location.href = data.url;

    } catch (error) {
      console.error("Payment Error:", error);
    }
  };

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const session_id = query.get("session_id");

    if (!session_id) return; // ❗ important: avoid unnecessary calls

    const verify = async () => {
      try {
        const { data } = await axios.post("/api/v1/paymentVerification", {
          session_id,
        });

        if (data.success) {
          navigate("/paymentSuccess");
        } else {
          navigate("/payment-failed");
        }
      } catch (error) {
        navigate("/payment-failed");
      }
    };

    verify();
  }, [navigate]);

  return (
    <>
      <PageTitle title="Payment Processing" />
      <Navbar />
      <CheckoutPath activePath={2} />
      <div className="payment-container">
        <Link to="/order/confirm" className='payment-go-back'>Go Back</Link>
        <button className="payment-btn" onClick={() => completePayment(orderItem.total)}>Pay ({orderItem.total})/-</button>
      </div>
      <Footer />
    </>
  )
}

export default Payment
