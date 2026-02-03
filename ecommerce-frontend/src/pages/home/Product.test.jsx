import {describe, it , expect, vi, beforeAll} from 'vitest';
import {screen, render} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from 'axios';
import {Product} from './Product';

vi.mock('axios');

describe('Product page', () => {

  let product;
  let loadCart;
  let user;

  beforeAll(() => {
    product = {
      id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      image: "images/products/intermediate-composite-basketball.jpg",
      name: "Intermediate Size Basketball",
      rating: {
        stars: 4,
        count: 127
      },
      priceCents: 2095,
      keywords: ["sports", "basketballs"]
    };

    loadCart = vi.fn();   

    user = userEvent.setup();
  });


  it('checks product components', () => {
    render(<Product product={product} loadCart={loadCart}/>);

    expect(
      screen.getByText('Intermediate Size Basketball')
    ).toBeInTheDocument();

    expect(
      screen.getByText('$20.95')
    ).toBeInTheDocument();
    
    expect(
      screen.getByTestId('test-product-image')
    ).toHaveAttribute('src', "images/products/intermediate-composite-basketball.jpg");

    expect(
      screen.getByText('127')
    ).toBeInTheDocument();

    expect(
      screen.getByTestId('test-product-rating-image')
    ).toHaveAttribute('src', "images/ratings/rating-40.png");
  });

  it('adds product to cart', async () => {
      render(<Product product={product} loadCart={loadCart}/>);

      await user.click(screen.getByTestId("add-to-cart-button"));

      expect(axios.post).toHaveBeenCalledWith("api/cart-items", {
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 1
      });

      expect(loadCart).toHaveBeenCalled();
  });

  it('checks quantity', async () => {
      render(<Product product={product} loadCart={loadCart}/>);

      const quantitySelector = screen.getByTestId("quantity-selector");

      expect(quantitySelector).toHaveValue("1");

      await user.selectOptions(quantitySelector, "3");

      expect(quantitySelector).toHaveValue("3");

      await user.click(screen.getByTestId("add-to-cart-button"));

      expect(axios.post).toHaveBeenCalledWith('api/cart-items', {
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 3
      });

      expect(loadCart).toHaveBeenCalled();
  });
})