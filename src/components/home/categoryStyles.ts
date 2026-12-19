import { ClipboardList, HeartHandshake, MessageCircle, Puzzle, type LucideIcon } from "lucide-react";
import type { Category } from "@/lib/recommendations";

/** Solid pastel fill per category. Always paired with dark text (text-ink). */
export const CATEGORY_STYLES: Record<Category, { fill: string; icon: LucideIcon }> = {
  Communication: { fill: "bg-mint", icon: MessageCircle },
  Behavior: { fill: "bg-peach", icon: HeartHandshake },
  IEP: { fill: "bg-sky", icon: ClipboardList },
  Skills: { fill: "bg-lavender", icon: Puzzle },
};
