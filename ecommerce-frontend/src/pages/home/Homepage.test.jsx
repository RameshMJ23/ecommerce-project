import {describe, it , expect, vi, beforeAll} from 'vitest';
import {screen, render, within} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from 'react-router';
import axios from 'axios';
import Homepage from './HomePage.jsx';

vi.mock('axios');

describe('HomePage component', () => {

  let loadCart;

  beforeAll(() => {
    axios.get.mockImplementation(async (url) => {
      if(url == 'api/products'){
        return {
          data: [
            {
              id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
              image: "images/products/athletic-cotton-socks-6-pairs.jpg",
              name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
              rating: {
                stars: 4.5,
                count: 87
              },
              priceCents: 1090,
              keywords: ["socks", "sports", "apparel"]
            },
            {
              id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
              image: "images/products/intermediate-composite-basketball.jpg",
              name: "Intermediate Size Basketball",
              rating: {
                stars: 4,
                count: 127
              },
              priceCents: 2095,
              keywords: ["sports", "basketballs"]
            }
          ]
        }
      }
    });

    loadCart = vi.fn();
  });

  it("displays products ", async () => {
    render(
      <MemoryRouter>
        <Homepage cart={[]} loadCart={loadCart}/>
      </MemoryRouter>
    );

    expect(axios.get).toHaveBeenCalledWith('api/products');

    const productContainers = await screen.findAllByTestId('product-container');

    expect(productContainers.length).toBe(2);

    expect(
      within(productContainers[0]).getByText("Black and Gray Athletic Cotton Socks - 6 Pairs")
    ).toBeInTheDocument();

    expect(
      within(productContainers[1]).getByText("Intermediate Size Basketball")
    ).toBeInTheDocument();
  });

  it("tests add to cart", async () => {
    render(<MemoryRouter>
      <Homepage loadCart={loadCart} cart={[]}/>
    </MemoryRouter>);

    const user = userEvent.setup();

    const productContainers = await screen.findAllByTestId("product-container");

    const quantitySelector1 = within(productContainers[0]).getByTestId("quantity-selector");
    const quantitySelector2 = within(productContainers[1]).getByTestId("quantity-selector");
    await user.selectOptions(quantitySelector1, "2");
    await user.selectOptions(quantitySelector2, "3");

    await user.click(within(productContainers[0]).getByTestId('add-to-cart-button'));

    await user.click(within(productContainers[1]).getByTestId('add-to-cart-button'));

    expect(axios.post).toHaveBeenNthCalledWith(1, "api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 2
    });

    expect(axios.post).toHaveBeenNthCalledWith(2, "api/cart-items", {
      productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 3
    });

    expect(loadCart).toHaveBeenCalledTimes(2);
  })
})