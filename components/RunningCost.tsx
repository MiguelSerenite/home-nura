'use client'

import { useState } from 'react'

export default function RunningCost({ mode }: { mode: 'dryer' | 'plug' }) {
  const dryer = mode === 'dryer'
  const [rate, setRate] = useState('25')
  const [energy, setEnergy] = useState(dryer ? '79' : '0.84')
  const [loads, setLoads] = useState('200')
  const kWh = Number(energy) * (dryer ? Number(loads) / 100 : 365 / 7)
  const pounds = kWh * Number(rate) / 100
  const valid = [energy, rate, ...(dryer ? [loads] : [])].every(value =>
    value.trim() !== '' && Number(value) >= 0 && Number(value) <= 100000
  ) && (!dryer || Number.isInteger(Number(loads)))
  const inputStyle = 'mt-2 block w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 py-2 text-base text-slate-950'

  return (
    <section aria-labelledby="annual-cost" className="my-8 rounded-2xl border border-brand-200 bg-brand-50 p-5 text-slate-900">
      <h2 id="annual-cost" className="text-xl font-bold">Estimate your annual electricity cost</h2>
      <p className="mt-2 text-sm">Replace the example figures with {dryer ? 'the Eco value on your product sheet and your usual number of loads' : 'seven representative days of energy readings'} and your unit rate. This estimate excludes standing charges and assumes a single tariff.</p>
      <div className="mt-4 grid gap-3 text-sm font-medium sm:grid-cols-3">
        <label>{dryer ? 'kWh per 100 cycles' : 'kWh in seven days'}
          <input type="number" step="any" min="0" max="100000" value={energy} onChange={e => setEnergy(e.target.value)} className={inputStyle} />
        </label>
        {dryer && <label>Loads per year
          <input type="number" step="1" min="0" max="100000" value={loads} onChange={e => setLoads(e.target.value)} className={inputStyle} />
        </label>}
        <label>Unit rate (p/kWh)
          <input type="number" step="any" min="0" max="100000" value={rate} onChange={e => setRate(e.target.value)} className={inputStyle} />
        </label>
      </div>
      <output className="mt-4 block font-semibold" aria-live="polite">
        {valid ? '£' + pounds.toFixed(2) + ' per year · ' + kWh.toFixed(1) + ' kWh' : 'Enter a value between 0 and 100,000 in each field.' + (dryer ? ' Use whole loads.' : '')}
      </output>
    </section>
  )
}
