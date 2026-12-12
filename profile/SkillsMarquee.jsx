export default function SkillsMarquee({ items, decorative = false }) {
  const Band = decorative ? 'div' : 'section';

  return (
    <Band
      className="marquee"
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : 'Technical capabilities'}
    >
      <div className="marquee-track">
        {[false, true].map(copy => (
          <ul
            key={String(copy)}
            className="marquee-group"
            role={copy ? undefined : 'list'}
            aria-hidden={copy || undefined}
          >
            {items.map(item => <li key={item}><span>{item}</span></li>)}
          </ul>
        ))}
      </div>
    </Band>
  );
}
