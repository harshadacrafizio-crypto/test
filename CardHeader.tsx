import { ReactNode } from 'react';

interface CardHeaderProps {
	children: ReactNode;
	className?: string;
}

export function CardHeader({ children, className = '' }: CardHeaderProps) {
	return (
		<div
			className={`border-b border-(--ck-text-muted) px-4 py-3 sm:px-6 sm:py-4 ${className} `}
		>
			{children}
		</div>
	);
}
