import { ReactNode } from 'react';

interface CardTitleProps {
	children: ReactNode;
	className?: string;
}

export function CardTitle({ children, className = '' }: CardTitleProps) {
	return (
		<h3
			className={`text-lg leading-snug font-(--font-heading) text-(--color-text-heading) sm:text-xl ${className} `}
		>
			{children}
		</h3>
	);
}
