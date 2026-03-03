import type { Metadata } from 'next';

const pageTitle = 'Explore Indian Handicrafts by Region - Craftkutir';
const pageDescription =
	'Discover authentic Indian handicrafts from North, East, West, Central, and South India. Browse pottery, textiles, jewellery, paintings & more by region.';

export const metadata: Metadata = {
	title: pageTitle,
	description: pageDescription,
	keywords: [
		'Indian handicrafts',
		'crafts by region',
		'North India crafts',
		'South India crafts',
		'East India handicrafts',
		'West India crafts',
		'Central India crafts',
		'pottery',
		'textiles',
		'jewellery',
		'handmade',
		'Craftkutir',
	],
	openGraph: {
		title: pageTitle,
		description: pageDescription,
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: pageTitle,
		description: pageDescription,
	},
	alternates: {
		canonical: '/regions',
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
		},
	},
};

export default function RegionsLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <>{children}</>;
}
