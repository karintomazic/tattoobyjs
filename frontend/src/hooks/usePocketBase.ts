"use client";

import { useState, useEffect } from "react";
import { fetchCollection } from "@/lib/pocketbase";
import { useLoadError } from "@/context/LoadErrorContext";
import type { CollectionName, Collections } from "@/types/pocketbase";

/**
 * Loads all records of a collection. Starts as an empty list.
 * If the request fails, the list stays empty and the page's error
 * message (LoadError) is switched on.
 */
export default function usePocketBase<Name extends CollectionName>(
  collectionName: Name,
): Collections[Name][] {
  const [data, setData] = useState<Collections[Name][]>([]);
  const { reportError } = useLoadError();

  useEffect(() => {
    let ignore = false;
    const fetchData = async () => {
      try {
        const items = await fetchCollection(collectionName);
        if (!ignore) setData(items);
      } catch (err) {
        console.error(`Error fetching ${collectionName}:`, err);
        if (!ignore) reportError();
      }
    };
    fetchData();

    return () => {
      ignore = true;
    };
  }, [collectionName, reportError]);

  return data;
}
