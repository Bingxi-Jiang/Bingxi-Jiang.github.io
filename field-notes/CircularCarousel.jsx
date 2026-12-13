import { useEffect, useRef, useState } from 'react';

const wrap = (index, length) => ((index % length) + length) % length;
const ordinal = index => String(index).padStart(2, '0');
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function cardVisibility(distance, length) {
  const depth = Math.cos(distance * 2 * Math.PI / length);
  return {
    // Fade out before the tangent passes the camera's horizon.
    wide: clamp((depth - .28) / .53, 0, 1),
    compact: clamp((depth - .52) / .36, 0, 1),
  };
}

function staticCardStyle(index, length) {
  const { wide, compact } = cardVisibility(index, length);
  return {
    '--ring-angle': `${index * 360 / length}deg`,
    '--card-opacity': wide,
    '--compact-opacity': compact,
    '--ring-pointer': wide ? 'auto' : 'none',
    '--compact-pointer-events': compact ? 'auto' : 'none',
  };
}

function mountRingMotion(view, initialPosition) {
  const cards = [...view.querySelectorAll('.note-card')];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 600px)');
  const printed = cards.map(() => ({}));
  const step = 360 / cards.length;
  let position = initialPosition;
  let target = initialPosition;
  let dragTarget;
  let velocity = 0;
  let frame = 0;
  let previousTime;
  let previousPosition;
  let entrance;
  let near = false;
  let drop = 0;
  let introduced = motion.matches || view.getBoundingClientRect().top < innerHeight - 32;

  function paint(now) {
    const rotated = position !== previousPosition;
    previousPosition = position;
    cards.forEach((card, index) => {
      const previous = printed[index];
      if (rotated) {
        const distance = wrap(index - position + cards.length / 2, cards.length) - cards.length / 2;
        const look = cardVisibility(distance, cards.length);
        const alpha = (compact.matches ? look.compact : look.wide).toFixed(3);
        const hit = Number(alpha) > .1 && Math.abs(distance) < 2.6 ? 'auto' : 'none';
        // Project each visible card in one transform. A separate rotating
        // parent can flatten the children before rotating them on WebKit.
        if (Number(alpha) > 0) card.style.setProperty('--ring-angle', `${(distance * step).toFixed(4)}deg`);
        if (alpha !== previous.alpha) card.style.opacity = previous.alpha = alpha;
        if (hit !== previous.hit) card.style.pointerEvents = previous.hit = hit;
      }
      if (entrance) {
        const progress = clamp((now - entrance.start - entrance.delays[index]) / 900, 0, 1);
        const lift = progress === 1 ? '' : `0 ${(drop * (1 - progress) ** 5).toFixed(2)}px`;
        if (lift !== previous.lift) card.style.translate = previous.lift = lift;
      }
    });
    if (entrance) {
      delete view.dataset.introPending;
      if (now - entrance.start >= 1380) entrance = undefined;
    }
  }

  function renderFrame(now) {
    frame = 0;
    const elapsed = clamp(now - (previousTime ?? now - 16), 1, 40);
    previousTime = now;
    if (dragTarget !== undefined) {
      const previous = position;
      position += (dragTarget - position) * (1 - Math.exp(-elapsed / 24));
      velocity = (position - previous) / elapsed;
    } else {
      // A critically damped spring keeps both position and velocity on a retarget.
      const spring = .019;
      const offset = position - target;
      const slope = velocity + spring * offset;
      const decay = Math.exp(-spring * elapsed);
      position = target + (offset + slope * elapsed) * decay;
      velocity = (velocity - spring * slope * elapsed) * decay;
    }
    const destination = dragTarget ?? target;
    const moving = Math.abs(destination - position) > .001 || Math.abs(velocity) > .00004;
    if (!moving) {
      position = destination;
      velocity = 0;
    }
    paint(now);
    if ((moving || entrance) && near && !document.hidden) frame = requestAnimationFrame(renderFrame);
    else {
      delete view.dataset.moving;
      previousTime = undefined;
    }
  }

  function schedule() {
    if (frame || !near || document.hidden) return;
    view.dataset.moving = 'true';
    frame = requestAnimationFrame(renderFrame);
  }

  function startEntrance() {
    if (introduced || motion.matches || !near) return;
    introduced = true;
    entrance = {
      start: performance.now(),
      delays: cards.map((_, index) =>
        Math.abs(wrap((index - position) * step + 180, 360) - 180) / 180 * 480),
    };
    view.dataset.introduced = 'true';
    paint(entrance.start);
    schedule();
  }

  function snap() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = undefined;
    velocity = 0;
    position = target;
    dragTarget = undefined;
    entrance = undefined;
    if (introduced) delete view.dataset.introPending;
    delete view.dataset.moving;
    cards.forEach((card, index) => {
      card.style.translate = '';
      printed[index].lift = '';
    });
    paint(performance.now());
  }

  const observer = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    if (near) {
      startEntrance();
      schedule();
    } else if (frame) snap();
  }, { rootMargin: '150px 0px' });

  const warmup = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    warmup.disconnect();
    for (const offset of [0, -1, 1, -2, 2]) {
      const image = cards[wrap(Math.round(position) + offset, cards.length)].querySelector('img');
      if (!image) continue;
      image.loading = 'eager';
      image.decode?.().catch(() => {});
    }
  }, { rootMargin: '540px 0px' });

  function measure() {
    drop = Math.ceil(view.clientHeight * .55 + cards[0].offsetHeight);
    view.style.setProperty('--ring-drop', `${drop}px`);
    previousPosition = undefined;
    paint(performance.now());
  }

  function changePreference() {
    if (!motion.matches) return;
    introduced = true;
    snap();
  }

  function changeVisibility() {
    if (document.hidden) snap();
    else {
      startEntrance();
      schedule();
    }
  }

  if (!introduced) view.dataset.introPending = 'true';
  const size = new ResizeObserver(measure);
  size.observe(view);
  measure();
  observer.observe(view);
  warmup.observe(view);
  motion.addEventListener('change', changePreference);
  document.addEventListener('visibilitychange', changeVisibility);

  return {
    get position() { return position; },
    settle(next) {
      target = next;
      dragTarget = undefined;
      if (motion.matches || !near) snap();
      else {
        startEntrance();
        schedule();
      }
    },
    follow(next) {
      if (motion.matches) return;
      dragTarget = next;
      startEntrance();
      schedule();
    },
    cleanup() {
      observer.disconnect();
      warmup.disconnect();
      size.disconnect();
      motion.removeEventListener('change', changePreference);
      document.removeEventListener('visibilitychange', changeVisibility);
      cancelAnimationFrame(frame);
      delete view.dataset.introPending;
      delete view.dataset.moving;
    },
  };
}

