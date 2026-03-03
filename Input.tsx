import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	className?: string;
}

export function Input({ className = '', ...props }: InputProps) {
	return (
		<input
			className={`w-full rounded-lg border border-(--ck-text-muted) bg-white px-3 py-2 text-sm font-(--font-body) text-(--color-text-body) transition placeholder:text-(--color-text-muted) focus:border-(--color-brand-primary) focus:ring-2 focus:ring-(--color-brand-primary) focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:text-base ${className} `}
			{...props}
		/>
	);
}
