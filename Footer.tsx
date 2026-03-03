'use client';

import Link from 'next/link';
import { footerConfig } from './config';
import { FooterBrand } from './FooterBrand';
import { FooterSection } from './FooterSection';
import { FooterLink } from './FooterLink';
import { FooterContactItem } from './FooterContactItem';
import { FooterSocialLinks } from './FooterSocialLinks';
import styles from './footer.module.css';

export interface FooterProps {
	/** Override config (e.g. for i18n or A/B). Defaults to footerConfig. */
	config?: typeof footerConfig;
}

/**
 * Main footer: brand, explore/know links, contact, social, copyright.
 * Semantic HTML, responsive layout, configurable via config.
 */
export function Footer({ config = footerConfig }: FooterProps) {
	const {
		exploreLinks,
		knowLinks,
		contactItems,
		socialLinks,
		brandTagline,
		companyName,
		sitemapHref,
	} = config;

	const year = new Date().getFullYear();

	return (
		<footer className={styles.footer} role="contentinfo">
			<div className={styles.container}>
				<div className={styles.grid}>
					<FooterBrand name="CraftKutir" tagline={brandTagline} />

					<FooterSection title="Explore" id="footer-explore">
						<ul className={styles.linkList} role="list">
							{exploreLinks.map(link => (
								<li key={link.name} className={styles.linkListItem}>
									<FooterLink name={link.name} href={link.href} />
								</li>
							))}
						</ul>
					</FooterSection>

					<FooterSection title="Know" id="footer-know">
						<ul className={styles.linkList} role="list">
							{knowLinks.map(link => (
								<li key={link.name} className={styles.linkListItem}>
									<FooterLink name={link.name} href={link.href} />
								</li>
							))}
						</ul>
					</FooterSection>

					<FooterSection title="Connect" id="footer-connect">
						{contactItems.map(item => (
							<FooterContactItem
								key={item.text}
								iconPath={item.iconPath}
								text={item.text}
								type={item.type}
							/>
						))}
						<FooterSocialLinks links={socialLinks} />
					</FooterSection>
				</div>

				<div className={styles.footerBottom}>
					<p className={styles.copyright}>
						© {year} {companyName}. All rights reserved.
					</p>
					<nav aria-label="Footer legal">
						<Link href={sitemapHref} className={styles.sitemapLink}>
							Sitemap
						</Link>
					</nav>
				</div>
			</div>
		</footer>
	);
}
