// Motion layer: 3D globe, scroll reveals, card depth and page transitions.
// Content works without it; everything here respects prefers-reduced-motion.
{
  const root = document.documentElement;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  /* ---------- Headings: each line rises from behind a mask ---------- */
  document.querySelectorAll('.hero h1, .section-heading h2, .habits-panel h2, .detail-title h1').forEach(heading => {
    const parts = [...heading.childNodes].filter(node => node.nodeName !== 'BR' && node.textContent.trim());
    heading.replaceChildren(...parts.flatMap((part, i) => {
      const line = document.createElement('span');
      const inner = document.createElement('span');
      line.className = 'line';
      inner.className = 'line-inner';
      inner.style.setProperty('--i', i);
      inner.append(part);
      line.append(inner);
      return i ? [' ', line] : [line];
    }));
  });

  /* ---------- Reveal on scroll, staggered inside each group ---------- */
  const revealed = document.querySelectorAll('.hero h1, .hero-copy > p, .index-heading, .concept-index > div, .section-heading, .threat-card, .unit-extra, .unit-reflection, .habits-panel, .habit, .detail-title, .definition-photo, .unit-stops, .definition-block, .detail-case, .info-card, .security-properties > div, .security-property-list > div, .protect-banner, .real-example-panel');
  const reveal = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting || entry.boundingClientRect.top < 0).forEach((entry, i) => {
      entry.target.style.setProperty('--delay', `${Math.min(i, 5) * 90}ms`);
      entry.target.classList.add('in');
      reveal.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  revealed.forEach(element => reveal.observe(element));

  /* ---------- Reading progress in the header ---------- */
  const header = document.querySelector('.site-header');
  const progress = () => {
    const length = root.scrollHeight - window.innerHeight;
    header.style.setProperty('--progress', length > 0 ? clamp(window.scrollY / length, 0, 1) : 0);
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', progress, { passive: true });
  window.addEventListener('resize', progress);
  progress();

  /* ---------- Cards: tilt and light follow the pointer ---------- */
  const hover = window.matchMedia('(hover: hover)').matches;
  document.querySelectorAll('.threat-card').forEach(card => {
    if (hover && !calm) {
      card.addEventListener('pointermove', event => {
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        card.style.setProperty('--mx', `${x * 100}%`);
        card.style.setProperty('--my', `${y * 100}%`);
        card.style.setProperty('--ry', `${(x - .5) * 7}deg`);
        card.style.setProperty('--rx', `${(.5 - y) * 7}deg`);
      });
      card.addEventListener('pointerleave', () => ['--rx', '--ry'].forEach(name => card.style.removeProperty(name)));
    }
    // The photo that was clicked grows into the photo of the next page.
    card.addEventListener('click', () => { card.querySelector('.scene').style.viewTransitionName = 'photo'; });
  });
  window.addEventListener('pageshow', () => document.querySelectorAll('.threat-card .scene').forEach(photo => { photo.style.viewTransitionName = ''; }));

  /* ---------- Globe: every concept is a node, attacks travel between them ---------- */
  const canvas = document.querySelector('#globe');
  if (canvas) {
    const hero = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const CORAL = '#f0805a';
    const TEAL = '#7fd0cc';
    // Land mask, 2 degrees per cell: 90 rows from the north pole, 45 hex digits each.
    const LAND = '000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000007ff1ffffc0000000000000000000000000000000000007fcffffff0000000000000000000000000000000000007f1ffffff000000000000000e00000000000000003c000001fffff00000000000001ff80000000000000007fc000003fffe000000000007fffff80000000000000003c107803fffc00000000000ffffffffff800000fffff8001e1f01fff000001ff0001ffffffffffffff01ffffffffff8fc1ff8000007ffdfffffffffffffffff03fffffffffe07c0fc03e000f3ffffffffffffffffffe01fffffffff8008078000003e7ffffffffffffffffff800ffffffffe01c0018000007cffffffffffffffffff00003c0fffffe01fc000000007c3ffffffffffffffffe00003001fffff01fe000000180c7ffffffffffffff00e00008000ffffff9ff0000000c21ffffffffffffffe00c000000007fffff9ff8000002e7fffffffffffffffe008000000003ffffffff8000001dfffffffffffffffff000000000001fffffff800000007fffffffffffffffff000000000000fffffffe0000000fffffffffffffffffe000000000000fffffffc00000007fffe3fffffffffff8000000000000ffffffe0000000079bffdffffffffffe0000000000000ffffffe00000007e0ce7f3fffffffffc0800000000000ffffff800000007c04cffdffffffff8408000000000007fffff00000000780001ffffffffffc430000000000007fffff000000003fe000ffffffffff84f0000000000001ffffe000000007ff800ffffffffffc080000000000000ffff8000000007fffffffffffffffe0000000000000003fe0c00000000fffffefdffffffffe0000000000000001f80400000001fffffffe3fffffffc0000000000000002f80000000001ffffff7e41ffffff80000000000000000780000000001ffffff7fe0ffffff000000000000000007c0000000003ffffffbfe03f8ffc000000000000000003ec000000003ffffffbfc03f0fe0000000000000000000fc000000003ffffffdf803e07f02000000000000000000f000000007fffffffc001c01f020000000000000000003000000003ffffffe0001c01f030000000000000000001070000001fffffffe0008017010000000000000000000cff000001fffffffe00080180180000000000000000001ffc00000fffffffc00020080180000000000000000001fff00000787ffffc00000081800000000000000000001fff00000003ffff800000243800000000000000000001fff80000003ffff00000010f800000000000000000003fffc0000001fffe000000087000000000000000000003ffff8000001fffc00000004720f000000000000000003ffffe000000fffc000000020207c00000000000000003fffff000000fffc000000006003f00000000000000003fffff000000fffc000000000000180000000000000001fffff000000fffc000000000000000000000000000000ffffe000000fffc0000000000040000000000000000007fffc000000fffc00000000003c4000000000000000003fffc000000fff8e000000000ffc000000000000000001fffc000000fff0e000000003ffe000000000000000001fff80000007fe0c00000000ffff000000000000000001fff00000007fe0c00000001ffff800000000000000001ffe00000007fe0000000001ffffc00000000000000001ffc00000007fe0000000001ffffc00000000000000001ff800000003fc0000000001ffffc00000000000000003ff000000003f80000000001ffffc00000000000000003ff000000001f00000000001f07fc00000000000000003f8000000000000000000000001f800000000000000003f80000000000000000000000007800400000000000007e00000000000000000000000000000400000000000007c0000000000000000000000000000000000000000000780000000000000000000000000000100000000000000780000000000000000000000000000600000000000000f800000000000000000000000000000000000000000007000000000000000000000000000000000000000000006000000000000000000000000000000000000000000007000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000ffffffffffffffffffffffffffffffffffffffff00000ffffffffffffffffffffffffffffffffffffffff00000ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff';
    const isLand = ([x, y, z]) => {
      const column = Math.floor((Math.atan2(x, z) / Math.PI + 1) * 90) % 180;
      const row = Math.min(89, Math.floor((Math.asin(y) / Math.PI + .5) * 90));
      return parseInt(LAND[row * 45 + (column >> 2)], 16) >> (3 - (column & 3)) & 1;
    };
    const GOLDEN = Math.PI * (3 - Math.sqrt(5));

    const spherePoint = (i, total) => {
      const y = 1 - (2 * (i + .5)) / total;
      const r = Math.sqrt(1 - y * y);
      return [Math.cos(i * GOLDEN) * r, y, Math.sin(i * GOLDEN) * r];
    };
    const links = [...document.querySelectorAll('.concept-index li a')];
    const nodes = links.map((link, i) => {
      const label = document.createElement('a');
      label.className = 'globe-label';
      label.href = link.href;
      label.textContent = link.lastChild.textContent;
      label.tabIndex = -1;
      label.setAttribute('aria-hidden', 'true');
      hero.append(label);
      // Stay away from the poles, where labels would crowd.
      const [x, y, z] = spherePoint((i * 7) % links.length, links.length);
      const ky = y * .82;
      const k = Math.sqrt((1 - ky * ky) / (x * x + z * z));
      return { p: [x * k, ky, z * k], label, link, second: i >= 13, screen: null };
    });

    let width, height, cx, cy, radius, dots, small;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = hero.clientWidth;
      height = hero.clientHeight;
      small = width <= 1080;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (small) {
        radius = Math.min(width * .4, 230);
        cx = width / 2;
        cy = height - radius - 48;
      } else {
        radius = Math.min(height * .41, width * .25);
        cx = Math.min(width * .71, width / 2 + 380);
        cy = height * .5;
      }
      nodes.forEach(node => { node.labelWidth = node.label.offsetWidth; });
      const total = small ? 5200 : 11000;
      if (dots?.total !== total) {
        dots = [];
        dots.total = total;
        for (let i = 0; i < total; i++) {
          const p = spherePoint(i, total);
          const land = isLand(p);
          // The sea keeps one dot in nine, enough to feel the curve.
          if (land || i % 9 === 0) dots.push({ p, land, scatter: .3 + Math.random() * 1.5 });
        }
      }
    };

    let yaw = .35, pitch = -.42, spin = .0016, goal = null, focus = null, dragging = null;
    let px = 0, py = 0, time = 0, last = 0;
    const started = performance.now();
    let sinY, cosY, sinP, cosP;
    const project = ([x, y, z], scale = 1) => {
      const x1 = x * cosY + z * sinY;
      const z1 = z * cosY - x * sinY;
      const y2 = y * cosP - z1 * sinP;
      const z2 = y * sinP + z1 * cosP;
      const depth = 2.9 / (2.9 - z2 * scale);
      return [cx + px + x1 * radius * scale * depth, cy + py + y2 * radius * scale * depth, z2 * scale];
    };
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

    const waves = [];
    const arcs = [];
    const ping = node => {
      waves.push({ p: node.p, t: 0, color: node.second ? TEAL : CORAL });
      if (waves.length > 4) waves.shift();
    };
    const launch = from => {
      const a = from || nodes[Math.floor(Math.random() * nodes.length)];
      const near = nodes.filter(node => node !== a && dot(node.p, a.p) > .05);
      const b = near[Math.floor(Math.random() * near.length)];
      arcs.push({ a, b, t: 0, angle: Math.acos(clamp(dot(a.p, b.p), -1, 1)) });
    };
    const onArc = ({ a, b, angle }, t) => {
      const s = Math.sin(angle);
      const ka = Math.sin((1 - t) * angle) / s;
      const kb = Math.sin(t * angle) / s;
      const lift = 1 + Math.sin(t * Math.PI) * (.06 + angle * .13);
      return project([a.p[0] * ka + b.p[0] * kb, a.p[1] * ka + b.p[1] * kb, a.p[2] * ka + b.p[2] * kb], lift);
    };
    const hidden = ([x, y, z]) => z < 0 && Math.hypot(x - cx - px, y - cy - py) < radius * 1.02;

    const draw = step => {
      const intro = calm ? 1 : 1 - Math.pow(1 - clamp((performance.now() - started) / 2200, 0, 1), 4);
      sinY = Math.sin(yaw); cosY = Math.cos(yaw); sinP = Math.sin(pitch); cosP = Math.cos(pitch);
      ctx.clearRect(0, 0, width, height);

      // Atmosphere
      const glow = ctx.createRadialGradient(cx + px - radius * .35, cy + py - radius * .4, radius * .1, cx + px, cy + py, radius * 1.45);
      glow.addColorStop(0, 'rgba(127,208,204,.17)');
      glow.addColorStop(.62, 'rgba(60,110,120,.1)');
      glow.addColorStop(1, 'rgba(11,16,21,0)');
      ctx.globalAlpha = intro;
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Body and lit rim
      const body = ctx.createRadialGradient(cx + px - radius * .4, cy + py - radius * .45, 0, cx + px, cy + py, radius * 1.02);
      body.addColorStop(0, '#1d3b43');
      body.addColorStop(.6, '#10212a');
      body.addColorStop(1, '#0a141a');
      ctx.globalAlpha = intro * .92;
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx + px, cy + py, radius * 1.065, 0, 7);
      ctx.fill();
      const rim = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius * .6, cy + radius * .7);
      rim.addColorStop(0, 'rgba(160,232,226,.9)');
      rim.addColorStop(.5, 'rgba(127,208,204,.12)');
      rim.addColorStop(1, 'rgba(240,128,90,.5)');
      ctx.strokeStyle = rim;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Surface
      for (const wave of waves) {
        wave.inner = wave.t * 1.15 > .11 ? Math.cos(wave.t * 1.15 - .11) : 2;
        wave.outer = Math.cos(wave.t * 1.15 + .11);
      }
      for (const item of dots) {
        const [x, y, z] = project(item.p, 1 + (1 - intro) * item.scatter);
        if (z < -.05 && !(item.land && intro < 1)) continue;
        let color = item.land ? '#cfe3df' : '#6f959a';
        let alpha = item.land ? .3 + Math.max(0, z) * .62 : .12 + Math.max(0, z) * .2;
        let size = item.land ? 1.3 + Math.max(0, z) * .9 : 1.1;
        for (const wave of waves) {
          const near = dot(item.p, wave.p);
          if (near > wave.inner || near < wave.outer) continue;
          const gap = Math.abs(Math.acos(clamp(near, -1, 1)) - wave.t * 1.15);
          if (gap < .11) {
            const force = (1 - gap / .11) * (1 - wave.t);
            if (force > .12) {
              color = wave.color;
              alpha = Math.max(alpha, (z > 0 ? 1 : .3) * force);
              size += force * 1.8;
            }
          }
        }
        ctx.globalAlpha = alpha * intro;
        ctx.fillStyle = color;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }

      // Attacks in flight
      ctx.lineCap = 'round';
      for (const arc of arcs) {
        const head = arc.t * 1.5;
        for (let i = 0; i < 44; i++) {
          const t = i / 44;
          const behind = head - t;
          if (behind < 0 || behind > .5) continue;
          const from = onArc(arc, t);
          const to = onArc(arc, Math.min(1, t + 1 / 44));
          ctx.globalAlpha = (1 - behind / .5) * (hidden(from) ? 0 : .95) * intro;
          ctx.strokeStyle = arc.a.second ? TEAL : CORAL;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(from[0], from[1]);
          ctx.lineTo(to[0], to[1]);
          ctx.stroke();
        }
        if (head < 1) {
          const tip = onArc(arc, head);
          ctx.globalAlpha = hidden(tip) ? 0 : intro;
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(tip[0], tip[1], 2.2, 0, 7);
          ctx.fill();
        }
      }

      // Concepts
      for (const node of nodes) {
        const [x, y, z] = project(node.p, 1.01);
        const on = node === focus;
        ctx.globalAlpha = (z > 0 ? .35 + z * .65 : 0) * intro;
        ctx.fillStyle = ctx.strokeStyle = node.second ? TEAL : CORAL;
        ctx.beginPath();
        ctx.arc(x, y, on ? 5.5 : 3.6, 0, 7);
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.globalAlpha *= .55;
        ctx.beginPath();
        ctx.arc(x, y, on ? 13 : 8, 0, 7);
        ctx.stroke();
        const shown = on ? 1 : clamp((z - (small ? .55 : .3)) * 4, 0, 1) * intro;
        node.label.style.transform = x > width - node.labelWidth - 22
          ? `translate(${x - 14}px, ${y}px) translate(-100%, -50%)`
          : `translate(${x + 14}px, ${y}px) translateY(-50%)`;
        node.label.style.opacity = shown;
        node.label.style.visibility = shown > .05 ? 'visible' : 'hidden';
        node.label.classList.toggle('is-on', on);
      }

      if (step) {
        waves.forEach(wave => { wave.t += step * .00055; });
        while (waves[0]?.t >= 1) waves.shift();
        for (let i = arcs.length - 1; i >= 0; i--) {
          const before = arcs[i].t * 1.5;
          arcs[i].t += step * .00055;
          if (before < 1 && arcs[i].t * 1.5 >= 1) ping(arcs[i].b);
          if (arcs[i].t >= 1) arcs.splice(i, 1);
        }
      }
    };

    let nextLaunch = 1600;
    let frame = 0;
    const tick = now => {
      const step = Math.min(now - (last || now), 50);
      last = now;
      time += step;
      if (goal) {
        const turn = Math.atan2(Math.sin(goal.yaw - yaw), Math.cos(goal.yaw - yaw));
        yaw += turn * .07;
        pitch += (goal.pitch - pitch) * .07;
      } else if (!dragging) {
        yaw += spin * step / 16;
        spin += (.0016 - spin) * .03;
        pitch += (-.42 - pitch) * .02;
      }
      if (time > nextLaunch) {
        launch(focus);
        nextLaunch = time + (focus ? 500 : 750);
      }
      draw(step);
      frame = requestAnimationFrame(tick);
    };

    const aim = node => {
      focus = node;
      if (!node) { goal = null; return; }
      const [x, y, z] = node.p;
      goal = { yaw: Math.atan2(-x, z), pitch: clamp(Math.asin(y), -1, 1) };
      ping(node);
      if (calm) { yaw = goal.yaw; pitch = goal.pitch; draw(0); }
    };
    nodes.forEach(node => {
      node.link.addEventListener('pointerenter', () => aim(node));
      node.link.addEventListener('pointerleave', () => aim(null));
      node.link.addEventListener('focus', () => aim(node));
      node.link.addEventListener('blur', () => aim(null));
      node.label.addEventListener('pointerenter', () => { focus = node; goal = { yaw, pitch }; ping(node); });
      node.label.addEventListener('pointerleave', () => aim(null));
    });

    canvas.addEventListener('pointerdown', event => {
      dragging = { x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener('pointermove', event => {
      if (!dragging) return;
      spin = (event.clientX - dragging.x) * .005;
      yaw += spin;
      pitch = clamp(pitch - (event.clientY - dragging.y) * .004, -1, 1);
      dragging = { x: event.clientX, y: event.clientY };
      if (calm) draw(0);
    });
    ['pointerup', 'pointercancel'].forEach(type => canvas.addEventListener(type, () => { dragging = null; }));
    if (hover && !calm) {
      hero.addEventListener('pointermove', event => {
        px += ((event.clientX / width - .5) * -22 - px) * .12;
        py += ((event.clientY / height - .5) * -16 - py) * .12;
      });
    }

    resize();
    window.addEventListener('resize', () => { resize(); if (calm) draw(0); });
    document.fonts?.ready.then(() => { resize(); if (calm) draw(0); });
    if (!calm) {
      // Only runs while it can be seen.
      new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        last = 0;
        if (entry.isIntersecting) frame = requestAnimationFrame(tick);
      }).observe(hero);
    } else {
      draw(0);
    }
  }
}
