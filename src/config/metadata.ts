import type { Metadata } from "next";

export function createPageMetadata(title: string, description: string, keywords: string[]): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Standard Analytical Laboratory",
      locale: "en_IN",
    },
  };
}
