import { buildPlan } from '../src/content/buildPlan.ts'
import { weeklyWords } from '../src/content/vocabPlan.ts'
import { gradeExercises } from '../src/lib/grade.ts'
import { VOCABULARY } from '../src/content/vocabulary.ts'
import { DEFAULT_EXAM_DATE, eachDay, PLAN_START } from '../src/lib/dates.ts'
import { AUTHORED_CLASSES } from '../src/content/authoredWeeks.ts'

const plan = buildPlan(DEFAULT_EXAM_DATE)
const days = eachDay(PLAN_START, DEFAULT_EXAM_DATE)

if (plan.length !== days.length) {
  throw new Error(`Plan length ${plan.length} != ${days.length}`)
}

for (const day of plan) {
  if (!day.blocks.length) throw new Error(`Empty day ${day.date}`)
  for (const block of day.blocks) {
    if (!block.start || !block.end || !block.title) throw new Error(`Incomplete block on ${day.date}`)
  }
}

const first = plan.find((day) => day.date === '2027-01-04')
if (!first || first.kind !== 'class' || !first.blocks.some((block) => block.explanation?.includes('My name is Mafe'))) {
  throw new Error('First class is missing authored content')
}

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

console.log(`OK days=${plan.length} vocab=${VOCABULARY.length} authored=${Object.keys(AUTHORED_CLASSES).length}`)
