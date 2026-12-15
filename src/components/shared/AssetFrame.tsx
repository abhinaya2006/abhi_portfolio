import type { CoverIllustrationKind, ProjectAsset } from "@/content/types";
import { IllustratedCover } from "@/components/illustrations/IllustratedCover";

interface AssetFrameProps {
  asset: ProjectAsset;
  coverKind: CoverIllustrationKind;
  compact?: boolean;
}

/**
 * Renders a supplied project asset when `asset.src` is set; otherwise displays an intentional
 * field-notebook illustrated placeholder with a clear label.
 */
export function AssetFrame({ asset, coverKind, compact = false }: AssetFrameProps) {
  const hasRealImage = Boolean(asset.src?.trim());

  return (
    <figure className="notebook-card overflow-hidden">
      <div className="relative">
        {hasRealImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset.src}
            alt={asset.alt}
            className={`w-full border-b-[1.5px] border-ink object-cover ${
              compact ? "h-44" : "h-64 sm:h-80"
            }`}
          />
        ) : (
          <IllustratedCover kind={coverKind} compact={compact} />
        )}

        {!hasRealImage && (
          <span className="absolute left-3 top-3 border border-ink bg-cream px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink shadow-notebook-sm">
            {asset.placeholderNote}
          </span>
        )}
      </div>

      {asset.caption && (
        <figcaption className="bg-cream-card px-4 py-2.5 font-mono text-xs text-ink-muted">
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}
