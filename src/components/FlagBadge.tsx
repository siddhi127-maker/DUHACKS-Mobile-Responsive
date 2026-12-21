import { FLAG_META, type FlagType } from "@/data/raceData";

export function FlagBadge({ flag }: { flag: FlagType }) {
  const meta = FLAG_META[flag];
  return <i className={`fg ${meta.className}`} role="img" aria-label={meta.name} />;
}
