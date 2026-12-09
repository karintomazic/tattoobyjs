import type { Metadata } from "next";
import NegaView from "./NegaView";
import { fetchCollection } from "@/lib/pocketbase";

export const metadata: Metadata = {
  title: "Nega tattoja",
};

// Rebuilt on the server at most every 60 seconds (see app/page.tsx)
export const revalidate = 60;

/** Loads the content from PocketBase. NegaView shows it. */
export default async function Nega() {
  const items = await fetchCollection("nega");
  return <NegaView items={items} />;
}
