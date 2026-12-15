// VECTOR Market · Combine deliveries — zero dependencies.
// The markup in index.html is Mina Park's afternoon, Tue, Dec 15, 16:05: order #1842 is being packed, a second basket waits for its own trip at 19:00.
// Shop: Combine deliveries folds the second trip into #1842 — Leo's line retracts, his bag lands on Sam, $7.00 → $3.50.
// Basket: Pack with #1842 flies bread, eggs, strawberries and olive oil into bag 2, 3 → 7 items.
// Delivery: Preview route rides Sam with both bags along Market St, Elm Ave and Linden Row to the door, 16:30.
// Orders: Confirm merge slides the second receipt into #1842 — 12 items · 2 bags · 1 delivery, $61.20 → $57.70.
// Shop in the sidebar starts over: two deliveries, bag 2 with three items, two receipts.
;(() => {
  'use strict';

  const NEW = ['bread', 'eggs', 'berries', 'oil'];
  const FLY = [0, 110, 200, 270];        // shrinking gaps: the loaf leads, the oil arrives last
  const FLIGHT = 500, RIDE = 1400;

  const mount = (root) => {
    const q = (s, el = root) => el.querySelector(s), qa = (s, el = root) => [...el.querySelectorAll(s)];
    const view = v => q(`.mk-view[data-v="${v}"]`);
    const st = { view: null, one: false, packed: false, home: false, merged: false };
    let timers = [], flights = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    // restart a one-shot animation class
    const run = (el, cls = 'is-run') => { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };
    const text = (sel, t, animate) => { const el = q(sel); el.textContent = t; if (animate) run(el); };
    const packing = animate => text('[data-packing]', st.packed ? '12 items · 2 bags' : st.one ? '8 + 4 items' : '8 items', animate);

    const combine = (on, animate = true) => {
      st.one = on;
      const v = view('shop');
      v.classList.toggle('is-one', on);
      v.classList.remove('is-go');
      if (on && animate) run(v, 'is-go');
      q('[data-drow-b]').classList.toggle('is-off', on);
      text('[data-dcount]', on ? '1 delivery · $3.50' : '2 deliveries · $7.00', on && animate);
      text('[data-ra-name]', on ? '#1842 + new basket' : '#1842 · Sam');
      text('[data-ra-sub]', on ? '2 bags · one courier' : '8 items · packing now');
      text('[data-rb-sub]', on ? 'Second trip cancelled' : '4 items · separate trip');
      text('[data-rb-fee]', on ? '$0.00' : '$3.50');
      packing(on && animate);
    };

    // a clone of the list thumbnail flies to the dashed place in bag 2; the place fills when it lands
    const fly = (k, delay) => {
      const from = q(`[data-brow="${k}"] .th`), to = q(`[data-slot="${k}"]`);
      const R = root.getBoundingClientRect(), s = R.width / 1440;
      const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
      const x0 = (a.left - R.left) / s, y0 = (a.top - R.top) / s, x1 = (b.left - R.left) / s, y1 = (b.top - R.top) / s;
      const w0 = a.width / s, w1 = b.width / s, h1 = b.height / s;
      const c = document.createElement('span');
      c.className = 'mk-fly';
      c.innerHTML = from.innerHTML;
      Object.assign(c.style, { left: x0 + 'px', top: y0 + 'px', width: w0 + 'px', height: w0 + 'px', opacity: 0 });
      root.appendChild(c);
      const dx = x1 - x0, dy = y1 - y0;
      const an = c.animate([
        { transform: 'translate(0, 0) rotate(0deg)', width: w0 + 'px', height: w0 + 'px', opacity: 1 },
        { transform: `translate(${dx * .55}px, ${dy * .55 - 60}px) rotate(-6deg)`, width: (w0 + w1) / 2 + 'px', height: (w0 + h1) / 2 + 'px', opacity: 1, offset: .55 },
        { transform: `translate(${dx}px, ${dy}px) rotate(${getComputedStyle(to).getPropertyValue('--r') || '0deg'})`, width: w1 + 'px', height: h1 + 'px', opacity: 1 },
      ], { duration: FLIGHT, delay, easing: 'cubic-bezier(.3, .7, .3, 1)', fill: 'both' });
      flights.push(c);
      later(() => q(`[data-brow="${k}"]`).classList.add('is-in'), delay);
      an.finished.then(() => {
        to.classList.add('is-in'); run(to, 'is-land'); c.remove();
        const n = 3 + qa('[data-bag2] .mk-bi.is-slot.is-in').length;
        text('[data-bag2] [data-bagcount]', n + ' items', true);
      }).catch(() => {});
    };

    const pack = (on, animate = true) => {
      st.packed = on;
      const v = view('basket');
      v.classList.toggle('is-packed', on && !animate);
      flights.forEach(c => c.remove()); flights = [];
      if (on && animate) {
        NEW.forEach((k, i) => fly(k, FLY[i]));
        // the confirmation lands with the olive oil, not with the click
        later(() => { v.classList.add('is-packed'); text('[data-bag2n]', '3 → 7 items', true); text('[data-ocount]', '12 items · 2 bags', true); packing(true); }, FLY[3] + FLIGHT);
      } else {
        NEW.forEach(k => { q(`[data-brow="${k}"]`).classList.toggle('is-in', on); q(`[data-slot="${k}"]`).classList.toggle('is-in', on); });
        text('[data-bag2] [data-bagcount]', on ? '7 items' : '3 items');
        text('[data-bag2n]', on ? '3 → 7 items' : '3 items · room for 4');
        text('[data-ocount]', on ? '12 items · 2 bags' : '8 items · 2 bags');
        packing(false);
      }
    };

    const ride = (on, animate = true) => {
      st.home = on;
      const v = view('delivery');
      v.classList.toggle('is-home', on);
      v.classList.remove('is-go', 'is-arrived');
      if (on && animate) { run(v, 'is-go'); later(() => v.classList.add('is-arrived'), RIDE); }
      else if (on) v.classList.add('is-arrived');
    };

    const merge = (on, animate = true) => {
      st.merged = on;
      const o = q('[data-order]');
      o.classList.remove('is-merging', 'is-merged', 'is-go');
      const swap = () => {
        o.classList.remove('is-merging');
        o.classList.toggle('is-merged', on);
        if (on && animate) run(o, 'is-go');
        text('[data-h-sub]', on ? 'Today · 15:10 · 12 items · 2 bags' : 'Today · 15:10 · 8 items', on && animate);
        text('[data-h-tot]', on ? '$57.70' : '$28.70', on && animate);
        text('[data-month]', on ? '$135.80' : '$106.80', on && animate);
      };
      if (on && animate) { o.classList.add('is-merging'); later(swap, 300); } else swap();
    };

    // a new section: the old one fades in 0.2 s, the new one's blocks rise one after another
    const go = (v, enter = true) => {
      if (v === st.view && enter) return;
      const prev = st.view && view(st.view), next = view(v);
      st.view = v;
      qa('.mk-view').forEach(e => e.classList.toggle('is-on', e === next));
      qa('[data-nav]').forEach(b => b.setAttribute('aria-current', b.dataset.nav === v ? 'page' : 'false'));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out');
        later(() => prev.classList.remove('is-out'), 220);
        run(next, 'is-enter');
        later(() => next.classList.remove('is-enter'), 1000);
      }
    };

    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.getAnimations({ subtree: true }).forEach(a => a.cancel());
      qa('.is-out, .is-enter, .is-run, .is-go, .is-land, .is-merging').forEach(e => e.classList.remove('is-out', 'is-enter', 'is-run', 'is-go', 'is-land', 'is-merging'));
      combine(false, false); pack(false, false); ride(false, false); merge(false, false);
      qa('[class=""]').forEach(e => e.removeAttribute('class'));   // a removed one-shot class leaves class="": the reset screen is byte-equal to frame 0
      st.view = null; go('shop', false);
    };

    root.addEventListener('click', e => {
      const t = e.target;
      const nav = t.closest('[data-nav]');
      if (nav) {
        e.preventDefault();
        const v = nav.dataset.nav;
        if (v === 'shop') { reset(); const s = view('shop'); run(s, 'is-enter'); later(() => s.classList.remove('is-enter'), 720); return; }   // the rise ends by 520 ms: drop its layer so the screen settles to the very first frame
        return go(v);
      }
      if (t.closest('[data-combine]')) { if (!st.one) combine(true); return; }
      if (t.closest('[data-pack]')) { if (!st.packed) { if (!st.one) combine(true, false); pack(true); } return; }
      if (t.closest('[data-preview]')) { if (!st.home) ride(true); return; }
      if (t.closest('[data-merge]')) { if (!st.merged) merge(true); }
    });

    qa('.mk-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    root.mk = { go, combine, pack, ride, merge, reset, state: st };
  };

  document.querySelectorAll('.mk[data-live]').forEach(mount);
})();
