import type { BeyondTechStory } from "@/content/types";
import { OptionalLinkButtons } from "@/components/shared/OptionalLinkButtons";

interface BeyondTechSectionProps {
  stories: BeyondTechStory[];
}

export function BeyondTechSection({ stories }: BeyondTechSectionProps) {
  return (
    <section
      id="beyond-tech"
      aria-labelledby="beyond-tech-heading"
      className="border-t-[1.5px] border-ink bg-cream py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="beyond-tech-heading" className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
          Beyond Tech
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {stories.map((story) => (
            <article key={story.id} className="notebook-card-sm p-5 sm:p-6">
              <h3 className="font-serif text-xl font-semibold text-ink">{story.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">{story.summary}</p>
              <OptionalLinkButtons links={story.links} labels={story.linkLabels} className="mt-5" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
