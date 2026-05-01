import { useMemo, useState } from 'react'

const RATES = {
  USD: { name: 'US Dollar', rate: 1 },
  AUD: { name: 'Australian Dollar', rate: 1.52 },
  CNY: { name: 'Chinese Yuan', rate: 7.24 },
  EUR: { name: 'Euro', rate: 0.92 },
  GBP: { name: 'British Pound', rate: 0.79 },
  JPY: { name: 'Japanese Yen', rate: 157.2 },
  CAD: { name: 'Canadian Dollar', rate: 1.38 },
  SGD: { name: 'Singapore Dollar', rate: 1.35 },
}
const CURRENCY_CODES = Object.keys(RATES)

function formatNumber(value, digits = 2) {
  if (!Number.isFinite(value)) {
    return ''
  }

  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value)
}

function convertCurrency(value, fromCurrency, toCurrency) {
  return (value / RATES[fromCurrency].rate) * RATES[toCurrency].rate
}

export default function CurrencyConverter() {
  const [amount, setAmount] = useState('100')
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('AUD')

  const currencyResult = useMemo(() => {
    const numericAmount = Number(amount)

    if (!Number.isFinite(numericAmount)) {
      return null
    }

    return convertCurrency(numericAmount, fromCurrency, toCurrency)
  }, [amount, fromCurrency, toCurrency])

  return (
    <section className="page-panel converter-panel" aria-labelledby="converter-title">
      <div className="converter-header">
        <p className="game-help">Toy demo rates are fixed in code for practice play.</p>
      </div>

      <div className="converter-grid">
        <form className="converter-card" aria-label="Currency converter">
          <h2>Currency</h2>
          <label>
            Amount
            <input
              type="number"
              value={amount}
              min="0"
              step="0.01"
              onChange={(event) => setAmount(event.target.value)}
            />
          </label>

          <div className="converter-row">
            <label>
              From
              <select value={fromCurrency} onChange={(event) => setFromCurrency(event.target.value)}>
                {CURRENCY_CODES.map((code) => (
                  <option key={code} value={code}>
                    {code} - {RATES[code].name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              To
              <select value={toCurrency} onChange={(event) => setToCurrency(event.target.value)}>
                {CURRENCY_CODES.map((code) => (
                  <option key={code} value={code}>
                    {code} - {RATES[code].name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <output className="converter-result" aria-live="polite">
            {currencyResult === null
              ? 'Enter a number'
              : `${formatNumber(currencyResult)} ${toCurrency}`}
          </output>
        </form>
      </div>
    </section>
  )
}
