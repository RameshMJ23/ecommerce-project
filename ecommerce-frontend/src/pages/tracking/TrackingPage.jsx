import {useParams} from 'react-router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import dayjs from 'dayjs';

import {Header} from '../../components/Header';
import './TrackingPage.css';
import { getDeliveryDate } from '../../utils/deliveryDate';



export function TrackingPage({cart}){

  const params = useParams();

  const {orderId, productId} = params;

  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      const response = await axios.get(`/api/orders/${orderId}?expand=products`);
      console.log(response.data);
      setOrder(response.data);
    }

    fetchOrderDetails();
  }, [orderId]);

  if(!order){
    return <p>Order is loading...</p>
  }else{

    const productDetails = order.products
      .find(product => product.productId == productId);

    const delvieryDate = getDeliveryDate(productDetails.estimatedDeliveryTimeMs, true);

    const totalDeliveryTimeMs = productDetails.estimatedDeliveryTimeMs - order.orderTimeMs;

    const timePassedMs = dayjs().valueOf() - order.orderTimeMs;

    const deliveryProgress = ((timePassedMs/totalDeliveryTimeMs)*100 < 100) 
      ? (timePassedMs/totalDeliveryTimeMs)*100
      : 100;

    let isPreparing, isShipped, isDelivered;

    if(deliveryProgress < 33){
      isPreparing = deliveryProgress;
    }else if(deliveryProgress >= 33 && deliveryProgress < 100){
      isShipped = deliveryProgress;
    }else{
      isDelivered = deliveryProgress;
    }

    console.log(deliveryProgress)
    return (
      <>
        <title>Tracking</title>
        <link rel="icon" href="tracking-favicon.png"/>
        <Header cart={cart}/>

        <div className="tracking-page">
          <div className="order-tracking">
            <a className="back-to-orders-link link-primary" href="/orders">
              View all orders
            </a>

            <div className="delivery-date">
              {deliveryProgress >= 100 
                ? "Delivered on"  
                : "Arriving on"
              } {delvieryDate}
            </div>

            <div className="product-info">
              {productDetails.product.name}
            </div>

            <div className="product-info">
              Quantity: {productDetails.quantity}
            </div>

            <img className="product-image" src={productDetails.product.image} />

            <div className="progress-labels-container">
              <div className={`progress-label ${isPreparing && 'current-status'}`}>
                Preparing
              </div>
              <div className={`progress-label ${isShipped && 'current-status'}`}>
                Shipped
              </div>
              <div className={`progress-label ${isDelivered && 'current-status'}`}>
                Delivered
              </div>
            </div>

            <div className="progress-bar-container">
              <div className="progress-bar" style={{width: `${deliveryProgress}%`}}></div>
            </div>
          </div>
        </div>
      </>
    );
  }
}