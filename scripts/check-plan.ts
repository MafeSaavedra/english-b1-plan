import { buildPlan } from '../src/content/buildPlan.ts'
import { weeklyWords } from '../src/content/vocabPlan.ts'
import { gradeExercises } from '../src/lib/grade.ts'
import { VOCABULARY } from '../src/content/vocabulary.ts'
import { CHUNKS } from '../src/content/chunks.ts'
import { weeklyChunks } from '../src/content/chunkPlan.ts'
import { cardFromChunk, cardFromVocab, formatBloomora } from '../src/lib/bloomora.ts'
import { DEFAULT_EXAM_DATE, DEFAULT_PLAN_START, eachDay } from '../src/lib/dates.ts'
import { AUTHORED_CLASSES } from '../src/content/authoredWeeks.ts'

const plan = buildPlan(DEFAULT_PLAN_START, DEFAULT_EXAM_DATE)
const days = eachDay(DEFAULT_PLAN_START, DEFAULT_EXAM_DATE)

if (plan.length !== days.length) {
  throw new Error(`Plan length ${plan.length} != ${days.length}`)
}

for (const day of plan) {
  if (!day.blocks.length) throw new Error(`Empty day ${day.date}`)
  for (const block of day.blocks) {
    if (!block.start || !block.end || !block.title) throw new Error(`Incomplete block on ${day.date}`)
  }
}

const first = plan.find((day) => day.date === '2026-12-30')
if (!first || first.kind !== 'class' || !first.blocks.some((block) => block.explanation?.includes('My name is Mafe'))) {
  throw new Error('First class is missing authored content')
}
const second = plan.find((day) => day.date === '2027-01-01')
if (!second || second.kind !== 'class') throw new Error('Class 2 should be Friday 1 January 2027')
const homework = plan.find((day) => day.date === '2026-12-31')
if (!homework || homework.kind !== 'homework') throw new Error('31 December should be homework')
if (plan.some((day) => day.blocks.length === 0)) throw new Error('Empty day in plan')

if (Object.keys(AUTHORED_CLASSES).length < 18) {
  throw new Error('Need authored classes for the first 6 weeks')
}

const words = weeklyWords(1, [])
if (words.length < 15) throw new Error('Weekly words under 15')
const excluded = weeklyWords(1, [words[0].id])
if (excluded.some((word) => word.id === words[0].id)) throw new Error('Known word was suggested again')
if (excluded.length < 15) throw new Error('Replacement words missing')

const sample = first.blocks.find((block) => block.exercises)?.exercises ?? []
const answers = Object.fromEntries(sample.map((exercise) => [exercise.id, exercise.answer.split('|')[0]]))
const graded = gradeExercises(sample, answers)
if (graded.score !== graded.total) throw new Error('Grading failed on correct answers')

