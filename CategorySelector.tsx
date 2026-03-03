'use client';

import { useState, useRef, useEffect } from 'react';
import type { Category } from './constants';
import { CATEGORIES } from './constants';

type CategorySelectorProps = {
	value: Category | null;
	onChange: (category: Category | null) => void;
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

export function CategorySelector({ value, onChange }: CategorySelectorProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [query, setQuery] = useState(value ?? '');
	const containerRef = useRef<HTMLDivElement>(null);

	const filteredCategories = CATEGORIES.filter((cat) =>
		cat.toLowerCase().includes(query.toLowerCase())
	);

	useEffect(() => {
		setQuery(value ?? '');
	}, [value]);

	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
				setIsOpen(false);
			}
		}
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const handleSelect = (category: Category) => {
		onChange(category);
		setQuery(category);
		setIsOpen(false);
	};

	const handleClear = () => {
		onChange(null);
		setQuery('');
		setIsOpen(false);
	};

	return (
		<div ref={containerRef} className="relative">
			<div className="relative">
				<input
					type="text"
					value={query}
					onChange={(e) => {
						setQuery(e.target.value);
						setIsOpen(true);
					}}
					onFocus={() => setIsOpen(true)}
					placeholder="Select category..."
					style={inputBaseStyle}
					className="outline-none"
					aria-expanded={isOpen}
					aria-haspopup="listbox"
					aria-label="Select craft category"
				/>
				<span
					className="absolute right-3 top-1/2 shrink-0 text-[8px]"
					style={{
						transform: `translateY(-50%) rotate(${isOpen ? 180 : 0}deg)`,
						transition: 'transform 0.2s ease',
					}}
					aria-hidden
				>
					▼
				</span>
			</div>
			{isOpen && (
				<ul
					role="listbox"
					className="absolute z-10 mt-1 max-h-48 w-full overflow-auto rounded border border-[#c49a4a] bg-white shadow-lg"
					style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
				>
					<li
						role="option"
						onClick={handleClear}
						className="cursor-pointer px-3 py-2 hover:bg-[#fdf8ed]"
						style={{
							fontFamily: 'var(--font-cormorant)',
							fontSize: '16px',
							fontWeight: 600,
							color: '#5c3515',
						}}
					>
						Clear selection
					</li>
					{filteredCategories.length === 0 ? (
						<li
							className="px-3 py-2 text-[#8a817c]"
							style={{ fontFamily: 'var(--font-cormorant)', fontSize: '16px' }}
						>
							No matches
						</li>
					) : (
						filteredCategories.map((cat) => (
							<li
								key={cat}
								role="option"
								aria-selected={value === cat}
								onClick={() => handleSelect(cat)}
								className="cursor-pointer px-3 py-2 hover:bg-[#fdf8ed]"
								style={{
									fontFamily: 'var(--font-cormorant)',
									fontSize: '16px',
									fontWeight: 600,
									color: '#5c3515',
									backgroundColor: value === cat ? '#fdf8ed' : undefined,
								}}
							>
								{cat}
							</li>
						))
					)}
				</ul>
			)}
		</div>
	);
}
