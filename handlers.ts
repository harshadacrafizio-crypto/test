

import { http, HttpResponse } from 'msw';
import { CRAFTS_SEED_DATA } from './data/crafts.data';
import type { CraftsResponse, Region, SortValue, Category } from './types';


function applyFilters(
  region: Region | null,
  category: Category | null,  // tightened from string | null
  sort: SortValue,
) {
  let results = [...CRAFTS_SEED_DATA];

  if (region && region !== 'All') {
    results = results.filter((c) => c.region === region);
  }

  if (category) {
    results = results.filter((c) => c.category === category);
  }

  if (sort === 'name-asc') {
    results.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === 'name-desc') {
    results.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sort === 'popularity') {
    results.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0));
  }

  return results;
}


export const handlers = [

  http.get('/api/crafts', ({ request }) => {
    const url = new URL(request.url);
    const region = (url.searchParams.get('region') as Region) ?? null;
    const category = (url.searchParams.get('category') as Category) ?? null; // cast to Category at the boundary
    const sort = (url.searchParams.get('sort') as SortValue) ?? 'default';

    const data = applyFilters(region, category, sort);

    const response: CraftsResponse = { data, total: data.length };
    return HttpResponse.json(response);
  }),

 
  http.get('/api/crafts/:id', ({ params }) => {
    const id = Number(params.id);
    const craft = CRAFTS_SEED_DATA.find((c) => c.id === id);

    if (!craft) {
      return HttpResponse.json(
        { error: `Craft with id ${id} not found` },
        { status: 404 },
      );
    }

    return HttpResponse.json(craft);
  }),
];