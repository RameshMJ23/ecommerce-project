import axios from 'axios';

import {formatPrice} from '../../utils/money.js';
import { getDeliveryDate } from '../../utils/deliveryDate.js';

export function DeliveryOptions({deliveryOptions, cartItem, loadCart}) {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">
        Choose a delivery option:
      </div>
      {
        deliveryOptions.map((deliveryOption) => {

          let priceString = 'FREE Shipping';

          if (deliveryOption.priceCents > 0)
            priceString = `$${formatPrice(deliveryOption.priceCents)} - Shipping`

          let isChecked = deliveryOption.id === cartItem.deliveryOptionId;

          async function updateDeliveryOption(){
            await axios.put(`api/cart-items/${cartItem.productId}`, {
              deliveryOptionId: deliveryOption.id 
            });

            await loadCart();
          }

          return (
            <div key={deliveryOption.id} className="delivery-option" onClick={updateDeliveryOption}>
              <input type="radio" checked={isChecked}
                className="delivery-option-input"
                onChange={() => {}}
                name={`delivery-option-${cartItem.product.id}`} />
              <div>
                <div className="delivery-option-date">
                  {getDeliveryDate(deliveryOption.estimatedDeliveryTimeMs)}
                </div>
                <div className="delivery-option-price">
                  {priceString}
                </div>
              </div>
            </div>
          );
        })
      }
    </div>
  )
}