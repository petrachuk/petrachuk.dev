/* Classes that the flagship card and the ordinary cards share. */

export const cardClasses =
  "relative rounded-lg border border-border bg-bg-elevated p-6";

/* A card with a link: the link covers the card, and the focus outline goes around the card. */
export const linkedCardClasses = [
  "transition-[border-color,translate] duration-200 ease-out-quart",
  "hover:border-text-secondary active:border-text-secondary",
  "motion-safe:hover:-translate-y-0.5 motion-safe:active:-translate-y-0.5",
  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent",
].join(" ");
