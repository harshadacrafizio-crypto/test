import { LabelHTMLAttributes } from 'react';

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
	className?: string;
}

export function Label({ className = '', ...props }: LabelProps) {
	return (
		<label
			className={`mb-1 block text-sm font-medium text-(--color-text-heading) ${className} `}
			{...props}
		/>
	);
}
