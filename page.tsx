'use client';

import { useState } from 'react';
import { ControlPanel, RegionsHeroSection } from '@/components/regions';
import type { Region, Category, SortValue } from '@/components/regions';
import { RegionContainer } from '@/features/region/components/RegionContainer';
import CustomCarousel from '@/components/custom-carousel/CustomCarausel';
import { CATEGORY_BACKGROUNDS } from '@/mockdata/crafts'; // only keeping bg map
import { useCrafts } from '@/hooks/useCrafts';

const REGIONS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Explore Indian Handicrafts by Region',
  description:
    'Discover authentic Indian handicrafts from North, East, West, Central, and South India.',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: ['North', 'East', 'West', 'Central', 'South'].map((region, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${region} Indian Crafts`,
    })),
  },
};

export default function RegionsPage() {
  const [filters, setFilters] = useState<{
    region: Region;
    category: Category | null;
    sort: SortValue;
  }>({ region: 'All', category: null, sort: 'default' });

  // ✅ NOW using MSW-backed API instead of static craftsData
  const { groupedByCategory, isLoading, error } = useCrafts({
    region: filters.region,
    category: filters.category ?? undefined,
    sort: filters.sort,
  });

  const toCarouselImages = (crafts: ReturnType<typeof useCrafts>['crafts']) =>
    crafts.map((c) => ({
      id: String(c.id),
      src: c.image,
      alt: c.title,
      title: c.title,
      description: c.description,
      artisanTag: c.author ?? 'Artisan',
    }));

  return (
    <main
      role="main"
      aria-label="Explore Indian handicrafts by region"
      style={{
        display: 'flex',
        flexDirection: 'row',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: '#fdf8ed',
        marginTop: '96px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(REGIONS_JSON_LD) }}
      />

      <ControlPanel onFiltersChange={setFilters} />

      <div
        role="region"
        aria-label="Craft listings and region content"
        style={{
          flex: 1,
          minWidth: 0,
          height: '100%',
          overflowY: 'auto',
          padding: '32px',
        }}
      >
        <RegionsHeroSection region={filters.region} category={filters.category} />

        {/* Loading */}
        {isLoading && (
          <div
            style={{
              textAlign: 'center',
              padding: '60px 20px',
              fontFamily: 'var(--font-cormorant)',
              fontSize: '22px',
              color: '#8a6a40',
            }}
          >
            Loading crafts…
          </div>
        )}

        {/* Error */}
        {error && !isLoading && (
          <div
            style={{
              textAlign: 'center',
              padding: '60px 20px',
              fontFamily: 'var(--font-cormorant)',
              fontSize: '18px',
              color: '#c0392b',
            }}
          >
            {error}
          </div>
        )}

        {/* No results */}
        {!isLoading && !error && groupedByCategory.size === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: '60px 20px',
              fontFamily: 'var(--font-cormorant)',
              fontSize: '22px',
              color: '#8a6a40',
            }}
          >
            No crafts found for the selected filters.
          </div>
        )}

        {/* Craft carousels */}
        {!isLoading &&
          Array.from(groupedByCategory.entries()).map(([category, crafts]) => {
            const bgImage = CATEGORY_BACKGROUNDS[category] ?? '/HeroBackround.jpeg';
            return (
              <RegionContainer
                key={category}
                backgroundImage={bgImage}
                title={category}
              >
                <CustomCarousel
                  images={toCarouselImages(crafts)}
                  slideGap={16}
                  carouselWidth="100%"
                  visibleSlides={3}
                />
              </RegionContainer>
            );
          })}
      </div>
    </main>
  );
}