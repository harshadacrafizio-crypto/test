import { ReactNode } from 'react';

interface CardProps {
	children: ReactNode;
	className?: string;
}

export function Card({ children, className = '' }: CardProps) {
	return (
		<div
			className={`rounded-xl border border-(--ck-text-muted) bg-(--color-bg-default) shadow-sm transition-shadow hover:shadow-md ${className} `}
		>
			{children}
		</div>
	);
}
