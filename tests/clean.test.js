// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { cleanFilings, toISODate, parseFY, money, toNumber } = require('../clean.js');
const Story = require('../story.js');

const raw = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/filings.json'), 'utf8'));
const data = cleanFilings(raw);
const year = (label) => data.years.find((y) => y.label === label);
const lakh = (rupees) => Math.round(rupees / 1e4) / 10;
const finding = (words) => data.findings.find((f) => f.title.includes(words));

test('every year ends up in the same unit', () => {
  assert.deepEqual(data.years.map((y) => (y.missing ? null : lakh(y.revenue))), [18.4, 96.4, 214.7, 198.3, null, 412.9, 638, 891, 1124.6]);
  assert.deepEqual(data.years.map((y) => (y.missing ? null : lakh(y.profit))), [-3.1, 4.1, 18.2, -22.6, null, 29.8, 54, 77, 102.3]);
});
test('the repeated 2018-19 accounts count once', () => {
  assert.ok(finding('listed twice'));
  assert.equal(data.filings.filter((f) => f.id === 'S1081' && f.used).length, 1);
});
test('the revised 2021-22 accounts replace the first version', () => {
  assert.equal(year('2021-22').source.id, 'S1171');
});
test('2023-24 is read as crores and marked as our reading', () => {
  assert.ok(year('2023-24').assumed);
  assert.equal(finding('must mean crores').status, 'Our reading');
});
test('the missing year stays empty', () => {
  assert.ok(year('2020-21').missing);
  assert.ok(finding('no accounts for 2020-21'));
});
test('the loan repayment is moved to the date its filing number suggests', () => {
  const paid = data.events.find((e) => e.form === 'Loan repaid');
  assert.ok(paid.doubtful);
  assert.equal(paid.when, '2023-06-30');
});
test('other gaps are reported', () => {
  assert.ok(finding('missing for 6 of 9 years'));
  assert.ok(finding('2019-20 accounts came later'));
  assert.ok(finding('not in date order'));
  assert.equal(data.findings.length, 9);
});
test('real growth is not mistaken for a wrong unit', () => {
  const acc = (fy, revenue) => ({ id: fy, form: 'Accounts', filed: '2020-01-01', financial_year: fy, unit: 'lakhs', revenue, profit: 1 });
  const d = cleanFilings({ filings: [acc('2016-17', 1), acc('2017-18', 40), acc('2018-19', 900)] });
  assert.ok(d.years.every((y) => !y.assumed));
});
test('dates, years and money', () => {
  assert.equal(toISODate('29/10/2019'), '2019-10-29');
  assert.equal(toISODate('2018-02-31'), null);
  assert.equal(parseFY('1999-00'), 1999);
  assert.equal(parseFY('2016-18'), null);
  assert.equal(money(112460000), '₹11.25\u00a0crore');
  assert.equal(money(-310000), '−₹3.1\u00a0lakh');
});
test('numbers written as text, and amounts that make no sense', () => {
  assert.equal(toNumber('1,20,000'), 120000);
  assert.equal(toNumber('1,20.5'), null);
  const d = cleanFilings({ filings: [{ id: 'A1', form: 'Loan registered', filed: '2020-01-01', amount_inr: -5 }] });
  assert.ok(d.findings.some((f) => f.title.includes('can’t be right')));
  assert.ok(!Story.eventText(d.events[0]).includes('-5'));
});
test('bad input never throws', () => {
  for (const bad of [null, 5, 'x', [], {}, { filings: 'no' }]) assert.equal(cleanFilings(bad).ok, false);
  const d = cleanFilings({ filings: [null, 3, {}, { form: 'Accounts' }] });
  assert.ok(d.ok);
  Story.headline(d.years); Story.summary(d); Story.facts(d); d.events.forEach(Story.eventText);
});
test('the headline names its years, and titles don’t repeat', () => {
  assert.equal(Story.headline(data.years), 'Revenue grew from ₹18.4\u00a0lakh in 2016\u2060-\u206017 to ₹11.25\u00a0crore in 2024\u2060-\u206025');
  const titles = data.years.map((y, i) => Story.yearStory(data.years, i, data).title);
  titles.slice(1).forEach((t, i) => assert.notEqual(t, titles[i]));
  assert.equal(titles[7], 'Another record year, on our reading');
});
