// Mobile menu
const menuToggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');

function setMenu(open) {
  menuToggle?.setAttribute('aria-expanded', String(open));
  menu?.classList.toggle('is-open', open);
}

menuToggle?.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.classList.contains('is-open')) {
    setMenu(false);
    menuToggle?.focus();
  }
});
document.addEventListener('click', (event) => {
  if (menu?.classList.contains('is-open') && !event.target.closest('[data-header]')) setMenu(false);
});

// Experience tabs: click, arrow keys, Home and End
document.querySelectorAll('[data-tabs]').forEach((root) => {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const list = root.querySelector('[role="tablist"]');
  const marker = document.createElement('div');
  marker.className = 'role-marker';
  const place = () => {
    const tab = tabs.find((item) => item.getAttribute('aria-selected') === 'true');
    marker.style.height = `${tab.offsetHeight}px`;
    marker.style.transform = `translateY(${tab.offsetTop}px)`;
  };
  place();
  list.prepend(marker);
  list.classList.add('has-marker');
  new ResizeObserver(place).observe(list);
  const select = (next, focus) => {
    tabs.forEach((tab) => {
      const active = tab === next;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls'))?.classList.toggle('is-active', active);
    });
    // Arrow keys move the block at once, clicks let it slide
    marker.style.transitionDuration = focus ? '0ms' : '';
    place();
    if (focus) next.focus();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      if (tab.getAttribute('aria-selected') === 'true') return;
      select(tab);
      root.classList.add('is-switched');
    });
    tab.addEventListener('keydown', (event) => {
      const target = {
        ArrowDown: tabs[(index + 1) % tabs.length],
        ArrowUp: tabs[(index - 1 + tabs.length) % tabs.length],
        Home: tabs[0],
        End: tabs[tabs.length - 1],
      }[event.key];
      if (!target) return;
      event.preventDefault();
      select(target, true);
    });
  });
});

// Copy email
document.querySelectorAll('[data-copy]').forEach((button) => {
  const label = button.querySelector('[data-copy-label]');
  const status = document.querySelector('[data-copy-status]');
  const idle = label.textContent;
  let timer;
  button.addEventListener('click', async () => {
    let copied = true;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
    } catch {
      copied = false;
    }
    label.textContent = copied ? 'Email copied' : 'Couldn’t copy';
    status.textContent = copied ? 'Email address copied.' : `Couldn’t copy. The address is ${button.dataset.copy}.`;
    clearTimeout(timer);
    timer = setTimeout(() => {
      label.textContent = idle;
      status.textContent = '';
    }, 2400);
  });
});

