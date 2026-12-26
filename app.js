/*
 * app.js: puts the cleaned data on the page.
 * Flow: load text -> parse JSON -> cleanFilings() -> render.
 */
(function () {
  const C = window.Clean;
  const S = window.Story;
  const page = document.getElementById('page');
  const banner = document.getElementById('banner');
  const HOME = 'data/filings.json';

  // Builds an element. Text always goes in as text, never as HTML,
  // so a filings file can't inject code into the page.
  function el(tag, attrs = {}, ...kids) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else if (k === 'style') node.style.cssText = v;
      else node.setAttribute(k, v === true ? '' : v);
    }
    node.append(...kids.flat().filter((x) => x != null && x !== false));
    return node;
  }

  // Shows the first few items and a button for the rest.
  function limited(listEl, items, max, label) {
    items.forEach((item, i) => { if (i >= max) item.hidden = true; });
    listEl.append(...items);
    if (items.length <= max) return [listEl];
    const button = el('button', { class: 'more', type: 'button', onclick: () => {
      items.forEach((item) => { item.hidden = false; });
      items[max].tabIndex = -1;
      items[max].focus({ preventScroll: true });
      button.remove();
    } }, `Show all ${items.length} ${label}`);
    return [listEl, button];
  }

  // ---------- loading ----------

  async function loadHome() {
    banner.hidden = true;
    try {
      const res = await fetch(HOME);
      if (!res.ok) throw new Error(res.status);
      show(await res.text());
    } catch (e) {
      showState('The filings didn’t load', 'Check your connection and reload the page. If you opened this page straight from a folder, run it from a web server instead.');
    }
  }

  function loadOther(text, name) {
    banner.replaceChildren(`Showing ${name}. `, el('button', { type: 'button', onclick: () => {
      if (location.search) history.replaceState(null, '', location.pathname); // so a reload shows the original company too
      loadHome().then(toTop);
    } }, 'Back to the original company'));
    banner.hidden = false;
    show(text);
    toTop();
  }

  function toTop() {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const h1 = page.querySelector('h1');
    if (h1) h1.focus({ preventScroll: true });
  }

  function show(text) {
    if (!text.trim()) return showState('This file is empty', 'Open a JSON file that has a list of filings in it.');
    let raw;
    try { raw = JSON.parse(text); } catch (e) {
      return showState('This isn’t a filings file', 'The page reads JSON files, and this one isn’t valid JSON. Check that you picked the right file.');
    }
    const data = C.cleanFilings(raw);
    if (!data.ok) return showState('This isn’t a filings file', `${data.reason} Check that you picked the right file.`);
    if (!data.filings.length) return showState(`${data.company} has no filings yet`, 'The story starts with the first filing. Once there is one, its years, money and people will show here.');
    render(data);
  }

  function showState(title, text) {
    document.title = title;
    page.replaceChildren(el('div', { class: 'wrap state', role: 'status' },
      el('h1', { tabindex: -1 }, title), el('p', {}, text),
      el('a', { class: 'button', href: '#try' }, 'Try another file')));
    syncNav({ findings: [] });
  }

  // ---------- page ----------

  function render(data) {
    document.title = `${data.company}: the story in its filings`;
    const hasAccounts = data.years.some((y) => !y.missing);
    page.replaceChildren(
      top(data),
      ...(hasAccounts ? [chart(data), yearByYear(data)] : [otherEvents(data)]),
      problems(data),
      filingsTable(data),
    );
    const cols = page.querySelector('.columns');
    if (cols) cols.scrollLeft = cols.scrollWidth; // long histories start at the latest year
    syncNav(data);
    reveal();
  }

  // The four numbers a reader wants first: how big, how profitable, how fast, and what's wrong.
  function figures(data) {
    const known = data.years.filter((y) => !y.missing);
    const [first, last] = [known[0], known[known.length - 1]];
    const out = [];
    if (last) {
      const prev = known[known.length - 2];
      // Source line: the filing the number comes from, and any year in the comparison that is our reading.
      const reading = [last, prev].filter((y) => y && y.assumed).map((y) => y.label);
      const source = `From filing ${last.source.id}${reading.length ? ` · ${C.listWords(reading)} is our reading of the unit` : ''}`;
      out.push({ label: `Revenue in ${last.label}`, value: C.money(last.revenue), change: prev ? versus(last.revenue, prev.revenue, prev) : null, source });
      out.push({ label: `${last.profit < 0 ? 'Loss' : 'Profit'} in ${last.label}`, value: C.money(Math.abs(last.profit)), change: prev ? versus(last.profit, prev.profit, prev, true) : null, note: S.kept(last), source, tone: last.profit < 0 ? 'loss' : null });
    }
    if (first && last && first !== last && first.revenue > 0) {
      const times = last.revenue / first.revenue;
      const change = Math.round((times - 1) * 100);
      out.push({
        label: `Revenue since ${first.label}`,
        value: times >= 2 ? `${times < 10 ? times.toFixed(1) : Math.round(times).toLocaleString('en-IN')}× larger` : `${change >= 0 ? '+' : '−'}${Math.abs(change)}%`,
        note: `${C.money(first.revenue)} to ${C.money(last.revenue)}`,
        tone: change < 0 ? 'loss' : null,
        spark: true,
      });
    }
    const n = data.findings.length;
    const count = (s) => data.findings.filter((f) => f.status === s).length;
    out.push({
      label: 'Problems in the filings', value: String(n), href: n ? '#problems' : null,
      note: n ? ['Fixed', 'Our reading', 'Left open'].filter(count).map((s) => `${count(s)} ${s.toLowerCase()}`).join(', ') : 'None found',
    });
    return out;
  }

  // "+26% on 2023-24". Profit that crosses zero gets words, because a percentage would mislead.
  function versus(now, before, prev, isProfit) {
    const on = `on ${prev.label}`;
    if (isProfit && (before <= 0 || now <= 0)) {
      if (before < 0 && now >= 0) return { text: `Back in profit, after a loss of ${C.money(-before)} in ${prev.label}`, dir: 'up' };
      if (before >= 0 && now < 0) return { text: `Down from a profit of ${C.money(before)} in ${prev.label}`, dir: 'down' };
      return { text: `${now > before ? 'Smaller' : 'Bigger'} loss than ${C.money(-before)} in ${prev.label}`, dir: now > before ? 'up' : 'down' };
    }
    if (!before) return null;
    const pct = Math.round((now / before - 1) * 100);
    if (pct === 0) return { text: `About the same as ${prev.label}`, dir: 'flat' };
    return { text: `${pct > 0 ? '+' : '−'}${Math.abs(pct).toLocaleString('en-IN')}% ${on} (${C.money(before)})`, dir: pct > 0 ? 'up' : 'down' };
  }

  function top(data) {
    const n = data.findings.length;
    const long = data.company.length > 60;
    return el('header', { class: 'top', id: 'top' },
      el('div', { class: 'wrap hero' },
        el('div', { class: 'hero-main' },
          el('h1', { tabindex: -1, class: long ? 'long' : null }, data.company),
          el('p', { class: 'statement' }, `${S.headline(data.years)}.`),
          el('p', { class: 'summary' }, S.summary(data)),
          data.note ? el('p', { class: 'note' }, String(data.note)) : null),
        el('dl', { class: 'facts' }, S.facts(data).map(([k, v]) => el('div', {}, el('dt', {}, k), el('dd', {}, v))))),
      el('div', { class: 'wrap' },
        el('ul', { class: 'figures' }, figures(data).map((f) => {
          const body = [el('span', { class: 'fig-label' }, f.label), el('span', { class: 'fig-value' }, f.value),
            f.change ? el('span', { class: `fig-change ${f.change.dir}` }, f.change.text) : null,
            f.note ? el('span', { class: 'fig-note' }, f.note) : null,
            f.source ? el('span', { class: 'fig-source' }, f.source) : null,
            f.spark ? spark(data.years) : null];
          return el('li', { class: f.tone || null }, f.href ? el('a', { class: 'fig', href: f.href, 'aria-label': `${f.value} problems in the filings. See how we handled ${n === 1 ? 'it' : 'them'}` }, body) : el('div', { class: 'fig' }, body));
        })),
        attention(data)));
  }

  // A tiny revenue chart: one bar per year, a gap where accounts are missing.
  function spark(years) {
    const max = Math.max(1, ...years.filter((y) => !y.missing).map((y) => y.revenue));
    return el('span', { class: 'spark', 'aria-hidden': 'true' }, years.map((y) =>
      el('i', { class: y.missing ? 'gap' : y.assumed ? 'assumed' : y.profit < 0 ? 'loss' : null, style: `--h:${y.missing ? 100 : Math.max(6, (y.revenue / max) * 100)}%` })));
  }

  // The most serious problems, on the first screen, so nobody misses them.
  function attention(data) {
    const top = data.findings.slice(0, 3);
    if (!top.length) return null;
    const first = (text) => (text.match(/^.*?\.(\s|$)/) || [text])[0].trim();
    return el('div', { class: 'attention' },
      el('h2', { class: 'attention-title' }, 'What to check first'),
      el('ol', { class: 'attention-list' }, top.map((f, i) => el('li', { class: slug(f.status) },
        el('a', { href: `#problem-${i + 1}` }, tag(f.status), el('span', { class: 'a-title' }, f.title), el('span', { class: 'a-did' }, first(f.did)))))),
      data.findings.length > 3 ? el('a', { class: 'attention-more', href: '#problems' }, `See all ${data.findings.length} problems`) : null);
  }

  // ---------- section bar ----------

  function syncNav(data) {
    const count = document.getElementById('nav-count');
    if (count) count.textContent = data.findings.length || '';
    document.querySelectorAll('.nav a').forEach((a) => {
      a.hidden = !document.querySelector(a.getAttribute('href'));
    });
  }

  let spy;
  function watchSections() {
    if (!('IntersectionObserver' in window)) return;
    if (spy) spy.disconnect();
    const links = new Map([...document.querySelectorAll('.nav a')].map((a) => [a.getAttribute('href').slice(1), a]));
    spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const a = links.get(e.target.id);
        if (a) {
          a.setAttribute('aria-current', 'true');
          const nav = a.parentElement; // keep the current link in view on a phone, without moving the page
          nav.scrollLeft = Math.max(0, a.offsetLeft - nav.offsetLeft - 16);
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((a, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  // ---------- entrances ----------

  let rise;
  function reveal() {
    watchSections();
    const parts = [...document.querySelectorAll('.top .hero-main > *, .top .facts, .figures li, .attention, .section-head > *, .chart-area, .years > li, .problems > li, .filings details')];
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (rise) rise.disconnect();
    rise = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rise.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    parts.forEach((p) => {
      const siblings = [...p.parentElement.children];
      p.style.setProperty('--i', Math.min(siblings.indexOf(p), 6));
      p.classList.add('rise');
      rise.observe(p);
    });
  }

  // ---------- chart ----------

  function chart(data) {
    const years = data.years;
    let mode = 'clean'; // or 'filed': the numbers with none of our corrections
    let selected = years.map((y) => !y.missing).lastIndexOf(true);
    const value = (y, key) => (mode === 'clean' ? y[key] : y.filed[key]);

    // One scale for both modes, so switching shows what really moves.
    const known = years.filter((y) => !y.missing);
    const all = (key) => known.flatMap((y) => [y[key], y.filed[key]]);
    const maxRev = Math.max(1, ...all('revenue'));
    const maxPro = Math.max(0, ...all('profit'));
    const minPro = Math.min(0, ...all('profit'));
    const range = maxPro - minPro || 1;
    const revUnit = maxRev >= C.CRORE ? ['crore', C.CRORE, 2] : ['lakh', C.LAKH, 1];
    const proUnit = range >= 10 * C.CRORE ? ['crore', C.CRORE, 2] : ['lakh', C.LAKH, 1];
    const short = (v, [, size, dp]) => {
      const n = v / size;
      return n.toLocaleString('en-IN', { maximumFractionDigits: Math.abs(n) >= 1000 ? 0 : dp }).replace('-', '−');
    };

    const LABEL = 18; // px kept free for the number next to a bar
    const zero = `calc(${LABEL}px + (100% - ${2 * LABEL}px) * ${maxPro / range})`;

    const worst = (list) => ['Left open', 'Our reading', 'Fixed'].find((s) => list.some((f) => f.status === s));
    const cols = years.map((y, i) => {
      const parts = {};
      const issues = data.findings.filter((f) => f.years.includes(y.fy));
      const yearLabel = el('span', { class: 'yr' }, el('span', { class: 'full' }, y.label), el('span', { class: 'short' }, y.label.slice(2)));
      const button = el('button', { type: 'button', class: 'col', style: `--zero:${zero}`, onclick: () => select(i), onkeydown: (e) => keys(e, i) },
        el('span', { class: 'plot rev' }, y.missing ? el('span', { class: 'none' }, 'No data')
          : [parts.rev = el('span', { class: 'bar' }), parts.revNum = el('span', { class: 'num' })]),
        el('span', { class: 'plot pro' }, y.missing ? null
          : [parts.pro = el('span', { class: 'bar' }), parts.proNum = el('span', { class: 'num' })]),
        yearLabel,
        el('span', { class: `flag ${issues.length ? slug(worst(issues)) : 'clear'}`, 'aria-hidden': 'true' }));
      return { y, button, issues, ...parts };
    });

    const reading = el('p', { class: 'reading', 'aria-live': 'polite' });
    const detail = el('div', { class: 'detail', 'aria-live': 'polite' });
    const modeButtons = [['clean', 'Corrected'], ['filed', 'As filed']].map(([m, label]) =>
      el('button', { type: 'button', onclick: () => { mode = m; update(); }, 'data-mode': m }, label));
    const changed = known.filter((y) => y.revenue !== y.filed.revenue || y.profit !== y.filed.profit);
    const assumedKey = el('span', {}, el('i', { class: 'assumed' }), 'Our reading, not certain');
    const anyAssumed = known.some((y) => y.assumed);

    function select(i) { selected = i; update(); }
    function keys(e, i) {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      const next = cols[i + step];
      if (!step || !next) return;
      e.preventDefault();
      select(i + step);
      next.button.focus();
    }

    function update() {
      cols.forEach(({ y, button, issues, rev, revNum, pro, proNum }, i) => {
        const flagged = issues.length ? `, ${C.plural(issues.length, 'problem')} in the filings` : '';
        button.setAttribute('aria-pressed', i === selected);
        button.tabIndex = i === selected ? 0 : -1;
        if (y.missing) { button.setAttribute('aria-label', `${y.label}: no accounts${flagged}`); return; }
        const [r, p] = [value(y, 'revenue'), value(y, 'profit')];
        const assumed = mode === 'clean' && y.assumed;
        button.setAttribute('aria-label', `${y.label}: revenue ${C.money(r)}, ${p < 0 ? 'loss' : 'profit'} ${C.money(Math.abs(p))}${flagged}`);

        const revHeight = `calc((100% - ${LABEL}px) * ${r / maxRev})`;
        rev.style.height = `max(2px, ${revHeight})`;
        rev.classList.toggle('assumed', !!assumed);
        revNum.style.bottom = `calc((100% - ${LABEL}px) * ${r / maxRev} + 2px)`;
        revNum.textContent = short(r, revUnit);

        const size = `(100% - ${2 * LABEL}px) * ${Math.abs(p) / range}`;
        pro.style.height = `max(2px, calc(${size}))`;
        pro.style.top = p < 0 ? zero : `calc(${zero} - max(2px, ${size}))`;
        pro.classList.toggle('loss', p < 0);
        pro.classList.toggle('assumed', !!assumed && p >= 0);
        proNum.style.top = p < 0 ? `calc(${zero} + ${size})` : `calc(${zero} - ${size} - ${LABEL}px)`;
        proNum.textContent = short(p, proUnit);
      });
      modeButtons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === mode));
      reading.textContent = mode === 'clean'
        ? (changed.length ? `We changed ${C.listWords(changed.map((y) => y.label))} from what was first filed. Switch to “As filed” to see the difference.` : 'Pick a year to see its numbers.')
        : `These are the first numbers filed, unit and all. ${biggestChange()}`;
      assumedKey.style.visibility = mode === 'clean' ? '' : 'hidden';
      drawDetail();
    }

    function biggestChange() {
      const y = changed.slice().sort((a, b) => Math.abs(b.revenue - b.filed.revenue) - Math.abs(a.revenue - a.filed.revenue))[0];
      return y ? `${y.label} drops to ${C.money(y.filed.revenue)}, when it was ${y.assumed ? 'almost certainly ' : ''}${C.money(y.revenue)}.`.replace('drops to', y.filed.revenue < y.revenue ? 'drops to' : 'rises to') : '';
    }

    function drawDetail() {
      const y = years[selected];
      const issues = data.findings.filter((f) => f.years.includes(y.fy));
      const kids = [el('h3', {}, y.label)];
      if (y.missing) kids.push(el('p', {}, 'This data has no accounts for this year, so there is no revenue or profit to show.'));
      else {
        const now = { revenue: value(y, 'revenue'), profit: value(y, 'profit') };
        kids.push(
          el('dl', {},
            el('div', {}, el('dt', {}, 'Revenue'), el('dd', {}, C.money(now.revenue))),
            el('div', {}, el('dt', {}, now.profit < 0 ? 'Loss' : 'Profit'), el('dd', {}, C.money(Math.abs(now.profit))))),
          S.kept(now) ? el('p', {}, `${S.kept(now)}.`) : null);
      }
      issues.forEach((f) => kids.push(el('p', {}, el('a', { href: `#${f.anchor}` }, f.title))));
      detail.replaceChildren(...kids.filter(Boolean));
    }

    data.findings.forEach((f, i) => { f.anchor = `problem-${i + 1}`; });
    update();

    return el('section', { class: 'band', id: 'chart', 'aria-labelledby': 'chart-title' }, el('div', { class: 'wrap' },
      el('div', { class: 'chart-head section-head' },
        el('div', {},
          el('h2', { id: 'chart-title' }, 'Revenue and profit'),
          reading),
        changed.length ? el('div', { class: 'switch', role: 'group', 'aria-label': 'Which numbers to show' }, modeButtons) : null),
      el('div', { class: 'chart-area' },
        el('div', { class: 'chart' },
          el('p', { class: 'chart-label' }, `Revenue, in ₹ ${revUnit[0]}`),
          el('p', { class: 'chart-label profit' }, `Profit, in ₹ ${proUnit[0]}`),
          el('div', { class: `columns${years.length > 14 ? ' many' : ''}` }, cols.map((c) => c.button)),
          el('div', { class: 'key small' },
            minPro < 0 ? el('span', {}, el('i', { class: 'loss' }), 'Loss') : null,
            anyAssumed ? assumedKey : null,
            cols.some((c) => c.issues.length) ? el('span', {}, el('i', { class: 'flag-key' }), 'A problem in that year’s filings') : null,
            years.length > 14 ? el('span', {}, 'Scroll sideways for earlier years') : null)),
        detail)));
  }

  // ---------- year by year ----------

  function eventItem(e) {
    const isReturn = e.form === 'Annual return';
    return el('li', { class: e.doubtful ? 'doubtful' : null },
      el('span', { class: 'date' }, isReturn ? 'Annual return' : C.showDate(e.when)),
      el('span', { class: 'what' }, S.eventText(e), e.doubtful ? el('span', { class: 'doubt' }, `Date in doubt: filed as ${C.showDate(e.date)}`) : null));
  }

  // The year's own numbers, shown large beside its story.
  function yearFigures(y) {
    if (y.missing) return el('p', { class: 'y-none' }, 'No accounts');
    return el('dl', { class: 'y-figs' },
      el('div', {}, el('dt', {}, 'Revenue'), el('dd', {}, C.money(y.revenue))),
      el('div', { class: y.profit < 0 ? 'loss' : null }, el('dt', {}, y.profit < 0 ? 'Loss' : 'Profit'), el('dd', {}, C.money(Math.abs(y.profit)))));
  }

  function yearByYear(data) {
    const first = data.years[0].fy;
    const last = data.years[data.years.length - 1].fy;
    const rows = data.years.map((y, i) => {
      const story = S.yearStory(data.years, i, data);
      const events = data.events.filter((e) => S.eventYear(e) === y.fy);
      const kind = y.missing ? 'missing' : y.profit < 0 ? 'loss' : y.assumed ? 'assumed' : null;
      return el('li', { class: kind },
        el('div', { class: 'when' }, el('p', { class: 'y-label' }, y.label), yearFigures(y)),
        el('div', { class: 'story' },
          el('h3', {}, story.title),
          el('p', { class: 'text' }, story.text),
          events.length ? el('ul', { class: 'events' }, events.map(eventItem)) : null));
    });
    const outside = data.events.filter((e) => { const fy = S.eventYear(e); return fy == null || fy < first || fy > last; });
    if (outside.length) {
      rows.push(el('li', { class: 'missing' }, el('div', { class: 'when' }, el('p', { class: 'y-label' }, 'Other filings')),
        el('div', { class: 'story' }, el('h3', {}, 'Outside the years above, or with no clear date'), el('ul', { class: 'events' }, outside.map(eventItem)))));
    }
    return el('section', { class: 'wrap section', id: 'years', 'aria-labelledby': 'years-title' },
      el('div', { class: 'section-head' },
        el('h2', { id: 'years-title' }, 'What happened, year by year'),
        el('p', { class: 'lead' }, 'Each year’s numbers, what they mean, and what was filed. Loans, shares and director changes sit in the year they were filed.')),
      ...limited(el('ol', { class: 'years' }), rows, 12, 'years'));
  }

  function otherEvents(data) {
    return el('section', { class: 'wrap section', id: 'years' },
      el('div', { class: 'section-head' }, el('h2', {}, 'What was filed')),
      data.events.length ? el('div', {}, ...limited(el('ul', { class: 'events plain' }), data.events.map(eventItem), 20, 'filings')) : el('p', { class: 'lead' }, 'Nothing in this file could be read.'));
  }

  // ---------- problems ----------

  const STATUS = {
    Fixed: 'The data itself shows the answer.',
    'Our reading': 'Very likely, but check the original.',
    'Left open': 'This data can’t settle it, so we say so.',
  };
  const slug = (status) => status.toLowerCase().replace(' ', '-');
  const tag = (status) => el('span', { class: `status ${slug(status)}` }, status);

  function problems(data) {
    // Each problem is one short row: status and title. Tap it for what the filings say and what we did.
    const items = data.findings.map((f, i) => el('li', { id: `problem-${i + 1}`, class: slug(f.status), 'data-status': f.status },
      el('details', { ontoggle: syncExpand },
        el('summary', {}, el('h3', {}, tag(f.status), el('span', { class: 'p-title' }, f.title))),
        el('div', { class: 'p-body' },
          el('div', { class: 'pair' },
            el('div', {}, el('h4', {}, 'What the filings say'), el('p', {}, f.found)),
            el('div', {}, el('h4', {}, 'What we did'), el('p', {}, f.did))),
          f.ids.length ? el('p', { class: 'ids' }, el('span', {}, 'Filings'), [...new Set(f.ids)].slice(0, 8).map((id) =>
            el('a', { href: '#filings', onclick: (e) => { e.preventDefault(); openFiling(id); } }, id))) : null))));
    const used = Object.keys(STATUS).filter((s) => data.findings.some((f) => f.status === s));
    const list = el('ol', { class: 'problems' });
    const [, more] = limited(list, items, 30, 'problems');

    // "Expand all" opens every visible row; it turns into "Collapse all" once they are open.
    const rows = () => items.filter((li) => !li.hidden).map((li) => li.querySelector('details'));
    const expand = el('button', { type: 'button', class: 'expand', 'aria-expanded': 'false', onclick: () => {
      const open = !rows().every((d) => d.open);
      rows().forEach((d) => { d.open = open; });
      syncExpand();
    } }, 'Expand all');
    function syncExpand() {
      const all = rows().length > 0 && rows().every((d) => d.open);
      expand.textContent = all ? 'Collapse all' : 'Expand all';
      expand.setAttribute('aria-expanded', String(all));
    }

    // The legend doubles as a filter: "show me only what is still open".
    let current = 'all';
    const options = [['all', 'All problems', items.length, 'Everything we found, most serious first.'],
      ...used.map((s) => [s, s, data.findings.filter((f) => f.status === s).length, STATUS[s]])];
    const buttons = options.map(([key, label, count, text]) => el('button', {
      type: 'button', class: `filter-btn ${key === 'all' ? 'all' : slug(key)}`, 'aria-pressed': String(key === current),
      onclick: () => {
        current = key;
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(options[i][0] === current)));
        if (more) more.remove();
        items.forEach((li) => { li.hidden = current !== 'all' && li.dataset.status !== current; });
        shown.textContent = current === 'all' ? '' : `Showing ${C.plural(items.filter((li) => !li.hidden).length, 'problem')} marked “${current}”.`;
        syncExpand();
      },
    }, el('span', { class: 'f-top' }, el('span', { class: 'f-label' }, label), el('span', { class: 'f-count' }, String(count))), el('span', { class: 'f-text' }, text)));
    const shown = el('p', { class: 'visually-hidden', 'aria-live': 'polite' });

    return el('section', { class: 'wrap section', id: 'problems', 'aria-labelledby': 'problems-title' },
      el('div', { class: 'problems-grid' },
        el('div', { class: 'problems-side' },
          el('div', { class: 'section-head' },
            el('h2', { id: 'problems-title' }, items.length ? `${C.plural(items.length, 'problem')} in the filings` : 'No problems found in these filings'),
            el('p', { class: 'lead' }, items.length ? 'What the filings say, and what we did about it. We never correct anything silently.' : 'Every filing could be read as it was written.')),
          items.length ? el('div', { class: 'filter', role: 'group', 'aria-label': 'Show problems by status' }, buttons) : null,
          shown),
        items.length ? el('div', { class: 'problems-main' }, uncertain(data),
          el('div', { class: 'list-head' }, el('p', {}, 'Tap a problem to see what the filings say and what we did.'), expand),
          list, more) : null));
  }

  // Everything we could not settle, in one place, before the full list.
  function uncertain(data) {
    const open = data.findings.map((f, i) => ({ f, i })).filter(({ f }) => f.status !== 'Fixed');
    if (!open.length) return el('div', { class: 'uncertain settled' }, el('h3', {}, 'Nothing remains uncertain'), el('p', {}, 'Every problem we found could be settled from the filings themselves.'));
    return el('div', { class: 'uncertain' },
      el('h3', {}, 'What remains uncertain'),
      el('p', {}, `The filings alone can’t settle ${open.length === 1 ? 'this' : `these ${open.length}`}. Check the originals before relying on ${open.length === 1 ? 'it' : 'them'}.`),
      el('ul', {}, open.map(({ f, i }) => el('li', {}, tag(f.status), el('a', { href: `#problem-${i + 1}` }, f.title)))));
  }

  function openProblem(id) {
    const li = document.getElementById(id);
    if (!li || !li.querySelector('details')) return;
    if (li.hidden) document.querySelector('.filter-btn.all')?.click(); // a filter was hiding it
    li.hidden = false;
    li.querySelector('details').open = true;
  }
  // Every link to a problem ("What to check first", the year panel, "What remains uncertain") opens it.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#problem-"]');
    if (a) openProblem(a.getAttribute('href').slice(1));
  });
  window.addEventListener('hashchange', () => { if (location.hash.startsWith('#problem-')) openProblem(location.hash.slice(1)); });
  // Printing shows every problem open.
  window.addEventListener('beforeprint', () => document.querySelectorAll('.problems details').forEach((d) => { d.open = true; }));

  // ---------- every filing ----------

  function rawText(raw) {
    const skip = ['id', 'form', 'filed', 'financial_year'];
    const show = (v) => (v !== null && typeof v === 'object' ? (Array.isArray(v) ? v.join(', ') : JSON.stringify(v)) : String(v));
    return Object.entries(raw).filter(([k]) => !skip.includes(k)).map(([k, v]) => `${k.replace(/_inr$/, ' (₹)').replace(/_/g, ' ')}: ${show(v)}`).join('; ') || 'Nothing else';
  }

  function filingsTable(data) {
    const rows = data.filings.map((f) => {
      const cells = [['Number', f.id], ['Form', f.form], ['Filed', f.rawDate == null ? 'No date' : String(f.rawDate)],
        ['For year', f.raw.financial_year == null ? 'Not given' : String(f.raw.financial_year)], ['Contents', rawText(f.raw)], ['How we used it', f.use]];
      return el('tr', { class: f.used ? null : 'unused', 'data-id': f.id }, cells.map(([label, text]) => el('td', { 'data-label': label }, el('span', {}, text))));
    });
    const body = el('tbody');
    const [, more] = limited(body, rows, 40, 'filings');
    const head = el('thead', {}, el('tr', {}, ['Number', 'Form', 'Filed', 'For year', 'Contents', 'How we used it'].map((h) => el('th', { scope: 'col' }, h))));
    return el('section', { class: 'wrap section filings', id: 'filings', 'aria-labelledby': 'filings-title' },
      el('div', { class: 'section-head' },
        el('h2', { id: 'filings-title' }, 'The original filings'),
        el('p', { class: 'lead' }, 'Exactly as they came, with mistakes left in, so you can check our work. Crossed-out rows were not used.')),
      el('details', {}, el('summary', {}, `See all ${C.plural(rows.length, 'filing')}`), el('div', { class: 'table-wrap' }, el('table', {}, head, body)), more));
  }

  function openFiling(id) {
    page.querySelector('.filings details').open = true;
    const rows = [...page.querySelectorAll('tr[data-id]')].filter((r) => r.dataset.id === id);
    rows.forEach((r) => {
      r.hidden = false;
      r.classList.remove('flash');
      void r.offsetWidth; // restarts the highlight
      r.classList.add('flash');
    });
    if (rows[0]) { rows[0].tabIndex = -1; rows[0].focus({ preventScroll: true }); rows[0].scrollIntoView({ block: 'center' }); }
  }

  // ---------- start ----------

  async function openFile(file) {
    if (!file) return;
    if (file.size > 5e6) {
      loadOther(' ', file.name);
      return showState('This file is too big', 'The page reads files up to 5 MB. Try a smaller one.');
    }
    loadOther(await file.text(), file.name);
  }
  document.getElementById('file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    openFile(file);
  });
  // Drag a file onto the drop area instead of picking it.
  const drop = document.getElementById('drop');
  ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('over')));
  drop.addEventListener('drop', (e) => { e.preventDefault(); openFile(e.dataTransfer.files[0]); });
  document.querySelectorAll('[data-sample]').forEach((b) =>
    b.addEventListener('click', () => loadOther(window.Samples[b.dataset.sample](), `a test file: ${b.textContent.toLowerCase()}`)));

  // ?sample=empty, notFilings, wrong or long opens a test file directly.
  const sample = new URLSearchParams(location.search).get('sample');
  if (sample && Object.hasOwn(window.Samples, sample)) loadOther(window.Samples[sample](), 'a test file');
  else loadHome();
})();
