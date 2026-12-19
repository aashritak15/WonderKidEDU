import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, PlayCircle } from "lucide-react";
import type { InternalResource } from "@/lib/recommendations";
import { CATEGORY_STYLES } from "./categoryStyles";

interface ResourceCardProps {
  resource: InternalResource;
}

const ResourceCard = ({ resource }: ResourceCardProps) => {
  const { fill, icon: Icon } = CATEGORY_STYLES[resource.category];
  const isVideo = resource.duration.includes("watch");
  const FormatIcon = isVideo ? PlayCircle : BookOpen;

  return (
    <Link
      to={resource.href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-[0_4px_20px_rgba(63,61,86,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(63,61,86,0.1)]"
    >
      {/* Solid pastel thumbnail matching the category */}
      <div className={`relative flex h-28 items-center justify-center ${fill}`}>
        <Icon className="h-10 w-10 text-ink/70" strokeWidth={1.5} aria-hidden="true" />
        <span className="absolute bottom-2 right-3 inline-flex items-center gap-1 rounded-full bg-white/80 px-2 py-0.5 text-xs font-medium text-ink">
          <FormatIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {isVideo ? "Video" : "Guide"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span
          className={`mb-3 inline-flex w-fit rounded-full px-2.5 py-0.5 text-xs font-medium text-ink ${fill}`}
        >
          {resource.category}
        </span>
        <h4 className="mb-2 text-base font-semibold leading-snug text-ink">{resource.title}</h4>
        <p className="mb-4 text-sm text-ink-muted">{resource.benefit}</p>

        <div className="mt-auto flex items-center justify-between text-sm">
          <span className="inline-flex items-center gap-1 text-ink-muted">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {resource.duration}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-ink group-hover:underline">
            {isVideo ? "Watch" : "Read"}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ResourceCard;
