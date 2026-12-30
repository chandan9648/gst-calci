# TaxMate — Professional GST Calculator

A responsive GST calculator built with Next.js App Router, React, TypeScript and Lucide icons.

## Features
- Add GST (exclusive) and remove/extract GST (inclusive)
- Preset GST rates: 0%, 5%, 12%, 18%, 28%, plus custom percentage
- Intra-state CGST + SGST split and inter-state IGST breakdown
- INR formatting, instant calculations, copyable breakdown and reset
- Responsive professional interface

## Run locally

Requirements: Node.js 18.18+ (Node 20 LTS recommended)

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Calculation logic
- Add GST: GST = entered amount × rate / 100; total = entered amount + GST.
- Inclusive: taxable amount = entered amount / (1 + rate / 100); GST = entered amount − taxable amount.
- Intra-state: CGST and SGST are each half of total GST.
- Inter-state: full GST is shown as IGST.

This is a general-purpose calculator. Confirm applicable tax treatment and rounding with your tax professional for official invoicing or filings.
