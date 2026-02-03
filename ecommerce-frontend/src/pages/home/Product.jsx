import axios from 'axios';
import { useState } from 'react';
import { formatPrice } from '../../utils/money';
import CheckmarkIcon from '../../assets/images/icons/checkmark.png';

export function Product({product, loadCart}){

  const [addedItem, setAddedItem] = useState(false);
  const [quantity, setQuantity] = useState(1);

  async function addToCart(){
    await axios.post('api/cart-items', {
      productId: product.id,
      quantity: quantity
    });

    setAddedItem(true);

    setTimeout(() => {
      setAddedItem(false);
    }, 2000);

    await loadCart();
  }

  return <div className="product-container" data-testid="product-container">
    <div className="product-image-container">
      <img className="product-image"
        data-testid="test-product-image"
        src={product.image} />
    </div>

    <div className="product-name limit-text-to-2-lines">
      {product.name}
    </div>

    <div className="product-rating-container">
      <img className="product-rating-stars"
        data-testid="test-product-rating-image"
        src={`images/ratings/rating-${product.rating.stars * 10}.png`} />
      <div className="product-rating-count link-primary">
        {product.rating.count}
      </div>
    </div>

    <div className="product-price">
      {formatPrice(product.priceCents)}
    </div>

    <div className="product-quantity-container">
      <select 
        value={quantity} 
        data-testid="quantity-selector" 
        onChange={(event) => {
          setQuantity(Number(event.target.value));
      }}>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
        <option value="6">6</option>
        <option value="7">7</option>
        <option value="8">8</option>
        <option value="9">9</option>
        <option value="10">10</option>
      </select>
    </div>

    <div className="product-spacer"></div>

    <div 
      className="added-to-cart"
      style={{opacity: addedItem ? 1 : 0}}>
      <img src={CheckmarkIcon} />
      Added
    </div>

    <button 
      className="add-to-cart-button button-primary" 
      onClick={addToCart}
      data-testid="add-to-cart-button">
      Add to Cart
    </button>
  </div>
}