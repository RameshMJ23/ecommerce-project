import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../../components/Header.jsx';
import './OrdersPage.css';
import { OrderItem } from './OrderItem';
import { OrderHeader } from './OrderHeader.jsx';

export function OrdersPage({cart, loadCart}){

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const fetchData = async () => {
      const response = await axios.get('/api/orders?expand=products');
      setOrders(response.data);
    }
    
    fetchData();
  }, []);
  
  return (
    <>
      <title>Orders</title>
      <link rel="icon" href="orders-favicon.png"/>

      <Header cart={cart}/>

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <div className="orders-grid">
          <div className="order-container">

            {orders && (
              orders.map((order) => {
                return (
                  <div key={order.id} className="order-container">
                    <OrderHeader order={order}/>

                    <div className="order-details-grid">
                      {order.products.map((product) => {
                        return (
                          <OrderItem 
                            product={product} 
                            order={order} 
                            key={product.productId} 
                            loadCart={loadCart}
                          />
                        )
                      })}
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </>
  )
}