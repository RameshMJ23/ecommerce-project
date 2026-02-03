import axios from 'axios';
import {formatPrice} from '../../utils/money.js';
import { useState } from 'react';

export function CartItemDetails({cartItem, loadCart}){

  const [update, setUpdate] = useState(false);
  const [inputValue, setInputValue] = useState(cartItem.quantity);

  async function deleteItem(){
    await axios.delete(`api/cart-items/${cartItem.productId}`);
    await loadCart();
  }

  async function updateQuantity(){

    if(update){
      await axios.put(`api/cart-items/${cartItem.productId}`, {
        quantity: Number(inputValue)
      });
      await loadCart();
    }

    setUpdate(!update);
  }

  function changeInput(event){
    setInputValue(event.target.value);
  }

  return <>
    <img className="product-image"
      src={cartItem.product.image} />

    <div className="cart-item-details">
      <div className="product-name">
        {cartItem.product.name}
      </div>
      <div className="product-price">
        {formatPrice(cartItem.product.priceCents)}
      </div>
      <div className="product-quantity">
        <span>
          Quantity: 
            {update && <input value={inputValue} className="quantity-input" type='text' onChange={changeInput}/>} 
            <span className="quantity-label">{cartItem.quantity}</span>
        </span>
        <span className="update-quantity-link link-primary" onClick={updateQuantity}>
          Update
        </span>
        <span className="delete-quantity-link link-primary" onClick={deleteItem}>
          Delete
        </span>
      </div>
    </div>
  </>
}