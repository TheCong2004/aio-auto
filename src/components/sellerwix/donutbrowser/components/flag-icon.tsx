import { getFlagIconClass } from "@/lib/donutbrowser/flag-utils";
import { cn } from "@/lib/donutbrowser/utils";

interface FlagIconProps {
  countryCode?: string;
  className?: string;
  squared?: boolean;
}

export function FlagIcon({
  countryCode,
  className,
  squared = false,
}: FlagIconProps) {
  if (!countryCode) {
    return null;
  }

  const flagClass = getFlagIconClass(countryCode);
  if (!flagClass) {
    return null;
  }

  return <span className={cn(flagClass, squared && "fis", className)} />;
}
