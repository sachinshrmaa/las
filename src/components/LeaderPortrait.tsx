import { cn } from "@/lib/utils";
import type { Leader } from "@/data/leaders";

/** Shows the leader's photo, or a neutral placeholder until one is added. */
const LeaderPortrait = ({ leader, className }: { leader: Leader; className?: string }) =>
  leader.photo ? (
    <img
      src={leader.photo}
      alt={`${leader.name}, ${leader.role}`}
      className={cn("aspect-[4/5] w-full rounded-lg object-cover", className)}
      loading="lazy"
    />
  ) : (
    <div
      role="img"
      aria-label={`Photo of the ${leader.role} (to be added)`}
      className={cn(
        "flex aspect-[4/5] w-full items-end justify-center overflow-hidden rounded-lg bg-accent",
        className,
      )}
    >
      <svg viewBox="0 0 100 100" className="h-4/5 w-4/5 text-primary/20" aria-hidden>
        <circle cx="50" cy="36" r="20" fill="currentColor" />
        <path d="M10 100c0-24 18-40 40-40s40 16 40 40z" fill="currentColor" />
      </svg>
    </div>
  );

export default LeaderPortrait;
