import {NavLink} from 'react-router';
import { useNavigate } from 'react-router';
import { useRef } from 'react';
import CartIcon from '../assets/images/icons/cart-icon.png';
import SearchIcon from '../assets/images/icons/search-icon.png';
import LogoWhiteIcon from '../assets/images/logo-white.png';
import MobileLogoWhiteIcon from '../assets/images/mobile-logo-white.png';

import './Header.css';
import {getCartQuantity} from '../utils/cartQuantity.js'

export function Header({cart}){

  const navigator = useNavigate();

  const inputRef = useRef(null);

  function activateSearch(){
    navigator(`/?search=${inputRef.current.value}`); 
  }

  return (
    // <a> element is used to load a html file, as we are only using a single html file(index.html)
    // to load all the pages we don't have load a new file, <Link> is used to route to a new page without loading
    // <NavLink> is used for links in Header section, this add "active" tag to the 'className' when the link is active
    <div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-link">
          <img className="logo"
            src={LogoWhiteIcon} />
          <img className="mobile-logo"
            src={MobileLogoWhiteIcon} />
        </NavLink>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search" ref={inputRef}/>

        <button className="search-button" onClick={activateSearch}>
          <img className="search-icon" src={SearchIcon} />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders">

          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src={CartIcon}/>
          <div className="cart-quantity">{getCartQuantity(cart)}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  );
}