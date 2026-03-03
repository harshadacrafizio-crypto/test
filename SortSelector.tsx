'use client';

import { useState, useRef, useEffect } from 'react';
import { SORT_OPTIONS, type SortValue } from './constants';

type SortSelectorProps = {
	value: SortValue;
	onChange: (sort: SortValue) => void;
};

const inputBaseStyle: React.CSSProperties = {
	width: '100%',
	paddingTop: '10px',
	paddingRight: '40px',
	paddingBottom: '10px',
	paddingLeft: '12px',
	fontFamily: 'var(--font-cormorant)',
	fontSize: '16px',
	fontWeight: 600,
	color: '#5c3515',
	backgroundColor: '#FFFFFF',
	border: '1px solid #c49a4a',
	borderRadius: '4px',
	boxShadow: '0 0 0 2px rgba(196, 154, 74, 0.2)',
};

export function SortSelector({ value, onChange }: SortSelectorProps) {
	const [isOpen, setIsOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const selectedLabel = SORT_OPTIONS.find((o) => o.value === value)?.label ?? 'Default';

	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
				setIsOpen(false);
			}
		}
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const handleSelect = (sortValue: SortValue) => {
		onChange(sortValue);
		setIsOpen(false);
	};

	return (
		<div ref={containerRef} className="relative">
			<button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				style={{
					...inputBaseStyle,
					position: 'relative',
					display: 'flex',
					alignItems: 'center',
				}}
				className="w-full cursor-pointer text-left outline-none"
				aria-expanded={isOpen}
				aria-haspopup="listbox"
				aria-label={`Sort crafts by: ${selectedLabel}`}
			>
				<span className="flex-1">{selectedLabel}</span>
				<span
					className="absolute right-3 top-1/2 shrink-0 text-[10px]"
					style={{
						transform: `translateY(-50%) rotate(${isOpen ? 180 : 0}deg)`,
						transition: 'transform 0.2s ease',
					}}
					aria-hidden
				>
					▼
				</span>
			</button>
			{isOpen && (
				<ul
					role="listbox"
					className="absolute z-10 mt-1 w-full rounded border border-[#c49a4a] bg-white shadow-lg"
					style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
				>
					{SORT_OPTIONS.map((opt) => (
						<li
							key={opt.value}
							role="option"
							aria-selected={value === opt.value}
							onClick={() => handleSelect(opt.value)}
							className="cursor-pointer px-3 py-2 hover:bg-[#fdf8ed]"
							style={{
								fontFamily: 'var(--font-cormorant)',
								fontSize: '16px',
								fontWeight: 600,
								color: '#5c3515',
								backgroundColor: value === opt.value ? '#fdf8ed' : undefined,
							}}
						>
							{opt.label}
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
