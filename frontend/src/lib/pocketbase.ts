import PocketBase from "pocketbase";
import type {
  BaseRecord,
  CollectionName,
  Collections,
} from "@/types/pocketbase";

/** The PocketBase address. Locally with Docker, the port is added. */
export function getPocketBaseUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_POCKETBASE_URL ?? "";
  const isDev = process.env.NEXT_PUBLIC_ENVIRONMENT === "dev";

  return isDev
    ? `${baseUrl}:${process.env.NEXT_PUBLIC_PB_LOCAL_PORT}`
    : baseUrl;
}

export const pb = new PocketBase(getPocketBaseUrl());

/**
 * All records of one collection. getFullList keeps asking for the next
 * page until it has everything, so no records are left out.
 * Throws if the request fails.
 */
export async function fetchCollection<Name extends CollectionName>(
  collectionName: Name,
): Promise<Collections[Name][]> {
  return pb
    .collection(collectionName)
    .getFullList<Collections[Name]>({ requestKey: null });
}

/**
 * URL of a file stored on a record. `thumb` asks PocketBase for a resized
 * copy, e.g. "1080x0" = 1080px wide, height to match. PocketBase only
 * makes the sizes listed in the field's settings; for any other size it
 * returns the original. Without `thumb` you get the original.
 */
export function fileUrl(
  record: BaseRecord,
  fileName: string,
  thumb?: string,
): string {
  const url = `${getPocketBaseUrl()}/api/files/${record.collectionId}/${record.id}/${fileName}`;
  return thumb ? `${url}?thumb=${thumb}` : url;
}