export default function CircularCarousel({ items }) {
  const [active, setActive] = useState(0);
  const stage = useRef(null);
  const frontLink = useRef(null);
  const gesture = useRef(null);
  const blockClick = useRef(false);
  const moveFocus = useRef(false);
  const selection = useRef(0);
  const ring = useRef(null);
  const total = items.length;
  const index = wrap(active, total);
  // Each flat card sits on a side of a regular polygon. Its apothem is
  // (card width + gap) / (2 * tan(pi / count)), including during rotation.
  const radiusFactor = 1 / (2 * Math.tan(Math.PI / Math.max(3, total)));

  function step(amount) {
    selection.current += amount;
    ring.current?.settle(selection.current);
    if (amount) {
      moveFocus.current = stage.current.contains(document.activeElement);
      setActive(selection.current);
    }
  }

  useEffect(() => {
    if (moveFocus.current) {
      frontLink.current?.focus({ preventScroll: true });
      moveFocus.current = false;
    }
  }, [index]);

  useEffect(() => {
    ring.current = mountRingMotion(stage.current, selection.current);
    return () => {
      ring.current.cleanup();
      ring.current = null;
    };
  }, []);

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
        step(Math.sign(distance));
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
      press.rotation = ring.current?.position ?? selection.current;
      blockClick.current = true;
      stage.current.dataset.dragging = 'true';
      event.currentTarget.setPointerCapture(press.id);
    }
    ring.current?.follow(press.rotation - delta / 150);
  }

  function endDrag(event) {
    const press = gesture.current;
    if (press?.id !== event.pointerId) return;
    gesture.current = null;
    if (!press.dragging) return;
    stage.current.dataset.dragging = 'false';

    const delta = press.x - event.clientX;
    if (event.type === 'pointerup' && Math.abs(delta) >= 35) {
      const direction = Math.sign(delta);
      const distance = clamp(Math.round(Math.abs(delta) / 150), 1, 4);
      step(Math.round(press.rotation) + direction * distance - selection.current);
    } else ring.current?.settle(selection.current);
  }

  function pickCard(event, cardIndex) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || cardIndex === index) return;
    event.preventDefault();
    step(wrap(cardIndex - index + total / 2, total) - total / 2);
  }

  return (
    <div className="field-notes-carousel" style={{ '--radius-factor': radiusFactor }}
      role="group" aria-roledescription="carousel" aria-label="Field notes" onKeyDown={keyDown}>
      <div
        ref={stage}
        className="field-notes-carousel-stage"
        data-dragging="false"
        onPointerDown={startDrag}
        onPointerMove={dragRing}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => {
          if (!gesture.current?.dragging) gesture.current = null;
        }}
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
        <div className="field-notes-ring">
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
                style={staticCardStyle(cardIndex, total)}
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
