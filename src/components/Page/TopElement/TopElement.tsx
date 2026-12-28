import { CartSummaryTheme } from './CartSummaryTheme/CartSummaryTheme';
import { Logo } from './Logo/Logo';

export const TopElement = () => {
  return (
    <div className="top__element">
      <Logo />
      <CartSummaryTheme />
    </div>
  );
};
