function ProximityWord({ word }) {
  return (
    <span className="proximity-word" aria-hidden="true">
      {Array.from(word, (letter, index) => (
        <span className="proximity-letter" data-letter={letter} key={index}>
          <span className="proximity-glyph">{letter}</span>
        </span>
      ))}
    </span>
  );
}

export function VariableProximity() {
  const words = 'I build systems that make AI'.split(' ');

  return (
    <h1 id="hero-heading" aria-label="I build systems that make AI useful." data-variable-proximity="">
      {words.flatMap((word, index) => [
        index > 0 ? ' ' : null,
        <ProximityWord word={word} key={word} />,
      ])}
      {' '}
      <span className="hero-tail" aria-hidden="true">
        <ProximityWord word="useful" />
        <span className="hero-period">.</span>
      </span>
    </h1>
  );
}

export function ScrollReveal({ as: Text, children, ...props }) {
  const words = children.split(/\s+/);

  return (
    <Text {...props} data-scroll-reveal="">
      {words.flatMap((word, index) => [
        index > 0 ? ' ' : null,
        <span className="scroll-reveal-word" key={index}>
          {word}
        </span>,
      ])}
    </Text>
  );
}
