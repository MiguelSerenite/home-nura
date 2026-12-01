// Function words used by lib/seo-length.ts to end a cut title or
// description on a whole phrase, per locale (us and ca use English).

import type { Lang } from './i18n'

type WordLang = Exclude<Lang, 'us' | 'ca'>

/**
 * Words that open a new phrase (prepositions, conjunctions, subordinators):
 * a text can be cut just before them and still read as a whole phrase.
 */
const PHRASE_STARTERS: Record<WordLang, readonly string[]> = {
  fr: ['à', 'au', 'aux', 'après', 'avant', 'avec', 'car', 'chez', 'comme', 'dans', 'de', 'depuis', 'des', 'dès', 'donc', 'du', 'en', 'entre', 'et', 'lorsque', 'lorsqu', 'mais', 'malgré', 'ou', 'par', 'parce', 'pendant', 'pour', 'puis', 'quand', 'que', 'qu', 'qui', 'sans', 'si', 'sous', 'sur', 'vers'],
  en: ['about', 'after', 'against', 'and', 'as', 'at', 'because', 'before', 'but', 'by', 'despite', 'during', 'even', 'for', 'from', 'if', 'in', 'into', 'of', 'on', 'or', 'over', 'since', 'so', 'than', 'that', 'though', 'through', 'to', 'under', 'unless', 'until', 'when', 'where', 'whether', 'which', 'while', 'who', 'with', 'within', 'without'],
  de: ['ab', 'aber', 'als', 'am', 'an', 'auf', 'aus', 'bei', 'beim', 'bis', 'damit', 'dass', 'durch', 'für', 'gegen', 'im', 'in', 'mit', 'nach', 'nachdem', 'ob', 'obwohl', 'oder', 'ohne', 'seit', 'sodass', 'sondern', 'statt', 'trotz', 'um', 'und', 'unter', 'über', 'vom', 'von', 'vor', 'während', 'weil', 'wenn', 'wie', 'zu', 'zum', 'zur', 'zwischen'],
  es: ['a', 'al', 'ante', 'aunque', 'bajo', 'como', 'con', 'contra', 'cuando', 'de', 'del', 'desde', 'durante', 'en', 'entre', 'hacia', 'hasta', 'mientras', 'ni', 'o', 'para', 'pero', 'por', 'porque', 'que', 'según', 'si', 'sin', 'sobre', 'tras', 'y'],
  it: ['a', 'ad', 'agli', 'ai', 'al', 'alla', 'alle', 'allo', 'che', 'come', 'con', 'da', 'dai', 'dal', 'dalla', 'degli', 'dei', 'del', 'della', 'delle', 'di', 'dopo', 'durante', 'e', 'ed', 'fino', 'fra', 'in', 'invece', 'ma', 'mentre', 'nei', 'nel', 'nella', 'nelle', 'o', 'oppure', 'per', 'perché', 'prima', 'quando', 'se', 'senza', 'sotto', 'su', 'sul', 'sulla', 'tra'],
  nl: ['aan', 'achter', 'als', 'bij', 'dan', 'dat', 'die', 'door', 'en', 'maar', 'met', 'na', 'naar', 'nadat', 'of', 'om', 'omdat', 'onder', 'op', 'over', 'sinds', 'terwijl', 'tijdens', 'tot', 'tussen', 'uit', 'van', 'voor', 'want', 'wanneer', 'zodat', 'zonder'],
  pl: ['a', 'aby', 'ale', 'bez', 'choć', 'chociaż', 'dla', 'do', 'gdy', 'i', 'jeśli', 'kiedy', 'która', 'które', 'który', 'lub', 'mimo', 'na', 'nad', 'o', 'od', 'oraz', 'po', 'pod', 'podczas', 'ponieważ', 'przed', 'przez', 'przy', 'w', 'we', 'z', 'za', 'zamiast', 'ze', 'że', 'żeby'],
  sv: ['att', 'av', 'bakom', 'efter', 'eftersom', 'fast', 'från', 'för', 'före', 'genom', 'hos', 'i', 'innan', 'med', 'medan', 'men', 'mellan', 'mot', 'när', 'och', 'om', 'på', 'sedan', 'som', 'så', 'till', 'trots', 'under', 'utan', 'vid', 'över'],
}

