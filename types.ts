/**
 * Shared TypeScript types for the Footer module.
 */

export interface FooterLinkItem {
	name: string;
	href: string;
}

export interface ContactItemData {
	iconPath: string;
	text: string;
	/** Optional: for email/phone use type for accessibility */
	type?: 'email' | 'phone' | 'chat';
}

export interface SocialLinkData {
	href: string;
	path: string;
	viewBox: string;
	/** Accessible label for the social platform */
	label: string;
}

export interface FooterConfig {
	exploreLinks: FooterLinkItem[];
	knowLinks: FooterLinkItem[];
	contactItems: ContactItemData[];
	socialLinks: SocialLinkData[];
	brandTagline: string;
	companyName: string;
	sitemapHref: string;
}
