import type {
  CraftsQueryParams,
  CraftsResponse,
  Craft,
} from "@/mocks/types";

const BASE_URL = "/api";

export async function fetchCrafts(
  params: CraftsQueryParams = {}
): Promise<CraftsResponse> {
  const searchParams = new URLSearchParams();

  if (params.region && params.region !== "All") {
    searchParams.set("region", params.region);
  }

  if (params.category) {
    searchParams.set("category", params.category);
  }

  if (params.sort && params.sort !== "default") {
    searchParams.set("sort", params.sort);
  }

  const query = searchParams.toString();
  const response = await fetch(
    `${BASE_URL}/crafts${query ? `?${query}` : ""}`
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch crafts: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}

export async function fetchCraftById(id: number): Promise<Craft> {
  const response = await fetch(`${BASE_URL}/crafts/${id}`);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch craft ${id}: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}