/** Other words a phrase cannot end on (articles, possessives, auxiliaries, negations). */
const OTHER_WEAK_ENDINGS: Record<WordLang, readonly string[]> = {
  fr: ['a', 'ce', 'ces', 'cet', 'cette', 'd', 'est', 'l', 'la', 'le', 'les', 'leur', 'leurs', 'ma', 'mes', 'mon', 'n', 'ne', 'nos', 'notre', 'ont', 'pas', 'plus', 's', 'sa', 'se', 'ses', 'son', 'sont', 'tous', 'tout', 'toute', 'toutes', 'très', 'un', 'une', 'vos', 'votre', 'y'],
  en: ['a', 'all', 'also', 'an', 'any', 'are', 'be', 'been', 'can', "can't", 'did', 'do', 'does', "doesn't", "don't", 'each', 'every', 'gets', 'had', 'has', 'have', 'her', 'his', 'how', 'is', 'its', 'keeps', 'my', 'no', 'not', 'our', 'some', 'still', 'the', 'their', 'then', 'these', 'this', 'those', 'very', 'was', 'were', 'what', 'why', 'will', "won't", 'your'],
  de: ['auch', 'das', 'dem', 'den', 'der', 'des', 'die', 'ein', 'eine', 'einem', 'einen', 'einer', 'eines', 'es', 'haben', 'hat', 'ihr', 'ihre', 'immer', 'ist', 'kein', 'keine', 'mein', 'meine', 'meinem', 'meinen', 'meiner', 'meines', 'nicht', 'noch', 'nur', 'schon', 'sehr', 'sein', 'seine', 'sich', 'sind', 'werden', 'wird'],
  es: ['cada', 'el', 'es', 'está', 'están', 'ha', 'han', 'la', 'las', 'le', 'les', 'lo', 'los', 'me', 'mi', 'mis', 'muy', 'más', 'no', 'nos', 'se', 'son', 'su', 'sus', 'te', 'toda', 'todo', 'tu', 'un', 'una', 'unas', 'unos', 'ya'],
  it: ['ci', 'gli', 'ha', 'hanno', 'i', 'il', 'la', 'le', 'lo', 'mi', 'mia', 'mie', 'miei', 'mio', 'molto', 'non', 'ogni', 'più', 'si', 'sono', 'sua', 'suo', 'ti', 'tutto', 'un', 'una', 'uno', 'è'],
  nl: ['de', 'een', 'elke', 'er', 'erg', 'geen', 'haar', 'heeft', 'hebben', 'het', 'ieder', 'is', 'mijn', 'niet', 'ons', 'onze', 'te', 'wordt', 'zeer', 'zich', 'zijn'],
  pl: ['bardzo', 'jest', 'już', 'każda', 'każdy', 'ma', 'mają', 'moim', 'moja', 'moje', 'mojego', 'mojej', 'mojemu', 'mój', 'nie', 'się', 'swoja', 'swoje', 'swój', 'są', 'ta', 'ten', 'to'],
  sv: ['blir', 'de', 'den', 'det', 'en', 'ett', 'har', 'hela', 'inte', 'kan', 'min', 'mina', 'mitt', 'mycket', 'sin', 'sina', 'sitt', 'ska', 'varje', 'är'],
}

const wordLang = (lang: Lang): WordLang => (lang === 'us' || lang === 'ca' ? 'en' : lang)

const STARTERS = new Map<WordLang, ReadonlySet<string>>()
const WEAK = new Map<WordLang, ReadonlySet<string>>()
for (const lang of Object.keys(PHRASE_STARTERS) as WordLang[]) {
  STARTERS.set(lang, new Set(PHRASE_STARTERS[lang]))
  WEAK.set(lang, new Set([...PHRASE_STARTERS[lang], ...OTHER_WEAK_ENDINGS[lang]]))
}

const bare = (word: string) => word.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}'’]+$/gu, '')

/** Does `word` open a new phrase? ("qu'il" counts as "qu"). */
export function startsPhrase(word: string, lang: Lang): boolean {
  return STARTERS.get(wordLang(lang))!.has(bare(word).split(/['’]/)[0])
}

/** Can a phrase not end on `word`? ("d'" counts as "d", "l'erba" as "erba"). */
export function isWeakEnding(word: string, lang: Lang): boolean {
  const [head, tail] = bare(word).split(/['’]/)
  return WEAK.get(wordLang(lang))!.has(tail || head)
}
