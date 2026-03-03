import React, { forwardRef } from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: 'primary' | 'secondary' | 'ghost';
	size?: 'sm' | 'md' | 'lg';
};

const variantStyles: Record<NonNullable<ButtonProps['variant']>, React.CSSProperties> = {
	primary: {
		background: '#2563eb',
		color: '#ffffff',
		border: 'none',
	},
	secondary: {
		background: '#e5e7eb',
		color: '#111827',
		border: '1px solid #d1d5db',
	},
	ghost: {
		background: 'transparent',
		color: '#111827',
		border: 'none',
	},
};

const sizeStyles: Record<NonNullable<ButtonProps['size']>, React.CSSProperties> = {
	sm: { padding: '6px 10px', fontSize: 14 },
	md: { padding: '8px 14px', fontSize: 16 },
	lg: { padding: '12px 18px', fontSize: 18 },
};

const baseStyle: React.CSSProperties = {
	display: 'inline-flex',
	alignItems: 'center',
	justifyContent: 'center',
	gap: 8,
	borderRadius: 6,
	lineHeight: 1,
	userSelect: 'none',
	transition: 'opacity 150ms ease, transform 100ms ease',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	({ children, variant = 'primary', size = 'md', disabled, style, className, ...props }, ref) => {
		const combinedStyle: React.CSSProperties = {
			...baseStyle,
			...variantStyles[variant],
			...sizeStyles[size],
			opacity: disabled ? 0.6 : 1,
			cursor: disabled ? 'not-allowed' : 'pointer',
			...style,
		};

		return (
			<button
				ref={ref}
				aria-disabled={disabled}
				disabled={disabled}
				style={combinedStyle}
				className={className}
				{...props}
			>
				{children}
			</button>
		);
	}
);

Button.displayName = 'Button';

export default Button;
