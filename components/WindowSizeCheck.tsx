'use client'

import { useState } from 'react'

export default function WindowSizeCheck({ lang }: { lang: 'fr' | 'en' }) {
  const fr = lang === 'fr'
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const sides = [width, height].map(value => Number(value.trim().replace(',', '.')))
  const valid = [width, height].every(value => /^\d+(?:[.,]\d+)?$/.test(value.trim())) &&
    sides.every(value => Number.isFinite(value) && value > 0)
  const meetsMinimum = Math.min(...sides) >= 30 && Math.max(...sides) >= 40
  const inputStyle = 'mt-2 block w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 py-2 text-base text-slate-950'
  const prompt = fr ? 'Indiquez deux dimensions positives en centimètres.' : 'Enter two positive measurements in centimetres.'
  const pass = fr ? 'Dimensions minimales atteintes. Vérifiez aussi les obstacles et le type de verre dans la notice.'
    : 'Minimum dimensions met. Check obstructions and glass type against the manual as well.'
  const fail = fr ? 'Carreau trop petit. Il faut au moins 30 cm sur le petit côté et 40 cm sur le grand.'
    : 'Pane too small. The shorter side must be at least 30 cm and the longer side at least 40 cm.'

  return (
    <section aria-labelledby="pane-size" className="my-8 rounded-2xl border border-brand-200 bg-brand-50 p-5 text-slate-900">
      <h2 id="pane-size" className="text-xl font-bold">{fr ? 'Votre carreau est-il assez grand ?' : 'Is your pane large enough?'}</h2>
      <p className="mt-2 text-sm">{fr
        ? 'Pour les Winbot W1 Pro, W2 Omni et W2S Omni, mesurez un seul carreau entre les montants, sans le cadre.'
        : 'For the Winbot W1 Pro, W2 Omni and W2S Omni, measure one uninterrupted pane of glass, excluding the frame.'}</p>
      <div className="mt-4 grid gap-3 text-sm font-medium sm:grid-cols-2">
        <label>{fr ? 'Largeur (cm)' : 'Width (cm)'}
          <input inputMode="decimal" maxLength={10} placeholder="30" value={width} onChange={e => setWidth(e.target.value)} className={inputStyle} />
        </label>
        <label>{fr ? 'Hauteur (cm)' : 'Height (cm)'}
          <input inputMode="decimal" maxLength={10} placeholder="40" value={height} onChange={e => setHeight(e.target.value)} className={inputStyle} />
        </label>
      </div>
      <output className="mt-4 block font-semibold" aria-live="polite">{!valid ? prompt : meetsMinimum ? pass : fail}</output>
    </section>
  )
}
