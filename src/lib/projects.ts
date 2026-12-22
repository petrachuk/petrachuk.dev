import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

/** Returns the English catalog in grid order. The build fails without exactly one flagship. */
export async function getProjects(): Promise<{
  flagship: Project;
  others: Project[];
}> {
  const entries = await getCollection(
    "projects",
    ({ data }) => data.locale === "en",
  );
  entries.sort((a, b) => a.data.order - b.data.order);

  const flagships = entries.filter(({ data }) => data.flagship);
  if (flagships.length !== 1) {
    const ids = flagships.map(({ id }) => id).join(", ") || "none";
    throw new Error(
      `The catalog needs exactly one entry with \`flagship: true\`. Found: ${ids}.`,
    );
  }

  return {
    flagship: flagships[0]!,
    others: entries.filter(({ data }) => !data.flagship),
  };
}

/** Link text from the URL of a project. */
export function linkText(title: string, url: string): string {
  const { hostname } = new URL(url);
  return hostname === "github.com" ? `${title} on GitHub` : `Open ${hostname}`;
}
