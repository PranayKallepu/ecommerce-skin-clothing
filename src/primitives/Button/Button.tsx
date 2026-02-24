import React from 'react';
import { ComponentOverrides } from '../../types';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, ComponentOverrides {
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className = '', variant = 'primary', size = 'md', children, ...props }, ref) => {
        const baseStyles = 'inline-flex items-center justify-center rounded-full font-bold transition-all transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2';

        const variants = {
            primary: 'bg-skin-primary text-skin-primary-foreground hover:bg-gray-800 focus:ring-skin-primary',
            secondary: 'bg-skin-secondary text-skin-secondary-foreground hover:bg-gray-200 focus:ring-skin-secondary-foreground',
            outline: 'bg-transparent border-2 border-skin-primary text-skin-primary hover:bg-skin-muted focus:ring-skin-primary',
        };

        const sizes = {
            sm: 'py-2 px-3 text-sm',
            md: 'py-3 px-4 text-base',
            lg: 'py-4 px-6 text-lg',
        };

        const disabledStyles = props.disabled ? 'opacity-50 cursor-not-allowed transform-none' : '';

        // Using standard tailwind classes mapped to the skin tokens
        const compiledVariant = variants[variant];

        return (
            <button
                ref={ref}
                className={`${baseStyles} ${compiledVariant} ${sizes[size]} ${disabledStyles} ${className}`.trim()}
                {...props}
            >
                {children}
            </button>
        );
    }
);

Button.displayName = 'Button';
