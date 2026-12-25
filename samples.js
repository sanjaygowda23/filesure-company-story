/* samples.js: test files for the "Try another file" section. */
window.Samples = {
  empty: () => JSON.stringify({ company: 'Khali Dabba Private Limited', filings: [] }),
  notFilings: () => 'Dear sir, please find attached the balance sheet.',
  wrong: () => JSON.stringify({
    company: 'Gadbad Traders Private Limited',
    filings: [
      { id: 'W1', form: 'Incorporation', filed: '2018-02-31', directors: 'Ravi', capital_inr: 'one lakh' },
      { id: 'W2', form: 'Accounts', filed: '2019-10-20', financial_year: '2018-19', unit: 'lakhs', revenue: '120.5', profit: 6 },
      { id: 'W3', form: 'Accounts', filed: '2020-10-22', financial_year: '2019-20', unit: 'dozens', revenue: 90, profit: 2 },
      { id: 'W4', form: 'Accounts', filed: 'last Tuesday', financial_year: '2020-21', unit: 'lakhs', revenue: 'n/a', profit: 3 },
      { id: 'W5', form: 'Accounts', filed: '2022-10-19', financial_year: '2021-22', unit: 'lakhs', revenue: 140, profit: -8 },
      null,
      { form: 'Director joined', filed: '05/06/2022' },
      { id: 'W5', form: 'Loan registered', filed: '2022-11-01', amount_inr: -5 },
    ],
  }),
  long: () => {
    const filings = [];
    let n = 1000;
    const add = (form, filed, more) => filings.push({ id: `L${n++}`, form, filed, financial_year: null, ...more });
    add('Incorporation', '1984-05-02', { directors: ['Venkatanarasimharajuvaripeta Subrahmanyam Lakshminarayanan', 'Meenakshi Sundaram'], capital_inr: 100000 });
    for (let y = 1984; y < 2025; y++) {
      const revenue = Number((12 * Math.pow(1.17, y - 1984) * (1 + 0.25 * Math.sin(y))).toFixed(1));
      const fy = `${y}-${String((y + 1) % 100).padStart(2, '0')}`;
      for (let k = 0; k < 4; k++) add('Share allotment', `${y}-0${5 + k}-11`, { shares: 1000 + k, raised_inr: 250000 });
      add('Accounts', `${y + 1}-10-28`, { financial_year: fy, unit: 'lakhs', revenue, profit: Number((revenue * 0.09 * Math.cos(y * 1.3)).toFixed(1)) });
      add('Annual return', `${y + 1}-11-26`, { financial_year: fy, shareholders: 2 + y - 1984 });
    }
    return JSON.stringify({ company: 'Shree Venkateshwara Lakshminarasimha International Agricultural Machinery Spare Parts Manufacturing and Export Trading Company (Coimbatore) Private Limited', filings });
  },
};
