/*
 * clean.js: turns the raw filings into data we can trust.
 *
 * No page code in here. It takes the raw JSON and returns:
 *   years     one entry per financial year, amounts always in rupees
 *   events    everything that is not accounts (loans, directors, shares…)
 *   findings  every problem we found, and what we did about it
 *   filings   the original list, each marked with how we used it
 */
(function (root) {
  const LAKH = 1e5;
  const CRORE = 1e7;
  const UNITS = { rupee: 1, rupees: 1, inr: 1, lakh: LAKH, lakhs: LAKH, crore: CRORE, crores: CRORE };
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // How many times bigger or smaller than BOTH neighbours a year must be
  // before we suspect the unit is wrong. Real companies rarely move 20x and back.
  const UNIT_JUMP = 20;
  // Days later than this company's own usual filing time before we mention it.
  const LATE_DAYS = 45;

  // ---------- small helpers ----------

  const isObject = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;
  const listWords = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
  const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

  function toNumber(v) {
    if (typeof v === 'number') return Number.isFinite(v) ? v : null;
    // Text is fine if the commas are in sensible places: 1,20,000 but not 1,20.5
    if (typeof v === 'string' && /^-?(\d+|\d{1,3}(,\d{2,3})*,\d{3})(\.\d+)?$/.test(v.trim())) {
      return Number(v.replace(/,/g, ''));
    }
    return null;
  }

  // Reads 2019-10-29 and 29/10/2019 (Indian order: day first). Returns ISO, or null.
  function toISODate(text) {
    if (typeof text !== 'string') return null;
    let m = text.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    let y, mo, d;
    if (m) [, y, mo, d] = m;
    else if ((m = text.trim().match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/))) [, d, mo, y] = m;
    else return null;
    const iso = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const date = new Date(iso + 'T00:00:00Z');
    // Catches dates that do not exist, such as 31 February.
    return !isNaN(date) && date.toISOString().slice(0, 10) === iso ? iso : null;
  }

  function showDate(iso) {
    if (!iso) return 'date unknown';
    const [y, m, d] = iso.split('-').map(Number);
    return `${d} ${MONTHS[m - 1]} ${y}`;
  }

  // A financial year is stored as its starting year: 2016 means 2016-17.
  const fyLabel = (start) => `${start}-${String((start + 1) % 100).padStart(2, '0')}`;
  function parseFY(text) {
    const m = typeof text === 'string' && text.trim().match(/^(\d{4})-(\d{2})$/);
    if (!m) return null;
    const start = Number(m[1]);
    return start >= 1900 && start <= 2100 && Number(m[2]) === (start + 1) % 100 ? start : null;
  }
  function fyOfDate(iso) {
    const [y, m] = iso.split('-').map(Number);
    return m >= 4 ? y : y - 1; // Indian financial year: April to March
  }

  function money(rupees) {
    const n = Math.abs(rupees);
    const sign = rupees < 0 ? '−' : '';
    const show = (v, dp) => Number(v.toFixed(dp)).toLocaleString('en-IN', { maximumFractionDigits: dp });
    if (n >= CRORE) return `${sign}₹${show(n / CRORE, 2)}\u00a0crore`;
    if (n >= LAKH) return `${sign}₹${show(n / LAKH, 2)}\u00a0lakh`;
    return `${sign}₹${show(n, 0)}`;
  }

  const idNumber = (id) => {
    const m = String(id).match(/(\d+)\s*$/);
    return m ? Number(m[1]) : null;
  };

  // ---------- main ----------

  function cleanFilings(raw) {
    if (!isObject(raw) || !Array.isArray(raw.filings)) {
      return { ok: false, reason: 'This file has no “filings” list, so there is nothing to read.' };
    }
    const company = typeof raw.company === 'string' && raw.company.trim() ? raw.company.trim() : 'Unnamed company';
    const findings = [];
    const add = (f) => findings.push({ years: [], ids: [], ...f });

    // 1. Read every entry. `use` says how it ends up being used.
    const filings = raw.filings.map((entry, i) => {
      const r = isObject(entry) ? entry : {};
      return {
        raw: r,
        row: i,
        id: r.id == null ? `Entry ${i + 1}` : String(r.id),
        form: typeof r.form === 'string' && r.form.trim() ? r.form.trim() : 'Unknown form',
        rawDate: r.filed,
        date: toISODate(r.filed),
        fy: parseFY(r.financial_year),
        use: 'Used',
        used: true,
      };
    });
    const drop = (f, why) => { f.used = false; f.use = why; };

    findDuplicates(filings, add, drop);
    checkDates(filings, add);
    checkOrder(filings, add);
    checkAmounts(filings, add);

    const accounts = readAccounts(filings, add, drop);
    const years = buildYears(accounts, add, drop);
    fixWrongUnit(years, add);
    findMissingAccounts(years, add);
    findMissingReturns(filings, years, add);
    findLateAccounts(filings, years, add);

    const events = filings
      .filter((f) => f.used && f.form !== 'Accounts')
      .map((f) => ({ ...f, source: f, doubtful: false, when: f.date }));
    checkLoans(events, filings, add);
    events.sort((a, b) => String(a.when).localeCompare(String(b.when)));

    findings.sort((a, b) => a.rank - b.rank);
    return { ok: true, company, note: raw.note, years, events, findings, filings };
  }

  // ---------- one function per problem ----------

  // Same ID and same contents once the dates are written the same way.
  function findDuplicates(filings, add, drop) {
    const seen = new Map();
    for (const f of filings) {
      const { filed, ...rest } = f.raw;
      if (f.raw.id == null) continue;
      const key = JSON.stringify([f.id, f.date || filed, Object.entries(rest).sort()]);
      if (!seen.has(key)) { seen.set(key, f); continue; }
      const first = seen.get(key);
      drop(f, 'Not used: duplicate');
      const twoFormats = first.rawDate !== f.rawDate
        ? ` The only difference is how the date is written: ${first.rawDate} and ${f.rawDate}.` : '';
      add({
        rank: 60, status: 'Fixed', years: f.fy ? [f.fy] : [], ids: [f.id],
        title: f.fy ? `The ${fyLabel(f.fy)} ${f.form.toLowerCase()} are listed twice` : `${f.id} is listed twice`,
        found: `Filing ${f.id} appears two times with the same contents.${twoFormats}`,
        did: 'Counted it once.',
      });
    }
    // Same ID but different contents: we cannot tell which is right, so say so.
    const byId = new Map();
    for (const f of filings.filter((x) => x.used && x.raw.id != null)) {
      if (byId.has(f.id)) {
        add({
          rank: 35, status: 'Left open', ids: [f.id], title: `Two different filings share the number ${f.id}`,
          found: 'The same filing number is used for entries that say different things.',
          did: 'Kept both. Check the originals to see which number is wrong.',
        });
      }
      byId.set(f.id, f);
    }
  }

  function checkDates(filings, add) {
    const bad = filings.filter((f) => f.used && !f.date);
    if (bad.length) {
      add({
        rank: 32, status: 'Left open', ids: bad.map((f) => f.id),
        title: `${plural(bad.length, 'filing has', 'filings have')} a date we can’t read`,
        found: `For example, ${bad[0].id} says “${bad[0].rawDate == null ? 'nothing' : bad[0].rawDate}”.`,
        did: 'Kept the filing in the list, but did not place it in a year by its date.',
      });
    }
  }

  // Filing numbers and dates should rise together. When they don't, the list
  // is out of order or a date is wrong.
  function checkOrder(filings, add) {
    const dated = filings.filter((f) => f.used && f.date);
    const late = dated.filter((f, i) => dated.slice(0, i).some((g) => g.date > f.date));
    if (!late.length) return;
    add({
      rank: 70, status: 'Fixed', ids: late.map((f) => f.id),
      title: 'The list is not in date order',
      found: `${plural(late.length, 'filing comes', 'filings come')} after a filing with a later date.`,
      did: 'Sorted everything by date before telling the story.',
    });
  }

  // Loans, capital and money raised must be real, positive amounts.
  function checkAmounts(filings, add) {
    const keys = ['capital_inr', 'raised_inr', 'amount_inr'];
    const bad = filings.filter((f) => f.used && keys.some((k) => f.raw[k] != null && !(toNumber(f.raw[k]) > 0)));
    if (!bad.length) return;
    const key = keys.find((k) => bad[0].raw[k] != null);
    add({
      rank: 33, status: 'Left open', ids: bad.map((f) => f.id),
      title: `${plural(bad.length, 'filing has', 'filings have')} an amount that can’t be right`,
      found: `For example, ${bad[0].id} (${bad[0].form.toLowerCase()}) says “${bad[0].raw[key]}”.`,
      did: 'Kept the filing, but left the amount out of the story and the totals.',
    });
  }

  // Turns each Accounts filing into rupees.
  function readAccounts(filings, add, drop) {
    const accounts = [];
    const unreadable = [];
    const units = new Set();
    for (const f of filings.filter((x) => x.used && x.form === 'Accounts')) {
      const unit = String(f.raw.unit || '').trim().toLowerCase();
      const revenue = toNumber(f.raw.revenue);
      const profit = toNumber(f.raw.profit);
      const why = f.fy == null ? 'the financial year is missing or wrong'
        : !UNITS[unit] ? `the unit is “${f.raw.unit == null ? 'missing' : f.raw.unit}”`
        : revenue == null || revenue < 0 ? 'the revenue is not a usable number'
        : profit == null ? 'the profit is not a usable number' : null;
      if (why) { drop(f, 'Not used: can’t be read'); unreadable.push({ f, why }); continue; }
      units.add(UNITS[unit]);
      accounts.push({ source: f, fy: f.fy, unit, rawRevenue: revenue, rawProfit: profit,
        revenue: revenue * UNITS[unit], profit: profit * UNITS[unit] });
    }
    if (unreadable.length) {
      const { f, why } = unreadable[0];
      add({
        rank: 5, status: 'Left open', ids: unreadable.map((u) => u.f.id),
        years: unreadable.map((u) => u.f.fy).filter((y) => y != null),
        title: `${plural(unreadable.length, 'set')} of accounts can’t be read`,
        found: `In ${f.id}, ${why}.${unreadable.length > 1 ? ` ${plural(unreadable.length - 1, 'more has a problem', 'more have problems')} like this.` : ''}`,
        did: 'Left these out of the charts instead of guessing.',
      });
    }
    if (units.size > 1) {
      const names = [[1, 'rupees'], [LAKH, 'lakhs'], [CRORE, 'crores']].filter(([u]) => units.has(u)).map(([, n]) => n);
      add({
        rank: 50, status: 'Fixed', title: `Amounts are written in ${listWords(names)}`,
        found: 'Different years use different units, so the raw numbers can’t be compared with each other.',
        did: 'Converted every year to rupees first, then showed them all the same way.',
        ids: accounts.filter((a) => UNITS[a.unit] !== LAKH).map((a) => a.source.id),
      });
    }
    return accounts;
  }

  // One entry per year. If accounts were filed twice, the later or revised one wins.
  function buildYears(accounts, add, drop) {
    if (!accounts.length) return [];
    const starts = accounts.map((a) => a.fy);
    const years = [];
    for (let fy = Math.min(...starts); fy <= Math.max(...starts); fy++) {
      const versions = accounts.filter((a) => a.fy === fy);
      if (!versions.length) { years.push({ fy, label: fyLabel(fy), missing: true }); continue; }
      const isRevised = (a) => /revis/i.test(a.source.raw.note || '');
      versions.sort((a, b) => isRevised(a) - isRevised(b) || String(a.source.date).localeCompare(String(b.source.date)));
      const chosen = versions[versions.length - 1];
      const first = versions[0];
      if (versions.length > 1) {
        versions.slice(0, -1).forEach((v) => drop(v.source, `Not used: replaced by ${chosen.source.id}`));
        add({
          rank: 40, status: 'Fixed', years: [fy], ids: versions.map((v) => v.source.id),
          title: `The ${fyLabel(fy)} accounts were filed, then changed`,
          found: `The first version (${first.source.id}) shows revenue of ${money(first.revenue)} and profit of ${money(first.profit)}. `
            + `The later one (${chosen.source.id}) shows ${money(chosen.revenue)} and ${money(chosen.profit)}.`,
          did: `Used the ${isRevised(chosen) ? 'revised' : 'later'} version.`,
        });
      }
      years.push({
        fy, label: fyLabel(fy), missing: false, revenue: chosen.revenue, profit: chosen.profit,
        source: chosen.source, unit: chosen.unit, rawRevenue: chosen.rawRevenue, rawProfit: chosen.rawProfit,
        filed: { revenue: first.revenue, profit: first.profit }, // what you'd see with no cleaning
      });
    }
    return years;
  }

  // A year far out of line with the years on BOTH sides, that fits once
  // read in another unit, almost certainly has the wrong unit written on it.
  function fixWrongUnit(years, add) {
    const known = years.filter((y) => !y.missing && y.revenue > 0);
    const original = known.map((y) => y.revenue);
    known.forEach((y, i) => {
      if (i === 0 || i === known.length - 1) return;
      const [before, after] = [original[i - 1], original[i + 1]];
      const tooSmall = y.revenue * UNIT_JUMP < Math.min(before, after);
      const tooBig = y.revenue > UNIT_JUMP * Math.max(before, after);
      if (!tooSmall && !tooBig) return;

      const middle = Math.sqrt(before * after);
      const distance = (v) => Math.abs(Math.log(v / middle));
      const options = [['rupees', 1], ['lakhs', LAKH], ['crores', CRORE]]
        .map(([name, size]) => ({ name, size, revenue: y.rawRevenue * size }))
        .sort((a, b) => distance(a.revenue) - distance(b.revenue));
      const best = options[0];
      const [lower, upper] = [known[i - 1], known[i + 1]];
      const asWritten = money(y.revenue);
      if (distance(best.revenue) > Math.log(3)) {
        add({
          rank: 11, status: 'Left open', years: [y.fy], ids: [y.source.id],
          title: `${y.label} revenue looks wrong`,
          found: `It says ${asWritten}, far from ${money(lower.revenue)} the year before and ${money(upper.revenue)} the year after.`,
          did: 'No other unit makes it fit, so it is shown as filed. Check the original.',
        });
        return;
      }
      y.revenue = best.revenue;
      y.profit = y.rawProfit * best.size;
      y.assumed = true;
      y.source.use = `Used, read as ${best.name}`;
      add({
        rank: 10, status: 'Our reading', years: [y.fy], ids: [y.source.id],
        title: `The ${y.label} accounts say ${y.unit}, but must mean ${best.name}`,
        found: `As written, revenue was ${asWritten}. The year before it was ${money(lower.revenue)}, and the year after ${money(upper.revenue)}.`,
        did: `Read it as ${money(y.revenue)}, which fits both years. Its bars are striped because this is our reading. Check the original before relying on it.`,
      });
    });
  }

  function findMissingAccounts(years, add) {
    const gaps = years.filter((y) => y.missing);
    if (!gaps.length) return;
    const labels = gaps.map((y) => y.label);
    add({
      rank: 20, status: 'Left open', years: gaps.map((y) => y.fy),
      title: labels.length > 3 ? `${labels.length} years have no accounts` : `There are no accounts for ${listWords(labels)}`,
      found: 'The years on either side are here, but this data has no revenue or profit in between.',
      did: 'Left a gap in the charts. We did not estimate a number.',
    });
  }

  function findMissingReturns(filings, years, add) {
    const have = new Set(filings.filter((f) => f.used && f.form === 'Annual return').map((f) => f.fy));
    const gaps = years.filter((y) => !have.has(y.fy));
    if (!gaps.length) return;
    add({
      rank: 45, status: 'Left open', years: [],
      title: `Annual returns are missing for ${gaps.length} of ${years.length} years`,
      found: gaps.length > 8 ? 'Most years have no annual return in this data.' : `There is none for ${listWords(gaps.map((y) => y.label))}.`,
      did: 'Showed the number of shareholders only for years that have a return. They may exist and just not be in this file.',
    });
  }

  // Compared with this company's own habit, not with the legal due date.
  function findLateAccounts(filings, years, add) {
    const timed = years.filter((y) => !y.missing && y.source.date)
      .map((y) => ({ y, days: daysBetween(`${y.fy + 1}-03-31`, y.source.date), revised: /revis/i.test(y.source.raw.note || '') }))
      .filter((t) => !t.revised);
    if (timed.length < 3) return;
    const usual = timed.map((t) => t.days).sort((a, b) => a - b)[Math.floor(timed.length / 2)];
    for (const { y, days } of timed.filter((t) => t.days > usual + LATE_DAYS)) {
      const n = idNumber(y.source.id);
      const wrongSide = filings.filter((f) => f.used && f.date && n != null && idNumber(f.id) > n && f.date < y.source.date
        && Math.abs(daysBetween(f.date, y.source.date)) < 120);
      add({
        rank: 46, status: 'Left open', years: [y.fy], ids: [y.source.id],
        title: `The ${y.label} accounts came later than usual`,
        found: `They are dated ${showDate(y.source.date)}, about ${Math.round((days - usual) / 7)} weeks later than this company normally files.`
          + (wrongSide.length ? ` The next filing numbers have earlier dates, so the date itself could also be wrong.` : ''),
        did: 'Kept the date as filed.' + (y.fy === 2019 ? ' Deadlines were extended that year because of Covid, so we don’t call it a missed deadline.' : ''),
      });
    }
  }

  // A loan can't be repaid before it was taken. Filing numbers rise with time,
  // so the neighbours of the odd filing tell us when it was probably filed.
  function checkLoans(events, filings, add) {
    const same = (a, b) => a.raw.lender === b.raw.lender && toNumber(a.raw.amount_inr) === toNumber(b.raw.amount_inr);
    for (const paid of events.filter((e) => e.form === 'Loan repaid' && e.date)) {
      const loans = events.filter((e) => e.form === 'Loan registered' && e.date && same(e, paid));
      if (!loans.length || loans.some((l) => l.date <= paid.date)) continue;
      const loan = loans[0];
      paid.doubtful = true;

      const n = idNumber(paid.id);
      const others = filings.filter((f) => f.used && f.date && f.id !== paid.id && idNumber(f.id) != null);
      const before = others.filter((f) => idNumber(f.id) < n).sort((a, b) => idNumber(b.id) - idNumber(a.id))[0];
      const after = others.filter((f) => idNumber(f.id) > n).sort((a, b) => idNumber(a.id) - idNumber(b.id))[0];
      const guesses = [];
      if (n != null && before && after) {
        for (let y = Number(before.date.slice(0, 4)); y <= Number(after.date.slice(0, 4)); y++) {
          const d = toISODate(y + paid.date.slice(4));
          if (d && d >= before.date && d <= after.date && d > loan.date) guesses.push(d);
        }
      }
      const likely = guesses.length === 1 ? guesses[0] : null;
      paid.when = likely || loan.date;
      paid.source.use = likely ? `Used, date read as ${showDate(likely)}` : 'Used, date in doubt';
      add({
        rank: 30, status: likely ? 'Our reading' : 'Left open', years: [fyOfDate(paid.when)], ids: [loan.id, paid.id],
        title: 'A loan was repaid before it was taken',
        found: `${paid.id} says ${paid.raw.lender || 'the lender'} was repaid on ${showDate(paid.date)}, but the same loan was only registered on ${showDate(loan.date)}.`
          + (likely ? ` Its filing number falls between ${before.id} (${showDate(before.date)}) and ${after.id} (${showDate(after.date)}).` : ''),
        did: likely
          ? `Placed it at ${showDate(likely)}, the only year that fits the filing numbers. Check the original before relying on it.`
          : 'Kept both filings and marked the repayment date as doubtful.',
      });
    }
  }

  const api = { cleanFilings, toISODate, showDate, parseFY, fyLabel, fyOfDate, money, toNumber, plural, listWords, LAKH, CRORE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Clean = api;
})(typeof window === 'undefined' ? globalThis : window);
