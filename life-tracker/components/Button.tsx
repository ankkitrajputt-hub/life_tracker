import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  let baseClasses = "font-bold py-3 px-6 rounded-xl transition-all duration-100 active:translate-y-1 active:border-b-0 focus:outline-none select-none";
  let variantClasses = "";

  switch (variant) {
    case 'primary':
      variantClasses = "bg-neutral text-white border-b-4 border-neutralDark hover:bg-[#45b8b0]";
      break;
    case 'secondary':
      variantClasses = "bg-white text-text border-b-4 border-gray-200 hover:bg-gray-50";
      break;
    case 'danger':
      variantClasses = "bg-dread text-white border-b-4 border-dreadDark hover:bg-[#e05555]";
      break;
  }

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};