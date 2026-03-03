

'use client';

import { useState, useEffect, useMemo } from 'react';
import { fetchCrafts } from '../features/crafts/crafts.service';

import type { CraftsQueryParams, Craft } from '../mocks/types';

type UseCraftsReturn = {
  crafts: Craft[];
  isLoading: boolean;
  error: string | null;

  groupedByCategory: Map<string, Craft[]>;
};

export function useCrafts(params: CraftsQueryParams): UseCraftsReturn {
  const [crafts, setCrafts] = useState<Craft[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

 
  const stableParams = useMemo<CraftsQueryParams>(
    () => ({
      region: params.region,
      category: params.category,
      sort: params.sort,
    }),
    [params.region, params.category, params.sort],
  );

  useEffect(() => {
    let cancelled = false;

    async function loadCrafts() {
      setIsLoading(true);
      setError(null);

      try {
        const { data } = await fetchCrafts(stableParams);
        if (!cancelled) setCrafts(data);
      } catch (err: unknown) {
        if (!cancelled)
          setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadCrafts();

    return () => {
      cancelled = true;
    };
  }, [stableParams]); 

  const groupedByCategory = useMemo(() => {
    const map = new Map<string, Craft[]>();
    for (const craft of crafts) {
      const arr = map.get(craft.category) ?? [];
      arr.push(craft);
      map.set(craft.category, arr);
    }
    return map;
  }, [crafts]);

  return { crafts, isLoading, error, groupedByCategory };
}