import { ReactNode } from 'react';

interface CardDescriptionProps {
	children: ReactNode;
	className?: string;
}

export function CardDescription({ children, className = '' }: CardDescriptionProps) {
	return (
		<p
			className={`mt-1 text-sm leading-relaxed font-(--font-body) text-(--color-text-muted) sm:text-base ${className} `}
		>
			{children}
		</p>
	);
}
