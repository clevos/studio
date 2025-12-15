import { SharkFinIcon } from "./icons/shark-fin-icon";
import { cn } from "@/lib/utils";

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 text-xl font-bold text-primary",
        className
      )}
    >
      <SharkFinIcon className="h-6 w-6" />
      <span>FinTracker</span>
    </div>
  );
}
