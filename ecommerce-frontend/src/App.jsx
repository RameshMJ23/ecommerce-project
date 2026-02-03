import {useState, useEffect} from 'react';
import axios from 'axios';
import {Routes, Route} from 'react-router';
import Homepage from './pages/home/HomePage';
import { CheckoutPage } from './pages/checkout/Checkoutpage';
import { OrdersPage } from './pages/orders/OrdersPage';
import { TrackingPage } from './pages/tracking/TrackingPage';
import {ErrorPage} from './pages/error/ErrorPage';

function App() {
    const [cart, setCart] = useState([]);
  
    // Makes Axios module available in Console
    //window.axios = axios;

    async function loadCart(){
      // ?(Query parameter) - let us add additional info to our request
      await axios.get('api/cart-items?expand=product')
      .then((response) => {
        setCart(response.data);
      });
    }

    useEffect(() => {
      loadCart();
    }, []);

  return (
    <>
      <Routes>
        <Route index element= {<Homepage cart={cart} loadCart={loadCart}/>}/>
        <Route path="checkout" element= {<CheckoutPage cart={cart} loadCart={loadCart}/>}/>
        <Route path="orders" element= {<OrdersPage cart={cart} loadCart={loadCart}/>}/>
        <Route path="tracking/:orderId/:productId" element= {<TrackingPage cart={cart}/>}/>
        <Route path="*" element= {<ErrorPage cart={cart}/>}/>
      </Routes> 
    </>
  )
}

export default App
