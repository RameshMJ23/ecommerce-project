import axios from 'axios';
import { useNavigate } from 'react-router';
import {formatPrice} from '../../utils/money.js';

export function PaymentSummary({paymentDetails, loadCart}) {
  
  const navigator = useNavigate();

  async function createOrder(){
    await axios.post('api/orders');
    await loadCart();
    navigator("/orders");
  }

  return (
    <div className="payment-summary">
      <div className="payment-summary-title">
        Payment Summary
      </div>

      {paymentDetails && (
        <>
          <div className="payment-summary-row" data-testid="ps-product-cost">
            <div>Items (3):</div>
            <div className="payment-summary-money">
              {formatPrice(paymentDetails.productCostCents)}
            </div>
          </div>

          <div className="payment-summary-row" data-testid="ps-shipping-cost">
            <div>Shipping &amp; handling:</div>
            <div className="payment-summary-money">
              {formatPrice(paymentDetails.shippingCostCents)}
            </div>
          </div>

          <div className="payment-summary-row subtotal-row" data-testid="ps-before-tax-cost">
            <div>Total before tax:</div>
            <div className="payment-summary-money">
              {formatPrice(paymentDetails.totalCostBeforeTaxCents)}
            </div>
          </div>

          <div className="payment-summary-row" data-testid="ps-tax-cost">
            <div>Estimated tax (10%):</div>
            <div className="payment-summary-money">
              {formatPrice(paymentDetails.taxCents)}
            </div>
          </div>

          <div className="payment-summary-row total-row" data-testid="ps-total-cost">
            <div>Order total:</div>
            <div className="payment-summary-money">
              {formatPrice(paymentDetails.totalCostCents)}
            </div>
          </div>

          <button 
            className="place-order-button button-primary"
            data-testid="place-order-button" 
            onClick={createOrder}>
            Place your order
          </button>
        </>
      )
      }
    </div>
  );
}