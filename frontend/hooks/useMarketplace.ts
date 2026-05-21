"use client";

import { useEffect, useState } from "react";
import { fetchMarketplace } from "../lib/api";
import type { ServiceListing } from "../lib/mock";

export function useMarketplace() {
  const [listings, setListings] = useState<ServiceListing[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void fetchMarketplace().then((data) => {
      if (!active) return;
      setListings(data);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return { listings, isLoading };
}
