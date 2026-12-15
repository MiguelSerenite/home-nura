'use client'

import { useState } from 'react'

const fields = [
  { label: 'Electrical input (W)', max: 100000 },
  { label: 'Hours per day', max: 24 },
  { label: 'Days', max: 366 },
  { label: 'Unit rate (p/kWh)', max: 10000 },
]

export default function CoolingCost() {
  const [values, setValues] = useState(['1005', '4', '30', '25'])
  const [watts, hours, days, rate] = values.map(Number)
  const valid = values.every((v, i) => v.trim() !== '' && Number(v) >= 0 && Number(v) <= fields[i].max)
    && watts > 0 && days >= 1 && Number.isInteger(days)
  const energy = watts / 1000 * hours * days

  return (
    <div className="my-5 rounded-2xl border border-brand-200 bg-brand-50 p-5 text-slate-900">
      <h3 className="font-bold">How much will cooling cost?</h3>
      <p className="mt-2 text-sm">Enter the cooling input from your appliance label and your electricity rate. This assumes constant power and excludes standing charges. Actual use varies as the compressor cycles.</p>
      <div className="my-4 grid gap-3 sm:grid-cols-2">
        {fields.map(({ label, max }, i) => (
          <label key={label} className="min-w-0 text-sm font-medium">{label}
            <input type="number" min={i === 2 ? 1 : 0} max={max} step={i === 2 ? 1 : 'any'}
              className="mt-1 block w-full rounded-lg border border-slate-400 bg-white p-2 text-base"
              value={values[i]} onChange={event => setValues(values.map((v, index) => index === i ? event.target.value : v))} />
          </label>
        ))}
      </div>
      <output aria-live="polite" className="block font-semibold">
        {valid ? '£' + (energy * rate / 100).toFixed(2) + ' total · ' + energy.toFixed(2) + ' kWh'
          : 'Enter a positive input up to 100,000 W, 0 to 24 hours, 1 to 366 whole days and a rate from 0 to 10,000p.'}
      </output>
    </div>
  )
}
