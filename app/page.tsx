"use client";
import { useMemo, useState } from "react";
import {
  ArrowDownUp,
  Calculator,
  Check,
  Copy,
  IndianRupee,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from "lucide-react";

type Mode = "exclusive" | "inclusive";
type TaxType = "intra" | "inter";
const rates = [5, 12, 18, 28];
const money = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(n) ? n : 0);
export default function Home() {
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState("18");
  const [mode, setMode] = useState<Mode>("exclusive");
  const [taxType, setTaxType] = useState<TaxType>("intra");
  const [copied, setCopied] = useState(false);
  const numericAmount = Math.max(0, Number(amount) || 0);
  const numericRate = Math.max(0, Number(rate) || 0);
  const result = useMemo(() => {
    if (mode === "exclusive") {
      const tax = (numericAmount * numericRate) / 100;
      return { base: numericAmount, tax, total: numericAmount + tax };
    }
    const base =
      numericRate === 0
        ? numericAmount
        : numericAmount / (1 + numericRate / 100);
    return { base, tax: numericAmount - base, total: numericAmount };
  }, [numericAmount, numericRate, mode]);
  const halfTax = result.tax / 2;
  const copyResult = async () => {
    const split =
      taxType === "intra"
        ? `CGST: ${money(halfTax)}\nSGST: ${money(halfTax)}`
        : `IGST: ${money(result.tax)}`;
    const text = `GST CALCULATION\nMode: ${mode === "exclusive" ? "GST exclusive" : "GST inclusive"}\nTaxable amount: ${money(result.base)}\nGST rate: ${numericRate}%\nGST amount: ${money(result.tax)}\n${split}\nTotal: ${money(result.total)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  const reset = () => {
    setAmount("");
    setRate("18");
    setMode("exclusive");
    setTaxType("intra");
  };
  return (
    <main className="page-shell">
      <nav className="topbar">
        <a className="brand" href="#">
          <span className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <rect x="6" y="5" width="28" height="38" rx="7" fill="#1649a5" />
              <rect x="10" y="9" width="20" height="9" rx="2.5" fill="white" />
              <path
                d="M13 13.5h14"
                stroke="#1649a5"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <rect
                x="11"
                y="22"
                width="7"
                height="6"
                rx="1.5"
                fill="#1680e8"
              />
              <rect
                x="21"
                y="22"
                width="7"
                height="6"
                rx="1.5"
                fill="#1680e8"
              />
              <rect
                x="11"
                y="31"
                width="7"
                height="6"
                rx="1.5"
                fill="#1680e8"
              />
              <rect
                x="21"
                y="31"
                width="7"
                height="6"
                rx="1.5"
                fill="#f28b16"
              />
              <path
                d="M34 33V24h5v9m2 0V17h5v16"
                stroke="#f28b16"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>
            GST<span className="brand-accent"> Calci</span>
          </span>
        </a>
        <div className="nav-note">
          <span className="live-dot" /> Simple. Accurate. Instant.
        </div>
      </nav>
      <section className="hero">
        <h1>
          GST calculation, <span>made simple.</span>
        </h1>
        <p>
          Get accurate tax breakdowns in seconds. Enter your amount, choose a
          rate, and let the numbers do the work.
        </p>
      </section>
      <section className="calculator-layout">
        <div className="panel input-panel">
          <div className="panel-heading">
            <div>
              <div className="section-kicker">YOUR INPUT</div>
              <h2>Calculate GST</h2>
            </div>
            <div className="heading-icon">
              <Calculator size={20} />
            </div>
          </div>
          <div className="field-block">
            <label htmlFor="amount">Amount</label>
            <div className="amount-input">
              <span className="currency">
                <IndianRupee size={17} />
              </span>
              <input
                id="amount"
                type="number"
                min="0"
                step="0.01"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              <span className="input-suffix">INR</span>
            </div>
            <span className="helper">
              Enter the amount you want to calculate GST on.
            </span>
          </div>
          <div className="field-block">
            <div className="label-row">
              <label>GST rate</label>
              <span className="helper inline">
                Select or enter a custom rate
              </span>
            </div>
            <div className="rate-grid">
              {rates.map((r) => (
                <button
                  key={r}
                  onClick={() => setRate(String(r))}
                  className={`rate-chip ${rate === String(r) ? "selected" : ""}`}
                >
                  {r}%
                </button>
              ))}
            </div>
            <div className="custom-rate">
              <input
                aria-label="Custom GST percentage"
                type="number"
                min="0"
                step="0.01"
                placeholder="Custom rate"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
              <span>%</span>
            </div>
          </div>
          <div className="field-block">
            <label>Calculation type</label>
            <div className="segmented">
              <button
                className={mode === "exclusive" ? "active" : ""}
                onClick={() => setMode("exclusive")}
              >
                Add GST <small>Exclusive</small>
              </button>
              <button
                className={mode === "inclusive" ? "active" : ""}
                onClick={() => setMode("inclusive")}
              >
                Remove GST <small>Inclusive</small>
              </button>
            </div>
            <span className="helper">
              {mode === "exclusive"
                ? "GST will be added on top of your entered amount."
                : "Your entered amount already includes GST; we will extract the tax."}
            </span>
          </div>
          <div className="field-block">
            <label>Tax type</label>
            <div className="tax-options">
              <button
                className={taxType === "intra" ? "tax-selected" : ""}
                onClick={() => setTaxType("intra")}
              >
                <span className="radio-dot" />
                CGST + SGST<span className="tax-caption">Same state</span>
              </button>
              <button
                className={taxType === "inter" ? "tax-selected" : ""}
                onClick={() => setTaxType("inter")}
              >
                <span className="radio-dot" />
                IGST<span className="tax-caption">Different states</span>
              </button>
            </div>
          </div>
          <button className="reset-button" onClick={reset}>
            <RefreshCw size={15} /> Reset calculator
          </button>
        </div>
        <div className="result-column">
          <div className="result-card">
            <div className="result-top">
              <div>
                <div className="section-kicker light">YOUR TOTAL</div>
                <div className="result-label">
                  {mode === "exclusive"
                    ? "Amount including GST"
                    : "Entered amount (GST inclusive)"}
                </div>
              </div>
              <div className="result-symbol">
                <Wallet size={20} />
              </div>
            </div>
            <div className="total-amount">{money(result.total)}</div>
            <div className="result-divider" />
            <div className="summary-line">
              <span>Taxable amount</span>
              <strong>{money(result.base)}</strong>
            </div>
            <div className="summary-line">
              <span>GST ({numericRate || 0}%)</span>
              <strong>{money(result.tax)}</strong>
            </div>
            <div className="summary-line total-line">
              <span>Final amount</span>
              <strong>{money(result.total)}</strong>
            </div>
            <button className="copy-button" onClick={copyResult}>
              {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
              {copied ? "Copied" : "Copy breakdown"}
            </button>
          </div>
          <div className="breakdown-card">
            <div className="breakdown-heading">
              <div>
                <div className="section-kicker">TAX BREAKDOWN</div>
                <h3>
                  {taxType === "intra" ? "CGST + SGST split" : "IGST details"}
                </h3>
              </div>
              <span className="breakdown-badge">
                {taxType === "intra" ? "INTRA-STATE" : "INTER-STATE"}
              </span>
            </div>
            {taxType === "intra" ? (
              <>
                <div className="tax-row">
                  <div className="tax-name">
                    <span className="tax-bar blue" />
                    <div>
                      <strong>CGST</strong>
                      <small>Central GST · {numericRate / 2}%</small>
                    </div>
                  </div>
                  <strong>{money(halfTax)}</strong>
                </div>
                <div className="tax-row">
                  <div className="tax-name">
                    <span className="tax-bar orange" />
                    <div>
                      <strong>SGST</strong>
                      <small>State GST · {numericRate / 2}%</small>
                    </div>
                  </div>
                  <strong>{money(halfTax)}</strong>
                </div>
              </>
            ) : (
              <div className="tax-row">
                <div className="tax-name">
                  <span className="tax-bar blue" />
                  <div>
                    <strong>IGST</strong>
                    <small>Integrated GST · {numericRate}%</small>
                  </div>
                </div>
                <strong>{money(result.tax)}</strong>
              </div>
            )}
            <div className="breakdown-total">
              <span>Total GST</span>
              <strong>{money(result.tax)}</strong>
            </div>
          </div>
          <div className="trust-note">
            <ShieldCheck size={17} />
            <span>
              Calculations are performed instantly in your browser. No data is
              stored.
            </span>
          </div>
        </div>
      </section>
      <footer>
        <span>© 2026 GST Calci</span>
        <span>Made for clear, quick calculations</span>
        <span>Developed by Busiserve Infotech Solution</span>
      </footer>
    </main>
  );
}
