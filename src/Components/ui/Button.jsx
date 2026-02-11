import React from 'react';
import { cn } from '@/lib/utils';

const Button = React.forwardRef(({ 
  className, 
  variant = 'default', 
  size = 'default', 
  asChild = false,
  children,
  ...props 
}, ref) => {
  const Comp = asChild ? 'span' : 'button';
  
  const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    default: "bg-indigo-600 text-white hover:bg-indigo-700",
    outline: "border-2 border-slate-200 bg-transparent hover:bg-slate-50",
    ghost: "hover:bg-slate-100",
  };
  
  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-8 px-3 text-sm",
    lg: "h-12 px-6 text-lg",
    icon: "h-10 w-10",
  };

  if (asChild) {
    return (
      <Comp className={cn(baseStyles, variants[variant], sizes[size], className)} ref={ref} {...props}>
        {React.cloneElement(children, { className: cn(baseStyles, variants[variant], sizes[size], className) })}
      </Comp>
    );
  }

  return (
    <Comp
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      ref={ref}
      {...props}
    >
      {children}
    </Comp>
  );
});

Button.displayName = 'Button';

export { Button };