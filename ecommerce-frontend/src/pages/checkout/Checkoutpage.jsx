import { useEffect, useState } from 'react';
import axios from 'axios';
import { CheckoutHeader } from './CheckoutHeader';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';
import './Checkoutpage.css';

export function CheckoutPage({ cart, loadCart}){

  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentDetails, setPaymentDetails] = useState(null);

  useEffect(() => {
    const fetchDeliveryOptionsData = async () => {      
      let response = await axios.get('api/delivery-options?expand=estimatedDeliveryTime');
      setDeliveryOptions(response.data);
    }

    fetchDeliveryOptionsData();
  }, [])

  useEffect(() => {
    const fetchData = async () => {
      let response = await axios.get('/api/payment-summary');
      setPaymentDetails(response.data);
    }
    
    fetchData();
  }, [cart]);

  return (
    <>
      <title>Checkout page</title>
      <link rel="icon" href="cart-favicon.png"/>

      <CheckoutHeader cart={cart}/>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary deliveryOptions={deliveryOptions} cart={cart} loadCart={loadCart}/>
          <PaymentSummary paymentDetails={paymentDetails} loadCart={loadCart}/>
        </div>
      </div>
    </>
  )
}