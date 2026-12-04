import { twMerge } from 'tailwind-merge';
import { buttonBaseStyles, buttonVariants, type ButtonVariant } from './style';

export interface ButtonProps extends React.ComponentProps<'button'> {
  variant?: ButtonVariant;
}

export const Button = ({
  variant = 'primary',
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={twMerge(buttonBaseStyles, buttonVariants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};
