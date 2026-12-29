export type AmortizationRow = {
  month: number;
  date: string;
  opening: number;
  payment: number;
  scheduled: number;
  extra: number;
  interest: number;
  principal: number;
  balance: number;
};

export type AmortizationSchedule = {
  monthlyPayment: number;
  rows: AmortizationRow[];
  totalPaid: number;
  totalInterest: number;
  totalExtra: number;
};

/** All returned monetary values are integer cents. */
export function calculateAmortization(
  amount: number,
  annualRatePct: number,
  months: number,
  extraMonthly = 0,
  firstPayment = "",
): AmortizationSchedule {
  if (
    !Number.isFinite(amount) || amount < 0.01 || amount > 1_000_000_000 ||
    !Number.isFinite(annualRatePct) || annualRatePct < 0 || annualRatePct > 100 ||
    !Number.isInteger(months) || months < 1 || months > 600 ||
    !Number.isFinite(extraMonthly) || extraMonthly < 0 || extraMonthly > 1_000_000_000
  ) {
    throw new Error("Invalid loan inputs");
  }
  const initial = Math.round(amount * 100);
  const r = annualRatePct / 100 / 12;
  const raw = r === 0 ? initial / months : (initial * r) / -Math.expm1(-months * Math.log1p(r));
  const monthlyPayment = Math.min(initial + Math.round(initial * r), Math.round(raw));
  const extraCents = Math.round(extraMonthly * 100);

  const start = /^(\d{4})-(\d{2})$/.exec(firstPayment);
  let balance = initial;
  const rows: AmortizationRow[] = [];
  let totalPaid = 0, totalInterest = 0, totalExtra = 0;

  for (let k = 1; k <= months && balance > 0; k++) {
    const opening = balance;
    const interest = Math.round(opening * r + 1e-7);
    const due = opening + interest;
    let scheduled: number;
    let extra: number;
    if (k === months || due <= monthlyPayment) {
      scheduled = due;
      extra = 0;
    } else {
      scheduled = monthlyPayment;
      extra = Math.min(extraCents, due - scheduled);
    }
    const payment = scheduled + extra;
    const principal = payment - interest;
    balance = due - payment;
    let date = "";
    if (start) {
      const index = Number(start[1]) * 12 + Number(start[2]) - 1 + k - 1;
      const year = Math.floor(index / 12);
      const month = (index % 12) + 1;
      date = String(year).padStart(4, "0") + "-" + String(month).padStart(2, "0");
    }
    rows.push({ month: k, date, opening, payment, scheduled, extra, interest, principal, balance });
    totalPaid += payment;
    totalInterest += interest;
    totalExtra += extra;
  }
  return { monthlyPayment, rows, totalPaid, totalInterest, totalExtra };
}

export function formatCents(cents: number): string {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export type AnnualRow = {
  year: number;
  opening: number;
  payment: number;
  extra: number;
  interest: number;
  principal: number;
  balance: number;
};

export function annualSummary(rows: AmortizationRow[]): AnnualRow[] {
  const years: AnnualRow[] = [];
  for (const row of rows) {
    const y = Math.floor((row.month - 1) / 12);
    if (!years[y]) {
      years[y] = { year: y + 1, opening: row.opening, payment: 0, extra: 0, interest: 0, principal: 0, balance: 0 };
    }
    const a = years[y];
    a.payment += row.payment;
    a.extra += row.extra;
    a.interest += row.interest;
    a.principal += row.principal;
    a.balance = row.balance;
  }
  return years;
}
