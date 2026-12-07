import Image from 'next/image';

const N = 23;
const ids = Array.from({ length: N }, (_, i) => String(i + 1).padStart(2, '0'));
const rowA = ids;
const rowB = [...ids].reverse();

function Row({ list, reverse }) {
  return (
    <div className={`posters__row${reverse ? ' posters__row--rev' : ''}`}>
      <ul className="posters__track">
        {[...list, ...list].map((id, i) => (
          <li key={`${id}-${i}`} aria-hidden={i >= list.length || undefined}>
            <Image src={`/images/posters/fx-poster-${id}.webp`} alt="" width={300} height={450} sizes="150px" loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two rows of small movie and series posters moving sideways. Pauses on hover; still under reduced motion. */
export default function PosterStrip() {
  return (
    <div className="posters" role="img" aria-label="A strip of movie and series posters from the on-demand library">
      <Row list={rowA} />
      <Row list={rowB} reverse />
    </div>
  );
}
