import React, { useEffect } from 'react'
import '../CartStyles/PaymentSuccess.css'
import { Link, useSearchParams } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Loader from '../components/Loader'
import { useDispatch, useSelector } from 'react-redux'
import { createOrder, removeErrors, removeSuccess } from '../features/order/orderSlice'
import {toast} from 'react-toastify';
import { clearCart } from '../features/cart/cartSlice'

function PaymentSuccess() {
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get("session_id")
  const {cartItems,shippingInfo} = useSelector(state => state.cart);
  const {loading, success, error } = useSelector(state => state.order);
  const dispatch = useDispatch();

  useEffect(() => {
    const createOrderData = async() => {
      try{
        const orderItem = JSON.parse(sessionStorage.getItem('orderItem'))
        if(!orderItem) return;
        const orderData = {
          shippingInfo:{
            address:shippingInfo.address,
            city:shippingInfo.city,
            state:shippingInfo.state,
            country:shippingInfo.country,
            pinCode:shippingInfo.pinCode,
            phoneNo:shippingInfo.phoneNumber
          },
          orderItems:cartItems.map((item)=>({
            name:item.name,
            price:item.price,
            quantity:item.quantity,
            image:item.image,
            product:item.product
          })),
          paymentInfo:{
            id:sessionId,
            status:'succeeded'
          },
          itemPrice:orderItem.subtotal,
          taxPrice:orderItem.tax,
          shippingPrice:orderItem.shippingCharges,
          totalPrice:orderItem.total,

        }
        console.log('Sending Data',orderData);
        dispatch(createOrder(orderData))
        sessionStorage.removeItem('orderItem')
      }catch(error){
        console.log('Order Creation Error',error.message);
        toast.error(error.message || 'Order Creation Error',{postion:'top-center',autoClose:3000})
      }
    }
    createOrderData()
  },[])
  useEffect(()=>{
    if(success){
      toast.success('Order Placed',{postion:'top-center',autoClose:3000});
      dispatch(clearCart())
      dispatch(removeSuccess())
    }
  },[dispatch,success])
  useEffect(()=>{
    if(error){
      toast.success(error,{postion:'top-center',autoClose:3000});
      dispatch(removeErrors())
    }
  },[dispatch,error])
  return (
    <>
    {loading?(<Loader/>):(<>
    <PageTitle title="Payment Success" />
    <Navbar/>
    <div className="payment-success-container">
      <div className="success-content">
      <div className="success-icon">
        <div className="checkmark"></div>
      </div>
      <h1>Order Confirmed!</h1>
      <p>Your payment was successfull, Reference Id <strong>{sessionId}</strong></p>
      <Link className='explore-btn' to="/orders/user" >View Orders</Link>
      </div>
    </div>
    <Footer/>
    </>)}
    </>
  )
}

export default PaymentSuccess
