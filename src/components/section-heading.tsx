import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  body,
  align = "center"
}: {
  kicker: string;
  title: string;
  body?: string;
  align?: "start" | "center";
}) {
  return (
    <div className={cn("mx-auto max-w-3xl", align === "center" ? "text-center" : "text-start")}>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[rgb(var(--primary))]">{kicker}</p>
      <h2 className="mt-3 text-3xl font-semibold leading-tight text-[rgb(var(--foreground))] md:text-5xl">
        {title}
      </h2>
      {body ? (
        <p className="mt-4 text-base leading-8 text-[rgb(var(--muted))] md:text-lg">{body}</p>
      ) : null}
    </div>
  );
}