if (VOCABULARY.length < 300) throw new Error('Vocabulary bank too small')
if (CHUNKS.length < 250) throw new Error('Chunk bank too small')
const thanks = CHUNKS.find((chunk) => chunk.chunk === 'Thanks for your email')
const lovely = CHUNKS.find((chunk) => chunk.chunk === 'It was lovely to hear from you')
if (!thanks || thanks.example !== 'Thanks for your email about the party.') {
  throw new Error('Thanks for your email example was not split')
}
if (!lovely || lovely.meaningEs !== 'Me encantó saber de ti' || !lovely.variants?.includes('It was great to hear from you')) {
  throw new Error('Lovely chunk or variant missing')
}
for (const chunk of CHUNKS) {
  if (chunk.examples.length < 2) throw new Error(`Chunk needs reuse examples: ${chunk.chunk}`)
  if (!chunk.level || !chunk.function || !chunk.context || !chunk.hintEn) throw new Error(`Chunk fields missing: ${chunk.chunk}`)
}
for (const week of [1, 4, 10, 18, 23]) {
  const selected = weeklyChunks(week, [])
  if (selected.length !== 5) throw new Error(`Week ${week} should show 5 chunks`)
  if (new Set(selected.map((chunk) => chunk.function)).size !== 5) throw new Error(`Week ${week} functions are not varied`)
  if (new Set(selected.map((chunk) => chunk.context)).size < 3) throw new Error(`Week ${week} contexts are not varied`)
  const formal = selected.filter((chunk) => chunk.register === 'formal' || chunk.function === 'exam-writing' || chunk.context === 'email')
  if (formal.length > 1) throw new Error(`Week ${week} has too many formal chunks`)
}
const weekOne = weeklyChunks(1, [])
if (weekOne.filter((chunk) => chunk.level === 'A2').length < 3) throw new Error('Early weeks should be mostly A2')
const late = weeklyChunks(18, [])
if (late.some((chunk) => chunk.level === 'A2')) throw new Error('Later weeks should not stay at A2')
if (late.filter((chunk) => chunk.level === 'B1').length < 3) throw new Error('Later weeks should be mostly B1')
const again = weeklyChunks(4, [])
if (again.map((chunk) => chunk.id).join() !== weeklyChunks(4, []).map((chunk) => chunk.id).join()) {
  throw new Error('Weekly chunk selection is not stable')
}
for (const day of plan) {
  for (const block of day.blocks) {
    if (!block.stepsEs || block.stepsEs.length < 2 || block.stepsEs.length > 4) {
      throw new Error(`Missing steps on ${day.date} ${block.id}`)
    }
    const classDays = plan.filter((item) => item.kind === 'class')
    const translated = classDays.slice(0, 10).some((item) => item.date === day.date)
    if (translated && (block.explanation || block.reading || block.listening) && !block.translationEs) {
      throw new Error(`Missing translation on ${day.date} ${block.id}`)
    }
    if (!translated && (block.translationEs || block.explanationTranslationEs || block.readingTranslationEs || block.listeningTranslationEs)) {
      throw new Error(`Unexpected translation on ${day.date} ${block.id}`)
    }
    if (!translated && block.stepsEs?.some((step) => step.includes('Ver traducción'))) {
      throw new Error(`Steps mention a missing translation button on ${day.date} ${block.id}`)
    }
    if (block.listening && (!block.listening.lines.length || block.listening.lines.some((line) => !line.speaker || !line.translationEs))) {
      throw new Error(`Listening lines incomplete on ${day.date}`)
    }
  }
}
const firstListen = first.blocks.find((block) => block.listening)?.listening
if (!firstListen || new Set(firstListen.lines.map((line) => line.speaker)).size < 2) {
  throw new Error('First listening needs two speakers')
}
const chunks = weeklyChunks(1, [])
if (chunks.length !== 5) throw new Error('Weekly chunks should be 5')
const chunkExport = weeklyChunks(1, [chunks[0].id])
if (chunkExport.some((chunk) => chunk.id === chunks[0].id)) throw new Error('Known chunk was suggested again')
const reliable = VOCABULARY.find((word) => word.word === 'reliable')
const improve = VOCABULARY.find((word) => word.word === 'improve')
const although = VOCABULARY.find((word) => word.word === 'although')
const lovelyChunk = CHUNKS.find((chunk) => chunk.chunk === 'It was lovely to hear from you')
if (!reliable || !improve || !although || !lovelyChunk) throw new Error('Bloomora sample items missing')
const bloomora = formatBloomora([
  cardFromVocab(reliable),
  cardFromVocab(improve),
  cardFromVocab(although),
  cardFromChunk(lovelyChunk),
])
if (!bloomora.startsWith('BLOOMORA FLASHCARDS v1\n---\n')) throw new Error('Bloomora header missing')
if (!bloomora.includes('SHORT: You can trust or depend on it')) throw new Error('Reliable hint is wrong')
if (!bloomora.includes('MEANING: Confiable, en quien se puede confiar.')) throw new Error('Reliable meaning is wrong')
if (!bloomora.includes('SHORT: Make something better')) throw new Error('Improve hint is wrong')
if (!bloomora.includes('SHORT: Connects two contrasting ideas')) throw new Error('Although hint is wrong')
if (!bloomora.includes('SHORT: Friendly line after receiving a message')) throw new Error('Chunk hint is wrong')
if (bloomora.includes('SHORT: confiable') || bloomora.includes('SHORT: mejorar') || bloomora.includes('SHORT: aunque')) {
  throw new Error('SHORT still reveals the Spanish meaning')
}
for (const word of VOCABULARY) {
  if (!word.hintEn) throw new Error(`Missing hint for ${word.word}`)
  const card = cardFromVocab(word)
  if (card.short.toLowerCase().includes(word.word.toLowerCase())) throw new Error(`Hint reveals ${word.word}`)
  if (card.meaning[0] !== card.meaning[0]?.toUpperCase()) throw new Error(`Meaning must start with a capital: ${word.word}`)
}
for (const chunk of CHUNKS) {
  if (!chunk.hintEn) throw new Error(`Missing hint for ${chunk.chunk}`)
}
const verbCard = formatBloomora([cardFromVocab(improve)])
if (!verbCard.includes('CATEGORY: Verbs') || !verbCard.includes('VERB_FORMS: improve|improved|improved')) {
  throw new Error('Bloomora verb card incomplete')
}
if (!bloomora.includes('CATEGORY: Expresiones')) throw new Error('Bloomora chunk category missing')
if (plan.some((day) => day.blocks.some((block) => block.chunks?.length || block.suggestedChunks?.length))) {
  throw new Error('Timeline still shows chunks')
}
if (plan.some((day) => day.blocks.some((block) => block.writing?.notes.some((note) => /chunk/i.test(note))))) {
  throw new Error('Writing notes still suggest chunks')
}

console.log(`OK days=${plan.length} vocab=${VOCABULARY.length} chunks=${CHUNKS.length} authored=${Object.keys(AUTHORED_CLASSES).length}`)
