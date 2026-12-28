import { CartSummary } from './CartSummary/CartSummary';
import { Theme } from './Theme/Theme';

export const CartSummaryTheme = () => {
  return (
    <div className="cart-sum_theme__wrapper">
      <CartSummary />
      <Theme />
    </div>
  );
};