// ---------- Motion. Without this block everything is simply visible. ----------
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion');
  const whenSeen = (element, threshold, run) => new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    run();
  }, { threshold }).observe(element);

  // Drawings, checklists, and the marker stroke play once in view
  document.querySelectorAll('[data-play]').forEach((element) => whenSeen(element, 0.3, () => element.classList.add('is-playing')));

  // Fact cards start as one deck and are dealt into place
  const facts = document.querySelector('[data-deal]');
  const cards = [...facts.children];
  const deal = cards.map((card, i) => {
    const x = cards[0].offsetLeft - card.offsetLeft;
    const y = cards[0].offsetTop - card.offsetTop;
    card.style.zIndex = cards.length - i;
    const animation = card.animate(
      [{ transform: `translate(${x}px, ${y}px) rotate(${i * 2}deg)` }, { transform: 'none' }],
      { duration: 620, delay: i * 60, easing: 'cubic-bezier(0.77, 0, 0.175, 1)', fill: 'backwards' },
    );
    animation.pause();
    return animation;
  });
  whenSeen(facts, 0.4, () => deal.forEach((animation) => animation.play()));
  const width = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth !== width) deal.forEach((animation) => animation.cancel());
  });

  // Live background: the routes keep re-planning themselves. Segments drift sideways, step aside
  // for the pointer, and pulses run along them and light up the nodes they pass.
  let paused = false;
  const backgrounds = [...document.querySelectorAll('[data-routes]')].map((svg) => {
    const section = svg.parentElement;
    const lines = [...svg.querySelectorAll('.route')];
    const pulses = [...svg.querySelectorAll('.pulse')];
    const nodes = [...svg.querySelectorAll('[data-node]')].map((element) => ({ element, at: element.dataset.node.split(',').map(Number) }));
    const routes = JSON.parse(svg.dataset.routes).map((points, r) => ({
      points,
      now: points.map(([x, y]) => [x, y]),
      segments: points.slice(1).map(([x, y], s) => ({ upright: points[s][0] === x, base: points[s][0] === x ? x : y, push: 0, phase: r * 2.1 + s * 1.7, pace: 0.42 + ((r * 3 + s) % 4) * 0.09 })),
      head: -0.15 * r,
      speed: 0.13 + r * 0.012,
    }));
    let pointer = null;
    let visible = false;
    let frame = 0;
    let clock = 0;

    const draw = (dt) => {
      clock += dt;
      routes.forEach((route, r) => {
        const { points, now, segments } = route;
        segments.forEach((segment, s) => {
          let goal = 0;
          if (pointer) {
            const [across, along] = segment.upright ? [pointer.x, pointer.y] : [pointer.y, pointer.x];
            const axis = segment.upright ? 1 : 0;
            const low = Math.min(points[s][axis], points[s + 1][axis]);
            const high = Math.max(points[s][axis], points[s + 1][axis]);
            const gap = segment.at - across;
            if (along > low - 30 && along < high + 30 && Math.abs(gap) < 110) goal = Math.sign(gap || 1) * (110 - Math.abs(gap)) * 0.6;
          }
          segment.push += (goal - segment.push) * Math.min(1, dt * 5);
          segment.at = segment.base + segment.push + 30 * Math.sin(clock * segment.pace + segment.phase) - 30 * Math.sin(segment.phase);
        });
        now.forEach((point, i) => {
          [segments[i - 1], segments[i]].forEach((segment) => { if (segment) point[segment.upright ? 0 : 1] = segment.at; });
        });
        const lengths = now.slice(1).map(([x, y], i) => Math.abs(x - now[i][0]) + Math.abs(y - now[i][1]));
        route.lengths = lengths;
        route.total = lengths.reduce((sum, length) => sum + length, 0);
        const d = now.map(([x, y], i) => {
          if (!i || i === now.length - 1) return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
          const corner = Math.min(30, lengths[i - 1] / 2, lengths[i] / 2);
          const toward = ([a, b], length) => `${(x + ((a - x) / length) * corner).toFixed(1)} ${(y + ((b - y) / length) * corner).toFixed(1)}`;
          return `L${toward(now[i - 1], lengths[i - 1])}Q${x.toFixed(1)} ${y.toFixed(1)} ${toward(now[i + 1], lengths[i])}`;
        }).join('');
        lines[r].setAttribute('d', d);
        pulses[r].setAttribute('d', d);
        route.head += route.speed * dt;
        if (route.head > 1.25) route.head = -0.2;
        pulses[r].style.strokeDashoffset = (0.06 - route.head).toFixed(4);
      });
      nodes.forEach(({ element, at: [r, s, f] }) => {
        const { now, lengths, total, head } = routes[r];
        const [from, to] = [now[s], now[s + 1]];
        element.setAttribute('transform', `translate(${(from[0] + (to[0] - from[0]) * f).toFixed(1)} ${(from[1] + (to[1] - from[1]) * f).toFixed(1)})`);
        const position = (lengths.slice(0, s).reduce((sum, length) => sum + length, 0) + lengths[s] * f) / total;
        element.classList.toggle('is-hit', head > position && head - 0.06 < position);
      });
    };
    const run = () => {
      if (frame || !visible || paused) return;
      let last = performance.now();
      const loop = (now) => {
        frame = 0;
        if (!visible || paused) return;
        draw(Math.min(0.05, Math.max(0, (now - last) / 1000)));
        last = now;
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    };
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    }).observe(svg);
    section.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const matrix = svg.getScreenCTM();
      pointer = { x: (event.clientX - matrix.e) / matrix.a, y: (event.clientY - matrix.f) / matrix.d };
    });
    section.addEventListener('pointerleave', () => { pointer = null; });
    return run;
  });
  const toggle = document.querySelector('[data-motion-toggle]');
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.title = paused ? 'Play motion' : 'Pause motion';
    toggle.setAttribute('aria-label', toggle.title);
    document.documentElement.classList.toggle('is-paused', paused);
    backgrounds.forEach((run) => run());
  });

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    // Hovering a project runs its drawing again
    document.querySelectorAll('[data-replay]').forEach((article) => article.addEventListener('mouseenter', () => {
      const running = article.getAnimations({ subtree: true }).some((animation) => animation.animationName && animation.playState === 'running');
      if (running || !article.classList.contains('is-playing')) return;
      article.classList.remove('is-playing');
      void article.offsetWidth;
      article.classList.add('is-playing');
    }));

    // Letters near the pointer get heavier, and the photo shifts a little inside its frame
    const hero = document.querySelector('.hero');
    const portrait = document.querySelector('[data-portrait]');
    const letters = [...document.querySelectorAll('[data-name] .letter > span')].map((element) => ({ element, now: 600, goal: 600 }));
    const lean = { x: 0, y: 0, goalX: 0, goalY: 0 };
    let frame = 0;
    const step = () => {
      let moving = false;
      letters.forEach((letter) => {
        if (Math.abs(letter.goal - letter.now) < 1) return;
        moving = true;
        letter.now += (letter.goal - letter.now) * 0.16;
        letter.element.style.fontWeight = Math.round(letter.now);
      });
      if (Math.hypot(lean.goalX - lean.x, lean.goalY - lean.y) > 0.02) {
        moving = true;
        lean.x += (lean.goalX - lean.x) * 0.1;
        lean.y += (lean.goalY - lean.y) * 0.1;
        portrait.style.setProperty('--ox', `${lean.x.toFixed(2)}px`);
        portrait.style.setProperty('--oy', `${Math.max(0, lean.y).toFixed(2)}px`);
      }
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => { frame ||= requestAnimationFrame(step); };
    hero.addEventListener('pointermove', (event) => {
      letters.forEach((letter) => {
        const box = letter.element.parentElement.getBoundingClientRect();
        const distance = Math.hypot(event.clientX - box.left - box.width / 2, event.clientY - box.top - box.height / 2);
        letter.goal = 600 + 300 * Math.max(0, 1 - distance / 230);
      });
      const box = portrait.getBoundingClientRect();
      lean.goalX = 9 * Math.max(-1, Math.min(1, (event.clientX - box.left - box.width / 2) / 420));
      lean.goalY = 9 * Math.max(-1, Math.min(1, (event.clientY - box.top - box.height / 2) / 420));
      wake();
    });
    hero.addEventListener('pointerleave', () => {
      letters.forEach((letter) => { letter.goal = 600; });
      lean.goalX = 0;
      lean.goalY = 0;
      wake();
    });
  }
}
