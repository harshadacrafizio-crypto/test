'use client';

import type { Region } from './constants';
import { REGION_HERO_BACKGROUNDS, REGION_SUBTITLES } from './constants';

type RegionsHeroSectionProps = {
	region: Region;
	category: string | null; // Category name when selected, null otherwise
};

export function RegionsHeroSection({ region, category }: RegionsHeroSectionProps) {
	const title =
		region === 'All' ? 'Regions of Crafts & Cultures' : `${region} Indian Crafts`;
	const subtitle = category
		? `Discover ${category} from India`
		: 'Explore the rich tapestry of Indian crafts from every corner of the country.';


//region bg iamge will change according to the filter selecteed 
const heroBackgrounds: Record<string, string> = {
  All:     "https://cdn.prod.website-files.com/6967cb2562ae0106bf3840c3/696a042d5a5a89fd01b3bad0_silk%20road.png",
  North:   "https://cdn.prod.website-files.com/6967cb2562ae0106bf3840c3/696a0bd4541b296b19f1a955_North.png",
  Central: "https://cdn.prod.website-files.com/6967cb2562ae0106bf3840c3/696b68493bdd4fa032c1ca48_Central%20india.png",
  West:    "https://cdn.prod.website-files.com/6967cb2562ae0106bf3840c3/696a9f7cf152505d59f333c4_West.png",
  East:    "https://cdn.prod.website-files.com/6967cb2562ae0106bf3840c3/696a9f7ce731bd61d90d428f_east.png",
  South:   "https://cdn.prod.website-files.com/6967cb2562ae0106bf3840c3/696a9f7c62564864a3905f4a_south.png",
};
const backgroundImage = heroBackgrounds[region] ?? heroBackgrounds["All"];
	const gradient =
		'linear-gradient(90deg, rgba(253,248,237,0.85) 0%, rgba(253,248,237,0.5) 50%, rgba(253,248,237,0.2) 100%)';

	return (
		<section
			role="banner"
			aria-labelledby="region-hero-title"
			aria-describedby="region-hero-subtitle"
			className="relative overflow-hidden"
			style={{
				aspectRatio: '16 / 6',
				display: 'grid',
				gridTemplateColumns: '1fr 1.2fr',
				alignItems: 'center',
				backgroundImage: `${gradient}, url(${backgroundImage})`,
				backgroundSize: 'cover',
				backgroundPosition: 'center',
				backgroundRepeat: 'no-repeat',
				borderRadius: '16px',
				boxShadow: '0 10px 25px rgba(92, 53, 21, 0.15)',
				border: '1px solid rgba(255, 255, 255, 0.5)',
				transition: 'background-image 0.5s ease',
				height: 'auto',
				paddingLeft: '60px',
				paddingRight: '40px',
				marginBottom: '10px',
			}}
		>
			{/* Content wrapper - left column - key triggers animation on region/category change */}
			<div
				key={`${region}-${category ?? 'all'}`}
				className="animate-hero-fade-up"
				style={{
					maxWidth: '520px',
					textAlign: 'left',
					opacity: 0.88,
				}}
			>
				<h1
					id="region-hero-title"
					style={{
						fontFamily: 'var(--font-cormorant)',
						fontSize: '38px',
						fontWeight: 700,
						color: '#5c3515',
						marginBottom: '8px',
						textShadow: '0 1px 2px rgba(196, 154, 74, 0.2)',
						transition: 'opacity 0.3s ease',
					}}
				>
					{title}
				</h1>
				<p
					id="region-hero-subtitle"
					style={{
						fontFamily: 'var(--font-cormorant)',
						fontSize: '15px',
						fontWeight: 400,
						lineHeight: 1.5,
						color: '#6d4c30',
						marginBottom: '8px',
						textShadow: '0 1px 2px rgba(196, 154, 74, 0.2)',
						transition: 'opacity 0.3s ease',
					}}
				>
					{subtitle}
				</p>
			</div>
			{/* Right column - empty visual space for background */}
			<div aria-hidden />
		</section>
	);
}
