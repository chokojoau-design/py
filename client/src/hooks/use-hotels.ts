import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type HotelWithPrices } from "@shared/routes";

export function useHotels(filters?: { search?: string; location?: string }) {
  const queryKey = [api.hotels.list.path, filters];
  return useQuery({
    queryKey,
    queryFn: async () => {
      // Build query string manually or use URLSearchParams since input is optional
      const url = new URL(window.location.origin + api.hotels.list.path);
      if (filters?.search) url.searchParams.append("search", filters.search);
      if (filters?.location) url.searchParams.append("location", filters.location);
      
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch hotels");
      return api.hotels.list.responses[200].parse(await res.json());
    },
  });
}

export function useHotel(id: number) {
  return useQuery({
    queryKey: [api.hotels.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.hotels.get.path, { id });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch hotel details");
      return api.hotels.get.responses[200].parse(await res.json());
    },
  });
}

export function useCrawlHotels() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.hotels.crawl.path, {
        method: api.hotels.crawl.method,
      });
      if (!res.ok) throw new Error("Failed to crawl hotels");
      return api.hotels.crawl.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.hotels.list.path] });
    },
  });
}
