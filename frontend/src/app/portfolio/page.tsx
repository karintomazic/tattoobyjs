import type { Metadata } from "next";
import PortfolioView from "./PortfolioView";
import { fetchCollection } from "@/lib/pocketbase";

export const metadata: Metadata = {
  title: "Portfolio",
};

// Rebuilt on the server at most every 60 seconds (see app/page.tsx)
export const revalidate = 60;

/** Loads the content from PocketBase. PortfolioView shows it. */
export default async function Portfolio() {
  const [images, itemsText] = await Promise.all([
    fetchCollection("portfolio"),
    fetchCollection("portfolio_text"),
  ]);
  return <PortfolioView images={images} itemsText={itemsText} />;
}
