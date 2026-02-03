

import {DeliveryOptions} from './DeliveryOptions';
import { getDeliveryDate } from '../../utils/deliveryDate.js';
import { CartItemDetails } from './CartItemDetails.jsx';

export function OrderSummary({deliveryOptions, cart, loadCart}) {
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 && cart.map((cartItem) => {

        const deliveryOption = deliveryOptions.find((deliveryOption) => {
          return deliveryOption.id === cartItem.deliveryOptionId;
        });

        return (
          <div key={cartItem.product.id} className="cart-item-container">
            <div className="delivery-date">
              Delivery date: {getDeliveryDate(deliveryOption.estimatedDeliveryTimeMs, true)}
            </div>

            <div className="cart-item-details-grid">
              <CartItemDetails cartItem={cartItem} loadCart={loadCart}/>
              <DeliveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart}/>
            </div>
          </div>
        )
      })}
    </div>
  );
}