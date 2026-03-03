'use client';

import type { Region } from './constants';

type RegionFilterButtonsProps = {
	value: Region;
	onChange: (region: Region) => void;
};

const REGIONS: Region[] = ['All', 'North', 'East', 'West', 'Central', 'South'];

export function RegionFilterButtons({ value, onChange }: RegionFilterButtonsProps) {
	return (
		<div
			className="grid grid-cols-2 gap-2"
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(2, 1fr)',
				gap: '8px',
			}}
		>
			{REGIONS.map((region) => {
				const isActive = value === region;
				return (
					<button
						key={region}
						type="button"
						onClick={() => onChange(region)}
						aria-pressed={isActive}
						aria-label={`Filter by ${region} region`}
						className="font-semibold transition-colors"
						style={{
							padding: '8px 5px',
							fontFamily: 'var(--font-cormorant)',
							fontSize: '15px',
							fontWeight: 600,
							color: isActive ? '#ffffff' : '#c49a4a',
							background: isActive ? '#8b3f2b' : '#ffffff',
							border: `1px solid ${isActive ? '#8b3f2b' : 'rgba(196,154,74,0.4)'}`,
							borderRadius: '6px',
							boxShadow: isActive ? '0 3px 8px rgba(139,63,43,0.25)' : 'none',
							cursor: 'pointer',
						}}
					>
						{region}
					</button>
				);
			})}
		</div>
	);
}
