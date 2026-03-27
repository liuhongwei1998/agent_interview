import type { CollectionEntry } from "astro:content";
import { difficultyMeta, tagMeta } from "../config/site";

type DatedEntry = CollectionEntry<"questions"> | CollectionEntry<"articles">;

export function sortByPublishDateDesc<T extends DatedEntry>(entries: T[]) {
  return [...entries].sort((a, b) => {
    return (
      new Date(b.data.publishDate).getTime() -
      new Date(a.data.publishDate).getTime()
    );
  });
}

export function formatDate(value: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    dateStyle: "long"
  }).format(value);
}

export function getTagLabel(tag: string) {
  return tagMeta[tag as keyof typeof tagMeta]?.label ?? tag;
}

export function getTagDescription(tag: string) {
  return tagMeta[tag as keyof typeof tagMeta]?.description ?? "";
}

export function getDifficultySlug(label: string) {
  return (
    Object.entries(difficultyMeta).find(([, item]) => item.label === label)?.[0] ??
    "mid"
  );
}

export function getDifficultyLabel(slug: string) {
  return difficultyMeta[slug as keyof typeof difficultyMeta]?.label ?? slug;
}

export function getAllTags(
  questions: CollectionEntry<"questions">[],
  articles: CollectionEntry<"articles">[]
) {
    return [...new Set([
      ...questions.flatMap((entry) => entry.data.tags),
      ...articles.flatMap((entry) => entry.data.tags)
    ])].sort((left, right) => left.localeCompare(right));
}

