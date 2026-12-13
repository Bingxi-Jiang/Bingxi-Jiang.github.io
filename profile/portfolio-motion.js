(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hasViewTimeline = CSS.supports('animation-timeline: view(block)')
    && CSS.supports('animation-range: entry 0px entry min(100%, 46px)');
  // One fade per tile or photo, including all of the content inside it.
  const visuals = [
    '.project-tile', '.capability-grid > article', '.award-media',
    '.education-band-portrait', 'main figure', '[data-reveal-image]',
  ].join(', ');
  const cards = [
    '.story-section .resume-panel > div', '.award-copy', '.education-band-facts > div',
    '.notes-index-card', '.work-archive article',
  ].join(', ');
  const rows = '.experience-intro > a, .experience-deck-category-control, .experience-deck-controls, .field-notes-carousel-controls';
  const groups = [visuals, cards, rows].join(', ');
  const excluded = '.hero, .experience-deck-stack, .field-notes-carousel-stage, .marquee, [aria-hidden="true"]';
  const targets = [
    groups, '.scroll-reveal-word', '[data-variable-proximity]',
    '.home-skills',
    'main :is(h1, h2, h3, h4, h5, p, li, dt, dd, a, button, label, select, summary, img)',
    'footer :is(h2, h3, p, a, small)',
  ].join(', ');
  let cleanup;

  // On the homepage let the browser replace the fragment. The exported
  // router can append a second hash to an existing section URL.
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (!event.target.closest?.('.site-nav-shell a[href="/#about"]') || !document.getElementById('about')) return;
    event.preventDefault();
    location.assign('#about');
  }, true);

  function response(now, previousTime, duration) {
    const elapsed = Math.min(48, now - (previousTime ?? now - 16));
    return 1 - Math.exp(-elapsed / duration);
  }

  function startMotion() {
    const listeners = new AbortController();
    const { signal } = listeners;
    const registered = new Set();
    const proximityCleanups = new Map();
    const nearby = new Set();
    const queuedRoots = new Set();
    let scrollFrame = 0;
    let scanFrame = 0;

    // Words on one line share a top and height. Measure tiles and photos the
    // same way, capping the distance at one viewport for very tall content.
    const reveals = window.IntersectionObserver && new IntersectionObserver(entries => {
      const viewport = window.innerHeight;
      for (const { target, boundingClientRect: box, rootBounds } of entries) {
        if (!box.height) continue;
        const edge = rootBounds?.bottom ?? viewport;
        const range = Math.min(box.height, viewport);
        const entered = edge - box.top;
        const fraction = entered >= range - .5 ? 1 : entered <= .5 ? 0 : entered / range;
        const value = fraction.toFixed(3);
        if (target.style.getPropertyValue('--reveal-progress') !== value) {
          // A wheel tick can take a short line from hidden to fully visible.
          // Still ease it in, but reset instantly once it is off screen.
          target.toggleAttribute('data-revealing', fraction > 0 && box.bottom > 0);
          target.style.setProperty('--reveal-progress', value);
        }
      }
    }, {
      // Include everything above the fold. A jump from above the viewport to
      // below it must cross a threshold even if it skips all the visible pixels.
      rootMargin: `${document.documentElement.scrollHeight}px 0px 0px`,
      threshold: Array.from({ length: 101 }, (_, i) => i / 100)
    });

    function paintFallback() {
      scrollFrame = 0;
      const height = window.innerHeight;
      const values = Array.from(nearby, element => {
        const box = element.getBoundingClientRect();
        // Remove the previous lift from the samples so progress cannot feed back into itself.
        const lifted = parseFloat(getComputedStyle(element).translate.split(' ').at(-1)) || 0;
        const advance = height - (box.top - lifted);
        const span = { detail: 46, row: 56, card: 82 }[element.dataset.revealSurface];
        const range = Math.max(1, Math.min(box.height, span));
        const progress = Math.min(1, Math.max(0, advance / range));
        return [element, progress.toFixed(3)];
      });
      values.forEach(([element, progress]) => {
        if (element.style.getPropertyValue('--reveal-progress') !== progress) {
          element.style.setProperty('--reveal-progress', progress);
        }
      });
    }

    function queueFallback() {
      if (!scrollFrame && nearby.size) scrollFrame = requestAnimationFrame(paintFallback);
    }

    const fallback = !hasViewTimeline && window.IntersectionObserver
      ? new IntersectionObserver(entries => {
          entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
            if (isIntersecting) nearby.add(target);
            else {
              nearby.delete(target);
              // After a fast scroll past a target, its fully visible state is already due.
              if (boundingClientRect.top < 0) target.style.setProperty('--reveal-progress', '1');
            }
          });
          queueFallback();
        }, { rootMargin: '120px 0px 140px' })
      : null;

    const skillLoops = window.IntersectionObserver && new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        target.toggleAttribute('data-marquee-offscreen', !isIntersecting);
      });
    }, { rootMargin: '90px 0px' });

    function registerProximity(element) {
      const pointerListeners = new AbortController();
      const pointerOptions = { signal: pointerListeners.signal, passive: true };
      const letters = [...element.querySelectorAll('.proximity-letter')];
      const amounts = letters.map(() => 0);
      let goals = amounts.slice();
      let frame;
      let previousTime;
      let point;
      let centers;
      let dirty = false;

      function queue() {
        dirty = true;
        if (frame === undefined) frame = requestAnimationFrame(render);
      }

      function invalidate() {
        centers = undefined;
        if (point) queue();
      }

      function render(now) {
        frame = undefined;
        const fraction = response(now, previousTime, 80);
        previousTime = now;
        if (dirty) {
          dirty = false;
          if (point) {
            const { left, top, width } = element.getBoundingClientRect();
            centers ??= letters.map(letter => {
              const box = letter.getBoundingClientRect();
              return [box.left + box.width / 2 - left, box.top + box.height / 2 - top];
            });
            const radius = Math.min(125, Math.max(74, width * .15));
            goals = centers.map(([x, y]) => Math.max(0,
              1 - Math.hypot(point.x - left - x, point.y - top - y) / radius) ** 2);
          } else goals.fill(0);
        }

        let moving = false;
        letters.forEach((letter, index) => {
          const before = amounts[index];
          const distance = goals[index] - before;
          let amount = goals[index];
          if (Math.abs(distance) > .003) {
            amount = before + distance * fraction;
            moving = true;
          }
          amounts[index] = amount;
          if (amount === before) return;
          if (amount) letter.style.setProperty('--proximity', amount.toFixed(3));
          else letter.style.removeProperty('--proximity');
        });
        if (moving) frame = requestAnimationFrame(render);
        else previousTime = undefined;
      }

      const resize = new ResizeObserver(invalidate);
      resize.observe(element);
      document.fonts?.addEventListener('loadingdone', invalidate, pointerOptions);
      element.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse') return;
        point = { x: event.clientX, y: event.clientY };
        queue();
      }, pointerOptions);
      element.addEventListener('pointerleave', () => {
        point = undefined;
        queue();
      }, pointerOptions);
      window.addEventListener('scroll', () => {
        if (point) queue();
      }, pointerOptions);
      proximityCleanups.set(element, () => {
        pointerListeners.abort();
        resize.disconnect();
        cancelAnimationFrame(frame);
        letters.forEach(letter => letter.style.removeProperty('--proximity'));
      });
    }

    function scan(root) {
      const elements = root.matches?.(targets) ? [root, ...root.querySelectorAll(targets)] : root.querySelectorAll(targets);
      for (const element of elements) {
        if (registered.has(element)) continue;
        if (element.matches('.home-skills')) {
          registered.add(element);
          skillLoops?.observe(element);
          continue;
        }
        if (element.hasAttribute('data-variable-proximity')) {
          registered.add(element);
          registerProximity(element);
          continue;
        }
        if (element.matches('.scroll-reveal-word')) {
          registered.add(element);
          reveals?.observe(element);
          continue;
        }
        if (element.closest(excluded + ', [data-scroll-reveal]') || element.parentElement?.closest(groups)) continue;
        registered.add(element);
        if (element.matches(visuals + ', img, h1, h2, h3, h4, h5, p')) {
          element.dataset.revealSurface = 'fade';
          reveals?.observe(element);
          continue;
        }
        element.dataset.revealSurface = element.matches(cards) ? 'card' : element.matches(rows) ? 'row' : 'detail';
        fallback?.observe(element);
      }
    }

    const updates = new MutationObserver(records => {
      let changed = false;
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            queuedRoots.add(node);
            changed = true;
          }
        }
        for (const node of record.removedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) changed = true;
        }
      }
      if (!changed || scanFrame) return;
      scanFrame = requestAnimationFrame(() => {
        scanFrame = 0;
        for (const element of registered) {
          if (element.isConnected) continue;
          reveals?.unobserve(element);
          fallback?.unobserve(element);
          if (element.matches('.home-skills')) skillLoops?.unobserve(element);
          nearby.delete(element);
          proximityCleanups.get(element)?.();
          proximityCleanups.delete(element);
          registered.delete(element);
        }
        for (const root of queuedRoots) if (root.isConnected) scan(root);
        queuedRoots.clear();
      });
    });

    if (fallback) {
      document.documentElement.dataset.scrollFallback = '';
      window.addEventListener('scroll', queueFallback, { signal, passive: true });
      window.addEventListener('resize', queueFallback, { signal });
    }
    scan(document.body);
    updates.observe(document.body, { childList: true, subtree: true });
    return () => {
      listeners.abort();
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(scanFrame);
      reveals?.disconnect();
      fallback?.disconnect();
      skillLoops?.disconnect();
      updates.disconnect();
      delete document.documentElement.dataset.scrollFallback;
      for (const stop of proximityCleanups.values()) stop();
      for (const element of registered) {
        element.removeAttribute('data-marquee-offscreen');
        delete element.dataset.revealSurface;
        element.style.removeProperty('--reveal-progress');
        element.removeAttribute('data-revealing');
      }
    };
  }

  function setMotionPreference() {
    cleanup?.();
    cleanup = preference.matches ? undefined : startMotion();
  }

  preference.addEventListener('change', setMotionPreference);
  setMotionPreference();
})();
