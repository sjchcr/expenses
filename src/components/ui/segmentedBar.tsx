import { cn } from "@/lib/utils";

interface SegmentedBarProps {
  className?: string;
  ariaLabel?: string;
  segments: SegmentsProps[];
}

export interface SegmentsProps {
  backgroundColor: string;
  value: number;
}

const SegmentedBar = ({
  className,
  ariaLabel,
  segments,
}: SegmentedBarProps) => {
  return (
    <div
      className={cn(
        "mt-3 flex h-2 w-full overflow-hidden rounded-full bg-muted",
        className,
      )}
      role="img"
      aria-label={ariaLabel}
    >
      {segments.map((segment, index) => (
        <div
          key={index}
          className={cn("h-full shrink-0", segment.backgroundColor)}
          style={{ width: `${segment.value}%` }}
        />
      ))}
    </div>
  );
};

export default SegmentedBar;
