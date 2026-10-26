import { platformNames, type Platform } from '@/lib/content';

/** "Where it runs": official platform logos when provided in public/platforms/, else the platform name. */
export function Platforms({ list, logos }: { list?: Platform[]; logos: Partial<Record<Platform, string>> }) {
  if (!list?.length) return null;
  return (
    <div className="platforms">
      <span className="platforms__label">Runs on</span>
      <ul>
        {list.map((p) => (
          <li key={p}>
            {logos[p] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logos[p]} alt={platformNames[p]} className="platforms__logo" />
            ) : (
              <span className="platforms__name">{platformNames[p]}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
