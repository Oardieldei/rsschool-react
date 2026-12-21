interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button = (props: ButtonProps) => {
  const { className = '', type = 'button', children, ...rest } = props;

  return (
    <button className={`button ${className}`} type={type} {...rest}>
      {children}
    </button>
  );
};

export default Button;
