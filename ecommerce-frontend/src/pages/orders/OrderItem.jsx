import axios from 'axios';

import { Fragment } from 'react';
import BuyAgainIcon from '../../assets/images/icons/buy-again.png'
import {Link} from 'react-router';
import { getDeliveryDate } from '../../utils/deliveryDate';

export function OrderItem({product, order, loadCart}){

  async function addToCart(){
    await axios.post('api/cart-items', {
      productId: product.productId, 
      quantity: 1
    });

    await loadCart();
  } 

  return <Fragment>
    <div className="product-image-container">
      <img src={product.product.image}/>
    </div>

    <div className="product-details">
      <div className="product-name">
        {product.product.name}
      </div>
      <div className="product-delivery-date">
        Arriving on: {getDeliveryDate(product.estimatedDeliveryTimeMs)}
      </div>
      <div className="product-quantity">
        Quantity: {product.quantity}
      </div>
      <button className="buy-again-button button-primary" onClick={addToCart}>
        <img className="buy-again-icon" src={BuyAgainIcon} />
        <span className="buy-again-message">Add to Cart</span>
      </button>
    </div>

    <div className="product-actions">
      <Link to={`/tracking/${order.id}/${product.productId}`}>
        <button className="track-package-button button-secondary">
          Track package
        </button>
      </Link>
    </div>
  </Fragment>
}