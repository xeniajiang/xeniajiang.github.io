import type { Metadata } from "next";
import { siteContent, type SelectedWritingItem } from "@/src/data/siteContent";

export function getTranslationUrl(item: Pick<SelectedWritingItem, "translationUrl">) {
  return new URL(item.translationUrl, siteContent.site.homeMetadata.url).href;
}

export function getTranslationMetadata(
  item: Pick<SelectedWritingItem, "titleEn" | "subtitleEn" | "translationUrl">,
): Metadata {
  return {
    title: item.titleEn,
    description: item.subtitleEn,
    alternates: { canonical: getTranslationUrl(item) },
  };
}
