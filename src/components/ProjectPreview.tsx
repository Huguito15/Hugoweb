import { Sparkles, PawPrint, Camera } from "lucide-react";
import type { Project } from "@/lib/constants";

const ICONS: Record<string, typeof Sparkles> = {
  "gal-nails": Sparkles,
  amazonas: PawPrint,
  dynamic: Camera,
};

export default function ProjectPreview({ project }: { project: Project }) {
  const Icon = ICONS[project.id] ?? Sparkles;

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl border-b border-border"
      style={{
        background: `linear-gradient(135deg, ${project.accent}22, ${project.accent2}22)`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute -left-10 -top-10 h-40 w-40 rounded-full blur-3xl"
        style={{ background: `${project.accent}55` }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full blur-3xl"
        style={{ background: `${project.accent2}45` }}
      />

      <div className="relative flex h-full flex-col p-4 sm:p-5">
        <div className="flex items-center gap-1.5 rounded-lg bg-black/10 px-3 py-2 backdrop-blur-sm dark:bg-white/10">
          <span className="h-2 w-2 rounded-full bg-red-400/70" />
          <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
          <span className="h-2 w-2 rounded-full bg-green-400/70" />
          <span className="ml-2 truncate rounded bg-white/40 px-2 py-0.5 text-[11px] font-medium text-foreground/70 dark:bg-black/20">
            {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </span>
        </div>

        <div className="mt-4 flex flex-1 flex-col items-center justify-center gap-3 text-center">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${project.accent}, ${project.accent2})`,
            }}
          >
            <Icon className="h-8 w-8 text-white" />
          </div>
          <div className="w-2/3">
            <div className="mx-auto h-2.5 w-full rounded-full bg-foreground/15" />
            <div className="mx-auto mt-2 h-2.5 w-2/3 rounded-full bg-foreground/10" />
          </div>
        </div>

        <div className="mt-auto flex gap-2">
          <div className="h-14 flex-1 rounded-lg bg-foreground/10" />
          <div className="h-14 flex-1 rounded-lg bg-foreground/10" />
          <div className="h-14 flex-1 rounded-lg bg-foreground/10" />
        </div>
      </div>
    </div>
  );
}
