import { BLOOMORA_EXAMPLES } from '../content/bloomoraExamples'
import { BLOOMORA_LEXICON } from '../content/bloomoraLexicon'
import type { LexicalChunk } from '../content/chunks'
import type { PersonalChunk, PersonalWord, VocabWord } from '../types'
import { capitalizeLine } from './dates'

export type BloomoraCategory =
  | 'Adjectives'
  | 'Adverb'
  | 'Noun'
  | 'Preposition'
  | 'Verbs'
  | 'Idioms'
  | 'Phrasal verb'
  | 'Expresiones'
  | 'Grammar'

export interface BloomoraCard {
  word: string
  category: BloomoraCategory
  verbForms?: string
  pronunciation?: string
  short: string
  meaning: string
  exampleEn?: string
  exampleEs?: string
}

const CATEGORY_BY_POS: Record<string, BloomoraCategory> = {
  noun: 'Noun',
  verb: 'Verbs',
  adjective: 'Adjectives',
  adverb: 'Adverb',
  preposition: 'Preposition',
  'phrasal verb': 'Phrasal verb',
  idiom: 'Idioms',
  phrase: 'Expresiones',
  conjunction: 'Grammar',
  determiner: 'Grammar',
}

function oneLine(value: string): string {
  return value.replace(/\s+/g, ' ').trim()
}

function spanishMeaning(meaning: string): string {
  const text = capitalizeLine(oneLine(meaning.replace(/\s*\/\s*/g, ', ')))
  return text.endsWith('.') ? text : `${text}.`
}

function englishHint(hint: string, target: string, meaning: string): string {
  const cleaned = oneLine(hint)
  const lower = cleaned.toLowerCase()
  if (!cleaned || lower.includes(target.toLowerCase()) || lower.includes(meaning.toLowerCase().split(/[/,]/)[0]?.trim() ?? '')) {
    return 'Think of the situation, not the translation'
  }
  return cleaned
}

function spanishExample(word: VocabWord): string {
  const translated = BLOOMORA_EXAMPLES[word.id]
  if (translated) return oneLine(translated)
  return oneLine(capitalizeLine(word.meaningEs.split(/[/,]/)[0] ?? word.meaningEs))
}

export function categoryFor(pos: string): BloomoraCategory {
  return CATEGORY_BY_POS[pos] ?? 'Grammar'
}

export function cardFromVocab(word: VocabWord): BloomoraCard {
  const extra = BLOOMORA_LEXICON[word.word] ?? {}
  const category = categoryFor(word.pos)
  return {
    word: oneLine(word.word),
    category,
    verbForms: category === 'Verbs' ? extra.verbForms : undefined,
    pronunciation: extra.ipa,
    short: englishHint(word.hintEn, word.word, word.meaningEs),
    meaning: spanishMeaning(word.meaningEs),
    exampleEn: oneLine(word.example),
    exampleEs: spanishExample(word),
  }
}

export function cardFromChunk(chunk: LexicalChunk): BloomoraCard {
  return {
    word: oneLine(chunk.chunk),
    category: 'Expresiones',
    pronunciation: undefined,
    short: englishHint(chunk.hintEn, chunk.chunk, chunk.meaningEs),
    meaning: spanishMeaning(chunk.meaningEs),
    exampleEn: oneLine(chunk.example),
    exampleEs: oneLine(chunk.exampleEs),
  }
}

export function cardFromPersonalChunk(chunk: PersonalChunk): BloomoraCard {
  const meaning = chunk.meaning.trim() || chunk.chunk
  return {
    word: oneLine(chunk.chunk),
    category: 'Expresiones',
    short: 'Recall this expression from your notes',
    meaning: spanishMeaning(meaning),
    exampleEn: chunk.example ? oneLine(chunk.example) : undefined,
    exampleEs: chunk.meaning ? spanishMeaning(chunk.meaning) : undefined,
  }
}

export function cardFromPersonal(word: PersonalWord): BloomoraCard {
  const meaning = word.meaning.trim() || word.word
  return {
    word: oneLine(word.word),
    category: word.word.includes(' ') ? 'Expresiones' : 'Grammar',
    short: 'Recall this item from your notes',
    meaning: spanishMeaning(meaning),
    exampleEn: word.example ? oneLine(word.example) : undefined,
    exampleEs: word.meaning ? spanishMeaning(word.meaning) : undefined,
  }
}

function line(key: string, value?: string): string {
  return `${key}: ${value ?? ''}`
}

export function formatBloomora(cards: BloomoraCard[]): string {
  const blocks = cards.map((card) => {
    const rows = [
      line('WORD', card.word),
      line('CATEGORY', card.category),
    ]
    if (card.category === 'Verbs') rows.push(line('VERB_FORMS', card.verbForms))
    rows.push(line('PRONUNCIATION', card.pronunciation))
    rows.push(line('SHORT', card.short))
    rows.push(line('MEANING', card.meaning))
    rows.push(line('EXAMPLE_EN', card.exampleEn))
    rows.push(line('EXAMPLE_ES', card.exampleEs))
    return rows.join('\n')
  })
  return ['BLOOMORA FLASHCARDS v1', '---', ...blocks.flatMap((block) => [block, '---'])].join('\n') + '\n'
}

export function downloadText(filename: string, text: string): void {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
