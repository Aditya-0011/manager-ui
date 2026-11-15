import { formatTimestamp, type GrpcTimestamp } from "@/lib/time";

type UpdatedOnProps = {
  value: GrpcTimestamp;
  label?: string;
};

export function UpdatedOn({
  value,
  label = "Last Updated On",
}: UpdatedOnProps) {
  return (
    <span className="text-xs text-white/50">
      {label}:{" "}
      <span className="text-muted-foreground font-medium">
        {formatTimestamp(value)}
      </span>
    </span>
  );
}
