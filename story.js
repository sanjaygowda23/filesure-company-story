/*
 * story.js: turns the cleaned data into plain sentences.
 * Every sentence is built from the data, so it works for any company.
 */
(function (root) {
  const C = typeof module !== 'undefined' && module.exports ? require('./clean.js') : root.Clean;
  const { money, plural, listWords, toNumber, showDate, fyOfDate, fyLabel } = C;

  const pct = (now, before) => Math.round((now / before - 1) * 100);
  const names = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
  const amount = (v) => (!(toNumber(v) > 0) ? 'an unknown amount' : money(toNumber(v)));

  // The big sentence at the top.
  function headline(years) {
    const known = years.filter((y) => !y.missing);
    if (!known.length) return 'There are filings, but no accounts we can read';
    const [first, last] = [known[0], known[known.length - 1]];
    if (first === last) return `Revenue was ${money(last.revenue)} in ${last.label}`;
    const verb = last.revenue > first.revenue ? 'grew' : last.revenue < first.revenue ? 'fell' : 'went';
    // Name the years instead of counting them: the first year may be a part-year.
    // \u2060 (word joiner) stops a phone breaking "2016-17" at the hyphen.
    const keep = (label) => label.replace('-', '\u2060-\u2060');
    return `Revenue ${verb} from ${money(first.revenue)} in ${keep(first.label)} to ${money(last.revenue)} in ${keep(last.label)}`;
  }

  // Two or three sentences under it.
  function summary(data) {
    const out = [];
    const known = data.years.filter((y) => !y.missing);
    const losses = known.filter((y) => y.profit < 0);
    if (known.length > 1) {
      if (!losses.length) out.push(`It made a profit in every year we have accounts for.`);
      else if (losses.length === known.length) out.push('It made a loss in every year we have accounts for.');
      else if (losses.length <= 3) out.push(`It lost money in ${listWords(losses.map((y) => y.label))}, and made a profit in the other ${known.length - losses.length === 1 ? 'year' : `${known.length - losses.length} years`} we have accounts for.`);
      else out.push(`It lost money in ${losses.length} of the ${known.length} years we have accounts for.`);
    }
    const sum = (form, key) => data.events.filter((e) => e.form === form).reduce((t, e) => t + Math.max(0, toNumber(e.raw[key]) || 0), 0);
    const count = (form) => data.events.filter((e) => e.form === form).length;
    const steps = [];
    if (sum('Share allotment', 'raised_inr')) steps.push(`raised ${money(sum('Share allotment', 'raised_inr'))} by issuing shares`);
    if (sum('Loan registered', 'amount_inr')) steps.push(`borrowed ${money(sum('Loan registered', 'amount_inr'))}`);
    if (count('Director left') === 1 && count('Director joined') === 1) steps.push('replaced a director');
    else if (count('Director left') + count('Director joined')) steps.push('changed its board');
    if (steps.length) out.push(`Along the way it ${listWords(steps)}.`);
    return out.join(' ');
  }

  // "Kept ₹9 of every ₹100", easier than "9.1% net margin".
  function kept(y) {
    if (!y.revenue) return null;
    const n = Math.abs((y.profit / y.revenue) * 100);
    const r = n < 1 ? n.toFixed(1) : Math.round(n);
    return y.profit >= 0 ? `Kept ₹${r} of every ₹100 it earned` : `Lost ₹${r} for every ₹100 it earned`;
  }

  // Title and one line for each year.
  function yearStory(years, i, data) {
    const y = years[i];
    if (y.missing) return { title: 'No accounts in this data', text: 'We can’t say how the business did this year.' };
    const known = years.filter((k) => !k.missing);
    const at = known.indexOf(y);
    const prev = known[at - 1];
    const result = y.profit < 0 ? `a loss of ${money(-y.profit)}` : `a profit of ${money(y.profit)}`;
    if (!prev) {
      const start = data.events.find((e) => e.form === 'Incorporation' && e.date);
      const partial = start && fyOfDate(start.date) === y.fy;
      return {
        title: partial ? (y.profit < 0 ? 'A small start, with a loss' : 'A first year in profit') : 'The first year in this data',
        text: `Revenue was ${money(y.revenue)}, with ${result}.` + (partial ? ` The company was set up on ${showDate(start.date)}, so this is not a full year.` : ''),
      };
    }
    const change = prev.revenue ? pct(y.revenue, prev.revenue) : null;
    const gap = y.fy - prev.fy;
    const since = gap === 1 ? '' : ` compared with ${prev.label}`;
    const move = change === null ? `Revenue was ${money(y.revenue)}`
      : change === 0 ? `Revenue stayed at about ${money(y.revenue)}`
      : change >= 200 ? `Revenue grew to ${(y.revenue / prev.revenue).toFixed(1)} times the ${gap === 1 ? 'year before' : prev.label + ' figure'}, reaching ${money(y.revenue)}`
      : `Revenue ${change > 0 ? 'rose' : 'fell'} ${Math.abs(change).toLocaleString('en-IN')}% to ${money(y.revenue)}${since}`;
    const before = known.slice(0, at);
    let title;
    if (y.profit < 0 && prev.profit >= 0) title = change < 0 ? 'Revenue slipped, and it made a loss' : 'Revenue held up, but it made a loss';
    else if (y.profit < 0) title = 'Another year of losses';
    else if (prev.profit < 0) title = before.some((k) => k.profit >= 0) ? 'Back in profit' : 'Its first profit';
    else if (change >= 100) title = 'Revenue more than doubled';
    else if (y.revenue > Math.max(...before.map((k) => k.revenue)) && y.profit > Math.max(...before.map((k) => k.profit))) {
      // Don't repeat the same title two years running.
      const lastWasRecord = /record/i.test(yearStory(years, years.indexOf(prev), data).title);
      title = at === known.length - 1 ? 'Its best year so far' : lastWasRecord ? 'Another record year' : 'Growing, with record profit';
    } else title = change >= 0 ? 'Revenue grew' : 'Revenue fell';
    if (y.assumed) title += ', on our reading';
    return { title, text: `${move}, with ${result}.${y.assumed ? ' This rests on our reading of the unit, so check the original.' : ''}` };
  }

  // One line for each event.
  function eventText(e) {
    const r = e.raw;
    switch (e.form) {
      case 'Incorporation': {
        const d = names(r.directors);
        return `Company set up${toNumber(r.capital_inr) > 0 ? ` with ${amount(r.capital_inr)} of capital` : ''}${d.length ? ` by ${listWords(d)}` : ''}`;
      }
      case 'Share allotment': {
        const [shares, raised] = [toNumber(r.shares), toNumber(r.raised_inr)];
        return `Raised ${amount(r.raised_inr)}${shares ? ` by issuing ${shares.toLocaleString('en-IN')} shares` : ''}${shares && raised ? `, at ${money(raised / shares)} each` : ''}`;
      }
      case 'Loan registered': return `Took a loan of ${amount(r.amount_inr)} from ${r.lender || 'an unnamed lender'}`;
      case 'Loan repaid': return `Repaid ${amount(r.amount_inr)} to ${r.lender || 'an unnamed lender'}`;
      case 'Director left': return `${r.name || 'A director'} left the board`;
      case 'Director joined': return `${r.name || 'A director'} joined the board`;
      case 'Annual return': return toNumber(r.shareholders) == null ? 'Annual return filed' : `Had ${plural(toNumber(r.shareholders), 'shareholder')}`;
      default: return e.form === 'Unknown form' ? 'A filing with no form name' : `${e.form} filed`;
    }
  }

  // An annual return belongs to the year it reports on, everything else to its date.
  const eventYear = (e) => (e.form === 'Annual return' && e.fy != null ? e.fy : e.when ? fyOfDate(e.when) : null);

  // The short list beside the headline.
  function facts(data) {
    const out = [];
    const board = [];
    for (const e of data.events) {
      if (e.form === 'Incorporation') board.push(...names(e.raw.directors));
      if (e.form === 'Director joined' && e.raw.name) board.push(e.raw.name);
      if (e.form === 'Director left' && board.includes(e.raw.name)) board.splice(board.indexOf(e.raw.name), 1);
    }
    const start = data.events.find((e) => e.form === 'Incorporation' && e.date);
    if (start) out.push(['Set up', showDate(start.date)]);
    if (board.length) out.push(['Directors now', board.length > 4 ? `${board.slice(0, 3).join(', ')} and ${board.length - 3} more` : listWords(board)]);
    const ret = data.events.filter((e) => e.form === 'Annual return' && e.fy != null && toNumber(e.raw.shareholders) != null).sort((a, b) => a.fy - b.fy).pop();
    if (ret) out.push(['Shareholders', `${ret.raw.shareholders}, as of ${fyLabel(ret.fy)}`]);
    const total = (form) => data.events.filter((e) => e.form === form).reduce((t, e) => t + Math.max(0, toNumber(e.raw.amount_inr) || 0), 0);
    if (total('Loan registered')) {
      const left = total('Loan registered') - total('Loan repaid');
      const doubt = data.events.some((e) => e.form === 'Loan repaid' && e.doubtful);
      out.push(['Loans', left > 0 ? `${money(left)} not yet repaid` : `${money(total('Loan registered'))}, repaid${doubt ? ' (date in doubt)' : ''}`]);
    }
    return out;
  }

  const api = { headline, summary, kept, yearStory, eventText, eventYear, facts };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Story = api;
})(typeof window === 'undefined' ? globalThis : window);
