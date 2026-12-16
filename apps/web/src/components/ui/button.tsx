import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
  {
    variants: {
      variant: {
        default: 'border border-white/20 bg-primary text-white shadow-[0_8px_20px_rgba(100,37,168,.38),inset_0_1px_0_rgba(255,255,255,.24)] hover:bg-[#7434B8] hover:shadow-[0_12px_28px_rgba(100,37,168,.48),0_0_22px_rgba(185,154,232,.22)] hover:-translate-y-0.5',
        secondary: 'border border-white/20 bg-white/[0.07] text-white shadow-[0_8px_24px_rgba(4,1,10,.28),inset_0_1px_0_rgba(255,255,255,.16)] backdrop-blur-2xl hover:border-[#B99AE8]/50 hover:bg-primary/20 hover:shadow-[0_12px_30px_rgba(100,37,168,.24)] hover:-translate-y-0.5',
        ghost: 'text-muted-foreground hover:bg-white/5 hover:text-white',
        outline: 'border border-[#B99AE8]/40 bg-white/[0.045] text-white shadow-[0_6px_18px_rgba(4,1,10,.22)] backdrop-blur-xl hover:border-[#B99AE8]/70 hover:bg-primary/20 hover:shadow-[0_10px_24px_rgba(100,37,168,.22)]',
        destructive: 'bg-destructive text-white hover:bg-red-600',
        link: 'text-primary-glow underline-offset-4 hover:underline rounded-none',
      },
      size: {
        default: 'h-11 px-6',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-12 px-8 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            {children}
          </>
        ) : (
          children
        )}
      </Comp>
    );
  },
);
Button.displayName = 'Button';
