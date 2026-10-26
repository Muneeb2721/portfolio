import type { TechnologyGroup } from "@/data/types";
import { TechnologyBadge } from "./technology-badge";
import { cn } from "@/lib/utils";

export interface TechnologyListProps {
  groups: TechnologyGroup[];
  className?: string;
}

/** Grouped technology badges with group labels. */
export function TechnologyList({ groups, className }: TechnologyListProps) {
  return (
    <dl className={cn("flex flex-col gap-5", className)}>
      {groups.map((group) => (
        <div key={group.group}>
          <dt className="text-sm font-semibold text-foreground">{group.group}</dt>
          <dd className="mt-2.5 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <TechnologyBadge key={item} label={item} />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
