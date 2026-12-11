import { useEffect, useRef, useState } from 'react';

const wrap = (index, length) => ((index % length) + length) % length;
const ordinal = index => String(index).padStart(2, '0');

function cardPose(index, rotation, length) {
  const distance = wrap(index - rotation + length / 2, length) - length / 2;
  const angle = distance * 360 / length;
  const radians = angle * Math.PI / 180;
  const depth = Math.cos(radians);
  return {
    '--ring-x': Math.sin(radians).toFixed(5),
    '--ring-z': (depth - 1).toFixed(5),
    '--ring-angle': angle + 'deg',
    '--card-opacity': Math.max(0, Math.min(1, (depth - 0.2) / 0.61)),
    '--compact-opacity': Math.max(0, Math.min(1, (depth - 0.52) / 0.36)),
    '--compact-pointer-events': depth > 0.55 ? 'auto' : 'none',
    zIndex: Math.round(depth * 100),
    pointerEvents: Math.abs(distance) < 2.6 ? undefined : 'none',
  };
}

export default function CircularCarousel({ items }) {
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState(0);
  const stage = useRef(null);
  const frontLink = useRef(null);
  const gesture = useRef(null);
  const blockClick = useRef(false);
  const moveFocus = useRef(false);
  const total = items.length;
  const index = wrap(active, total);

  function step(amount) {
    moveFocus.current = stage.current.contains(document.activeElement);
    setActive(position => position + amount);
  }

  useEffect(() => {
    if (moveFocus.current) {
      frontLink.current?.focus({ preventScroll: true });
      moveFocus.current = false;
    }
  }, [index]);

  useEffect(() => {
    const view = stage.current;
    let distance = 0;
    let lastWheel = 0;
    let advanced = false;

    function scrollRing(event) {
      if (event.ctrlKey || event.metaKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.25) return;
      event.preventDefault();

      if (event.timeStamp - lastWheel > 170) {
        distance = 0;
        advanced = false;
      }
      lastWheel = event.timeStamp;
      distance += event.deltaX * (event.deltaMode === 1 ? 16 : 1);
      if (!advanced && Math.abs(distance) >= 38) {
        moveFocus.current = view.contains(document.activeElement);
        setActive(position => position + Math.sign(distance));
        advanced = true;
      }
    }

    view.addEventListener('wheel', scrollRing, { passive: false });
    return () => view.removeEventListener('wheel', scrollRing);
  }, []);

  function keyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (direction) {
      event.preventDefault();
      step(direction);
    }
  }

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return;
    blockClick.current = false;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
  }

  function dragRing(event) {
    const press = gesture.current;
    if (press?.id !== event.pointerId) return;

    const delta = event.clientX - press.x;
    if (!press.dragging) {
      if (Math.abs(event.clientY - press.y) > Math.max(8, Math.abs(delta))) {
        gesture.current = null;
        return;
      }
      if (Math.abs(delta) < 9) return;
      press.dragging = true;
      blockClick.current = true;
      event.currentTarget.setPointerCapture(press.id);
    }
    setDrag(-delta / 150);
  }

  function endDrag(event) {
    const press = gesture.current;
    if (press?.id !== event.pointerId) return;
    gesture.current = null;
    setDrag(0);
    if (!press.dragging || event.type !== 'pointerup') return;

    const delta = press.x - event.clientX;
    if (Math.abs(delta) >= 35) {
      step(Math.sign(delta) * Math.max(1, Math.round(Math.abs(delta) / 150)));
    }
  }

  function pickCard(event, cardIndex) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || cardIndex === index) return;
    event.preventDefault();
    step(wrap(cardIndex - index + total / 2, total) - total / 2);
  }

  return (
    <div className="field-notes-carousel" role="group" aria-roledescription="carousel" aria-label="Field notes" onKeyDown={keyDown}>
      <div
        ref={stage}
        className="field-notes-carousel-stage"
        data-dragging={Boolean(drag)}
        onPointerDown={startDrag}
        onPointerMove={dragRing}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={event => {
          if (event.target === event.currentTarget) endDrag(event);
        }}
        onClickCapture={event => {
          if (event.detail && blockClick.current) {
            event.preventDefault();
            event.stopPropagation();
            blockClick.current = false;
          }
        }}
      >
        {items.map((item, cardIndex) => {
          const current = cardIndex === index;
          return (
            <a
              key={item.slug}
              ref={current ? frontLink : null}
              href={'/field-notes/' + item.slug + '/'}
              className="note-card"
              data-current={current}
              aria-hidden={!current || undefined}
              tabIndex={current ? 0 : -1}
              style={cardPose(cardIndex, index + drag, total)}
              onClick={event => pickCard(event, cardIndex)}
              draggable={false}
            >
              <div className="note-card-image">
                <img src={item.homeCover} alt={item.homeAlt} loading="lazy" decoding="async" draggable={false}
                  style={{ objectPosition: item.homePosition }} />
              </div>
              <div className="note-card-copy">
                <p>{item.location} · {item.year}</p>
                <h3>{item.title}</h3>
                <span>{ordinal(cardIndex + 1)}</span>
              </div>
            </a>
          );
        })}
      </div>
      <div className="field-notes-carousel-footer">
        <div className="field-notes-carousel-controls">
          <button type="button" aria-label="Previous field note" onClick={() => step(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <p role="status" className="field-notes-carousel-position">
            <span aria-hidden="true">{ordinal(index + 1)} / {ordinal(total)}</span>
            <span className="field-notes-carousel-sr">{items[index].title}, {index + 1} of {total}</span>
          </p>
          <button type="button" aria-label="Next field note" onClick={() => step(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
        <a className="field-notes-carousel-archive" href="/field-notes/">All field notes <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  );
}
