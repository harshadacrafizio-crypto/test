'use client';

import { useState } from 'react';
import { RegionFilterButtons } from './RegionFilterButtons';
import { CategorySelector } from './CategorySelector';
import { SortSelector } from './SortSelector';
import type { Region } from './constants';
import type { SortValue } from './constants';
import type { Category } from './constants';

const sectionHeadingStyle: React.CSSProperties = {
	fontFamily: 'var(--font-cormorant)',
	fontSize: '18px',
	fontWeight: 700,
	color: '#c49a4a',
	textTransform: 'uppercase',
	letterSpacing: '1px',
	marginBottom: '10px',
};

type ControlPanelProps = {
	onFiltersChange?: (filters: {
		region: Region;
		category: Category | null;
		sort: SortValue;
	}) => void;
};

export function ControlPanel({ onFiltersChange }: ControlPanelProps) {
	const [region, setRegion] = useState<Region>('All');
	const [category, setCategory] = useState<Category | null>(null);
	const [sort, setSort] = useState<SortValue>('default');

	const notify = (r: Region, c: Category | null, s: SortValue) => {
		onFiltersChange?.({ region: r, category: c, sort: s });
	};

	const handleRegionChange = (r: Region) => {
		setRegion(r);
		notify(r, category, sort);
	};

	const handleCategoryChange = (c: Category | null) => {
		setCategory(c);
		notify(region, c, sort);
	};

	const handleSortChange = (s: SortValue) => {
		setSort(s);
		notify(region, category, s);
	};

	return (
		<aside
			aria-label="Filter crafts by region, category, and sort order"
			className="shrink-0 overflow-y-auto"
			style={{
				width: '300px',
				minWidth: '280px',
				height: '100%',
				position: 'sticky',
				overflowY: 'auto',
				/* Add texture image at /public/texture.png for paper/fabric effect */
				backgroundImage: 'url(/regionControlPanel.jpg), linear-gradient(180deg, #f5efe6 0%, #ebe2d6 100%)',
				backgroundSize: 'cover, cover',
				backgroundPosition: 'center, center',
				backgroundRepeat: 'no-repeat, no-repeat',
				padding: '25px 20px',
				zIndex: 5,
				backgroundColor: '#f5efe6',
			}}
		>
			{/* Region section */}
			<section aria-labelledby="filter-region-heading" className="mb-6">
				<h2 id="filter-region-heading" style={sectionHeadingStyle}>Region</h2>
				<RegionFilterButtons value={region} onChange={handleRegionChange} />
			</section>

			{/* Category section */}
			<section aria-labelledby="filter-category-heading" className="mb-6">
				<h2 id="filter-category-heading" style={sectionHeadingStyle}>Category</h2>
				<CategorySelector value={category} onChange={handleCategoryChange} />
			</section>

			{/* Sort section */}
			<section aria-labelledby="filter-sort-heading">
				<h2 id="filter-sort-heading" style={sectionHeadingStyle}>Sort</h2>
				<SortSelector value={sort} onChange={handleSortChange} />
			</section>
		</aside>
	);
}
