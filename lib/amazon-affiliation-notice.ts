/**
 * "Affiliate programme" paragraph of the legal notice (mentions légales),
 * per language. It must describe the links exactly as lib/amazon.ts builds
 * them: one French Associates account (store ID), tracking by destination,
 * Amazon Global Earning sending foreign shoppers who click an
 * Amazon.fr link to their local store, every commission on that account.
 * It ends with Amazon's exact disclosure sentence, never paraphrased.
 * tests/lib/amazon-affiliation-notice.test.ts keeps it in line.
 */

import { AMAZON_ASSOCIATE_DISCLOSURE } from '@/lib/affiliate-disclosure'
import { AMAZON_STORE_ID, AMAZON_UK_DIRECT, amazonMarket } from '@/lib/amazon'
import type { Lang } from '@/lib/i18n'

interface NoticeIds {
  /** Store ID of the French Associates account. */
  storeId: string
  /** Tracking ID of the language version the notice is shown on. */
  tag: string
}

const NOTICES: Readonly<Record<Lang, (ids: NoticeIds) => string>> = {
  fr: ({ storeId, tag }) =>
    `Home Nura participe au Programme Partenaires d'Amazon EU avec un seul compte Partenaires Amazon.fr (Store ID : ${storeId}). Cette version utilise l’identifiant ${tag} sur Amazon.fr. Les liens directs de la version italienne mènent à Amazon.it ; certaines offres britanniques mènent à Amazon.co.uk. Grâce au programme « Global Earning » d'Amazon, un visiteur du Royaume-Uni, d'Allemagne, d'Espagne, d'Italie, des Pays-Bas, de Pologne, de Suède, des États-Unis ou du Canada qui clique sur un lien Amazon.fr est redirigé par Amazon vers le même produit, ou à défaut vers un produit similaire, sur la boutique Amazon de son pays. Les commissions éventuelles sont toutes versées sur ce même compte.`,
  en: ({ storeId, tag }) =>
    `Home Nura takes part in the Amazon EU Associates Programme through a single Amazon.fr Associates account (store ID: ${storeId}). This edition uses ${tag} for Amazon.fr links and ${AMAZON_UK_DIRECT.tag} for direct Amazon.co.uk offers. The Italian edition links directly to Amazon.it. Through Amazon's Global Earning programme, a visitor from the United Kingdom, Germany, Spain, Italy, the Netherlands, Poland, Sweden, the United States or Canada who clicks an Amazon.fr link is redirected by Amazon to the same product, or failing that a similar one, on their local Amazon store. Any commission is credited to that same account.`,
  de: ({ storeId, tag }) =>
    `Home Nura nimmt über ein einziges Amazon.fr-Partnerkonto (Store ID: ${storeId}) am Amazon EU-Partnerprogramm teil. Diese Version verwendet die Tracking-ID ${tag} für Amazon.fr. Die italienische Version verlinkt direkt zu Amazon.it; ausgewählte britische Angebote führen zu Amazon.co.uk. Über das Amazon-Programm „Global Earning“ leitet Amazon Besucher aus dem Vereinigten Königreich, Deutschland, Spanien, Italien, den Niederlanden, Polen, Schweden, den USA oder Kanada, die auf einen Amazon.fr-Link klicken, zum selben Produkt – oder, falls es dort nicht erhältlich ist, zu einem ähnlichen – in ihrem lokalen Amazon-Shop weiter. Etwaige Provisionen werden demselben Konto gutgeschrieben.`,
  es: ({ storeId, tag }) =>
    `Home Nura participa en el Programa de Afiliados de Amazon EU con una única cuenta de afiliado de Amazon.fr (Store ID: ${storeId}). Esta versión utiliza el identificador ${tag} en Amazon.fr. La versión italiana enlaza directamente con Amazon.it y algunas ofertas británicas enlazan con Amazon.co.uk. Gracias al programa «Global Earning» de Amazon, cuando un visitante del Reino Unido, Alemania, España, Italia, los Países Bajos, Polonia, Suecia, Estados Unidos o Canadá hace clic en un enlace de Amazon.fr, Amazon lo redirige al mismo producto, o en su defecto a uno similar, en la tienda Amazon de su país. Las posibles comisiones se abonan en esa misma cuenta.`,
  it: ({ storeId, tag }) =>
    `Home Nura partecipa al Programma di Affiliazione Amazon EU con un unico account di affiliazione Amazon.fr (Store ID: ${storeId}). Questa versione usa l’ID di tracciamento ${tag} su Amazon.it. Il sito usa anche link ad Amazon.fr e, per alcune offerte britanniche, ad Amazon.co.uk: grazie al programma «Global Earning» di Amazon, i visitatori provenienti da Regno Unito, Germania, Spagna, Italia, Paesi Bassi, Polonia, Svezia, Stati Uniti o Canada che cliccano su un link Amazon.fr vengono reindirizzati da Amazon allo stesso prodotto, o in mancanza a un prodotto simile, sullo store Amazon del proprio paese. Le eventuali commissioni vengono accreditate sullo stesso account.`,
  nl: ({ storeId, tag }) =>
    `Home Nura neemt deel aan het Amazon EU-partnerprogramma via één Amazon.fr-partneraccount (Store ID: ${storeId}). Deze versie gebruikt tracking-ID ${tag} voor Amazon.fr. De Italiaanse versie linkt rechtstreeks naar Amazon.it en sommige Britse aanbiedingen linken naar Amazon.co.uk. Via het Amazon-programma 'Global Earning' stuurt Amazon bezoekers uit het Verenigd Koninkrijk, Duitsland, Spanje, Italië, Nederland, Polen, Zweden, de Verenigde Staten of Canada die op een Amazon.fr-link klikken door naar hetzelfde product, of anders naar een vergelijkbaar product, in de Amazon-winkel van hun land. Eventuele commissies worden op hetzelfde account bijgeschreven.`,
  pl: ({ storeId, tag }) =>
    `Home Nura uczestniczy w Programie Partnerskim Amazon EU za pośrednictwem jednego konta partnerskiego Amazon.fr (Store ID: ${storeId}). Polska wersja używa identyfikatora ${tag} w Amazon.fr. Włoska wersja prowadzi bezpośrednio do Amazon.it, a wybrane brytyjskie oferty do Amazon.co.uk. Dzięki programowi „Global Earning” Amazon przekierowuje użytkowników z Wielkiej Brytanii, Niemiec, Hiszpanii, Włoch, Holandii, Polski, Szwecji, Stanów Zjednoczonych lub Kanady, którzy klikną link do Amazon.fr, do tego samego produktu (a jeśli jest niedostępny – do podobnego) w sklepie Amazon w ich kraju. Ewentualne prowizje trafiają na to samo konto.`,
  sv: ({ storeId, tag }) =>
    `Home Nura deltar i Amazons partnerprogram (Amazon Associates) via ett enda partnerkonto hos Amazon.fr (Store ID: ${storeId}). Den svenska versionen använder spårnings-id ${tag} på Amazon.fr. Den italienska versionen länkar direkt till Amazon.it och vissa brittiska erbjudanden till Amazon.co.uk. Genom Amazons program ”Global Earning” skickar Amazon vidare besökare från Storbritannien, Tyskland, Spanien, Italien, Nederländerna, Polen, Sverige, USA och Kanada som klickar på en länk till Amazon.fr. De hamnar då på samma produkt i Amazonbutiken i sitt eget land, eller på en liknande produkt om just den inte finns där. För besökare i Sverige är det Amazon.se. All eventuell provision betalas ut till samma konto.`,
  us: ({ storeId, tag }) =>
    `Home Nura takes part in the Amazon Associates program through a single Amazon.fr Associates account (store ID: ${storeId}). The US edition uses ${tag} on Amazon.fr. The Italian edition links directly to Amazon.it, and selected UK offers link to Amazon.co.uk. Through Amazon's Global Earning program, a visitor from the United States, Canada, the United Kingdom, Germany, Spain, Italy, the Netherlands, Poland or Sweden who clicks an Amazon.fr link is sent by Amazon to the same product on their local Amazon store (Amazon.com for shoppers in the US) or, if that product is not available there, to a similar one. Any commission is credited to that same account.`,
  ca: ({ storeId, tag }) =>
    `Home Nura takes part in the Amazon EU Associates Programme through a single Amazon.fr Associates account (store ID: ${storeId}). The Canadian edition uses ${tag} on Amazon.fr. The Italian edition links directly to Amazon.it, and selected UK offers link to Amazon.co.uk. Through Amazon's Global Earning program, when a visitor from Canada, the United States, the United Kingdom, Germany, Spain, Italy, the Netherlands, Poland or Sweden clicks an Amazon.fr link, Amazon redirects them to the same product on their local Amazon store (Amazon.ca for shoppers in Canada) or, if it is not available there, to a similar one. Any commission is credited to that same account.`,
}

/** The legal notice's affiliate paragraph for `lang`, ending with Amazon's disclosure. */
export function amazonAffiliationNotice(lang: Lang): string {
  const notice = NOTICES[lang]({ storeId: AMAZON_STORE_ID, tag: amazonMarket(lang).tag })
  return `${notice} ${AMAZON_ASSOCIATE_DISCLOSURE[lang]}`
}
