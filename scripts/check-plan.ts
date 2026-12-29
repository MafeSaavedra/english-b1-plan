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
if (CHUNKS.length < 200) throw new Error('Chunk bank too small')
const chunks = weeklyChunks(1, [])
if (chunks.length !== 5) throw new Error('Weekly chunks should be 5')
const chunkExport = weeklyChunks(1, [chunks[0].id])
if (chunkExport.some((chunk) => chunk.id === chunks[0].id)) throw new Error('Known chunk was suggested again')
const bloomora = formatBloomora([cardFromVocab(VOCABULARY.find((word) => word.word === 'improve')!), cardFromChunk(CHUNKS[0])])
if (!bloomora.startsWith('BLOOMORA FLASHCARDS v1\n---\n')) throw new Error('Bloomora header missing')
if (!bloomora.includes('CATEGORY: Verbs') || !bloomora.includes('VERB_FORMS: improve|improved|improved')) {
  throw new Error('Bloomora verb card incomplete')
}
if (!bloomora.includes('CATEGORY: Expresiones')) throw new Error('Bloomora chunk category missing')
if (!first.blocks.some((block) => block.chunks?.length)) throw new Error('Class is missing a chunks moment')

console.log(`OK days=${plan.length} vocab=${VOCABULARY.length} chunks=${CHUNKS.length} authored=${Object.keys(AUTHORED_CLASSES).length}`)
