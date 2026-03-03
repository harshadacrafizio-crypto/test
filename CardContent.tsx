import { ReactNode } from 'react';

interface CardContentProps {
	children: ReactNode;
	className?: string;
}

export function CardContent({ children, className = '' }: CardContentProps) {
	return (
		<div
			className={`px-4 py-4 text-sm leading-relaxed text-(--color-text-body) sm:px-6 sm:py-5 sm:text-base ${className} `}
		>
			{children}
		</div>
	);
}
