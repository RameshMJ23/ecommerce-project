import {beforeAll, describe, it, vi, expect} from "vitest";
import {render, screen, within} from '@testing-library/react';
import { MemoryRouter, useLocation } from "react-router";
import userEvent from "@testing-library/user-event";
import axios from "axios";

import {PaymentSummary} from './PaymentSummary';

vi.mock('axios');

describe('Payment summary', () => {

  let paymentSumary;
  let loadCart;

  beforeAll(() => {
    paymentSumary = {
      "totalItems": 5,
      "productCostCents": 7460,
      "shippingCostCents": 499,
      "totalCostBeforeTaxCents": 7959,
      "taxCents": 796,
      "totalCostCents": 8755
    };

    loadCart = vi.fn();
  });
  
  it("tests costs", () => {
    render(
      <MemoryRouter>
        <PaymentSummary 
          paymentDetails={paymentSumary}
          loadCart={loadCart}/>
      </MemoryRouter>
    );

    const productCost = screen.getByTestId('ps-product-cost');
    const shippingCost = screen.getByTestId('ps-shipping-cost');
    const beforeTaxCost = screen.getByTestId('ps-before-tax-cost');
    const taxCost = screen.getByTestId('ps-tax-cost');
    const totalCost = screen.getByTestId('ps-total-cost');

    expect(within(productCost).getByText("$74.60")).toBeInTheDocument();
    expect(within(shippingCost).getByText("$4.99")).toBeInTheDocument();   
    expect(within(beforeTaxCost).getByText("$79.59")).toBeInTheDocument();    
    expect(within(taxCost).getByText("$7.96")).toBeInTheDocument();
    expect(within(totalCost).getByText("$87.55")).toBeInTheDocument();

    // alternative way to check text insde the element
    // toHaveTextContnet checks whether the content is available, but getByText searches for the exact match
    expect(productCost).toHaveTextContent("$74.60");
  });

  it("clicks place order", async () => {
    render(
      <MemoryRouter>
        <PaymentSummary 
          paymentDetails={paymentSumary}
          loadCart={loadCart}/>
        <Location/>
      </MemoryRouter>
    );

    const user = userEvent.setup();

    await user.click(screen.getByTestId('place-order-button'));

    expect(axios.post).toHaveBeenCalledWith('api/orders');
    expect(loadCart).toHaveBeenCalled();
    console.log(screen.getByTestId('url-path'));
    expect(within(screen.getByTestId('url-path')).getByText("/orders")).toBeInTheDocument();
  });
});

function Location(){
  const location = useLocation();

  return <div data-testid='url-path'>{location.pathname}</div>
}