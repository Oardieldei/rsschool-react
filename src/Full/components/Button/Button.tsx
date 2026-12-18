interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button = (props: ButtonProps) => {
  const { className = '', type = 'button', children } = props;

  return (
    <button className={`${className} button`} type={type}>
      {children}
    </button>
  );
};

export default Button;
