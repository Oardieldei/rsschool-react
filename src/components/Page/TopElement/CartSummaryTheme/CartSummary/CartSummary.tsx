import { Button } from '../../../../Button/Button';

export const CartSummary = () => {
  const totalItems = 5;
  const totalPrice = 4000;
  return (
    <div className="cart-sum__wrapper">
      <p className="cart-sum_total">
        Total: <span className="cart-sum_total_items">{totalItems}</span> items (
        <span className="cart-sum_total_price">${totalPrice}</span>)
      </p>
      <Button className="cart-sum__open-cart">Cart</Button>
    </div>
  );
};
