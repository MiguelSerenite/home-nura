import type { GiftReference } from '@/lib/gift-guides/christmas-offers'

type UkReference = GiftReference & { ukModel?: string }

const ACCESSORY = /^(?:(?![,:]).)*(?:for|compatible with)\b|\b(?:replacement|refurbished|renewed)\b/i
const AIRFRYER_ACCESSORY = /liner|parchment|accessor(?:y|ies)|silicone|replacement|refurbished|renewed/i

// Candidate identifiers for the UK catalogue. The link only changes after
// Creators confirms a new offer and the returned title/model matches.
const BY_NAME: Readonly<Record<string, UkReference>> = {
  'Aqara Smart Lock U200': { asin: 'B0D1C75J4F', reference: /\bAqara\b.*\bU200\b/i, exclude: /\bLite\b|replacement|renewed/i },
  'Aqara Motion and Light Sensor P2': { asin: 'B0CT8W9NRB', reference: /ML-S03[DE]\b|\bAqara\b.*(?:motion.*light|light.*motion).*\bP2\b/i, exclude: ACCESSORY },
  'Midea PortaSplit': { asin: 'B0D3PP64JS', reference: /\bMidea\b.*\bPorta\s*Split\b/i, variant: /12[,.\s]?000\s*BTU|3[.,]5\s*kW|air conditioner/i, exclude: /(?:universal|mounting) bracket|window kit|replacement|renewed/i },
  'Netatmo Smart Smoke Alarm': { asin: 'B07F3HWJPD', reference: /\bNetatmo\b/i, variant: /smoke (?:alarm|detector)|\bNSA-EC\b/i, exclude: /carbon monoxide|\b(?:kit|bundle|pack of [2-9])\b/i },
  'X-Sense XS01-WX': { asin: 'B0BTPQRBKC', reference: /\bXS01[ -]?WX\b/i, exclude: /pack of [2-9]|[2-9][ -]pack|replacement|renewed/i },
  'Levoit Core 300S': { asin: 'B0FDL66FYH', reference: /\b(?:LEVOIT.*Core\s*300S|LAP-C301S)\b/i, exclude: /replacement|filter for|renewed|120\s*V/i },
  'Dreame X50 Ultra Complete': { asin: 'B0DRVK9TZ3', reference: /\bdreame\b.*\bX50\s+Ultra\s+Complete\b/i, exclude: /^(?!dreame\b).*for\s+dreame|replacement|renewed/i },
  'Ninja Foodi MAX Dual Zone AF400EU 9.5L': { asin: 'B09BZR9JFG', reference: /\bAF400UK\b/i, ukModel: 'Ninja AF400UK', exclude: AIRFRYER_ACCESSORY },
}

const BY_ORIGINAL_ASIN: Readonly<Record<string, UkReference>> = {
  B0CZPJ1HFP: { asin: 'B0CXTPK12L', reference: /\bSL400UK\b/i, ukModel: 'Ninja SL400UK', exclude: AIRFRYER_ACCESSORY },
  B0CFL49C1J: { asin: 'B0C9JD2B4D', reference: /\bAF500UK\b/i, ukModel: 'Ninja AF500UK', exclude: AIRFRYER_ACCESSORY },
  B0D67569TZ: { asin: 'B0D67569TZ', reference: /\bHD9876[ /-]?90\b/i, exclude: AIRFRYER_ACCESSORY },
  B0CH9X5WSF: { asin: 'B0CH9X5WSF', reference: /\bECAM290[.\s]51[.\s]B\b/i, exclude: /spare|replacement|renewed/i },
  B0DV9M7MY5: { asin: 'B0DV9M7MY5', reference: /\bEP5541[ /-]?50\b/i, exclude: /spare|replacement|renewed/i },
  B07X9ZJ536: { asin: 'B07X9ZJ536', reference: /\bEA895N10\b/i, exclude: /spare|replacement|renewed/i },
  B0CP8BPXKR: { asin: 'B0CP8BPXKR', reference: /\bMEATER\s+Pro\b/i, exclude: /\b(?:XL|Duo)\b|replacement|refurbished|renewed/i },
  B07H8WTFHW: { asin: 'B07H8WTFHW', reference: /\bMEATER\s+(?:Plus|\+(?=\s|$))/i, exclude: /\bPro\b|replacement|refurbished|renewed/i },
  B076QBJVWX: { asin: 'B076QBJVWX', reference: /\bInkbird\b.*\bIBT-4XS\b/i, exclude: /replacement|refurbished|renewed/i },
}

export function ukEditorialReference(name: string, url: string): UkReference | undefined {
  const asin = url.match(/\/dp\/([A-Z0-9]{10})(?:[?/#]|$)/)?.[1]
  if (name === 'Ninja AF400UK' && asin === 'B09BZR9JFG') return BY_NAME['Ninja Foodi MAX Dual Zone AF400EU 9.5L']
  if (name === 'Ninja AF500UK' && asin === 'B0C9JD2B4D') return BY_ORIGINAL_ASIN.B0CFL49C1J
  return BY_NAME[name] ?? (asin ? BY_ORIGINAL_ASIN[asin] : undefined)
}
