import { formatPrice } from '../../utils/money.js';
import { getDeliveryDate } from '../../utils/deliveryDate.js';

export function OrderHeader({order}){
  return (
    <>
      <div className="order-header">
        <div className="order-header-left-section">
          <div className="order-date">
            <div className="order-header-label">Order Placed:</div>
            <div>{getDeliveryDate(order.orderTimeMs)}</div>
          </div>
          <div className="order-total">
            <div className="order-header-label">Total:</div>
            <div>{formatPrice(order.totalCostCents)}</div>
          </div>
        </div>

        <div className="order-header-right-section">
          <div className="order-header-label">Order ID:</div>
          <div>{order.id}</div>
        </div>
      </div>
    </>
  )
}