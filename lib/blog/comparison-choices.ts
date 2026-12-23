import { creatorsProductUrl } from '@/lib/amazon-creators/price'
import { ukAmazonSearch } from '@/lib/amazon-uk-routing'
import type { QuickAnswer } from './quick-answers'

const evidenceLinks: Readonly<Record<string, readonly [string, string]>> = {
  '/en/blog/comparatif-smart-plugs-mesure-energie': ['annual-cost', 'Calculate the annual cost from a week of readings'],
  '/en/blog/ninja-vs-philips-quel-choisir': ['dual-basket', 'Compare drawer sizes and manufacturer specs'],
  '/en/blog/eclairage-connecte-comparatif': ['bulb-fittings', 'Check the fitting and brightness of each bulb'],
  '/fr/blog/alarme-maison-sans-abonnement': ['cout-alarme', 'Comparer les frais de secours sur six ans'],
  '/en/blog/serrure-connectee-guide': ['lock-platform', 'Check the controller and remote access options'],
}

export function comparisonEvidence(path: string) {
  return evidenceLinks[path]
}

// Only use UK product IDs already checked in amazon-uk-routing. A search
// for the full variant keeps the fallback useful without assuming stock.
export function britishComparison(slug: string): QuickAnswer | null {
  switch (slug) {
    case 'ninja-vs-philips-quel-choisir':
      return {
        question: 'Which air fryer fits your usual meal?',
        picks: [
          { model: 'Ninja AF400UK', role: 'Two equal drawers', url: creatorsProductUrl('B09BZR9JFG', 'en'),
            why: 'Each drawer holds 4.75 L. Shake one batch of chips while the other drawer stays closed.' },
          { model: 'Philips NA352/00', role: 'A main and a smaller side', url: ukAmazonSearch('Philips NA352/00 Dual Basket 9 L'),
            why: 'The 6 L basket gives the main dish more space. Check that the side fits in the smaller 3 L basket.' },
          { model: 'Ninja AF500UK', role: 'One wide roasting tin', url: creatorsProductUrl('B0C9JD2B4D', 'en'),
            why: 'Remove the divider for a 10.4 L drawer. Both halves slide out together, so choose separate drawers if you often check one side.' },
        ],
      }
    case 'eclairage-connecte-comparatif':
      return {
        question: 'Govee or Tapo for your light fitting?',
        picks: [
          { model: 'Tapo L535B B22', role: 'Bayonet fitting with Matter', url: ukAmazonSearch('TP-Link Tapo L535B B22 UK'),
            why: 'For a bayonet reading lamp, this is the brighter of the two B22 options at 1,055 lumens.' },
          { model: 'Govee H6008 B22', role: 'Bayonet fitting with Govee Home', url: ukAmazonSearch('Govee H6008 B22 UK 800 lm'),
            why: 'Choose the UK 800 lumen version if you already use Govee Home. Divide the pack price by the number of bulbs you can use.' },
          { model: 'Tapo L535E E27', role: 'Edison screw fitting', url: ukAmazonSearch('TP-Link Tapo L535E E27 UK'),
            why: 'For a large screw fitting, this gives the same rated 1,055 lumens as the L535B. Check for E27 on your old bulb.' },
        ],
      }
    default:
      return null
  }
}
