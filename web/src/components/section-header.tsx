import { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  align?: "left" | "center";
};

export const SectionHeader = ({
  eyebrow,
  title,
  description,
  actions,
  align = "left",
}: SectionHeaderProps) => {
  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center" ? "items-center text-center" : "text-left"
      }`}
    >
      <p className="text-xs uppercase tracking-[0.5em] text-primary/60">
        {eyebrow}
      </p>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-6">
        <div className={align === "center" ? "md:flex-1" : "md:max-w-2xl"}>
          <h2 className="font-display text-3xl text-primary md:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-3 text-base text-primary/70 md:text-lg">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? <div className="md:shrink-0">{actions}</div> : null}
      </div>
    </div>
  );
};
