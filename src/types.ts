export type DayKind = 'class' | 'homework' | 'mock' | 'exam' | 'rest'

export type BlockKind =
  | 'warmup'
  | 'explain'
  | 'practice'
  | 'listening'
  | 'reading'
  | 'speaking'
  | 'writing'
  | 'homework'
  | 'quiz'
  | 'vocab'
  | 'mock'
  | 'review'

export type ExerciseType = 'mcq' | 'gap' | 'truefalse'

export interface Exercise {
  id: string
  type: ExerciseType
  prompt: string
  options?: string[]
  answer: string
  explanation: string
  explanationEs: string
}

export interface ReadingText {
  title: string
  text: string
  questions: Exercise[]
}

export type SpeakerGender = 'female' | 'male' | 'neutral'

export interface ListeningLine {
  speaker: string
  gender: SpeakerGender
  text: string
  translationEs: string
}

export interface ListeningTask {
  title: string
  script: string
  lines: ListeningLine[]
  tipEs: string
  externalUrl?: string
  externalLabel?: string
  questions: Exercise[]
}

export interface SpeakingTask {
  part: string
  prompts: string[]
  seconds: number
  tipEs: string
}

export interface WritingTask {
  title: string
  prompt: string
  notes: string[]
  minWords: number
  targetWords: number
  checklist: string[]
}

export interface VocabTask {
  title: string
  searchQuery: string
  searchUrl: string
  instructionsEs: string
  extractCount: number
}

export interface ExternalLink {
  label: string
  url: string
  noteEs: string
}

export interface MockPaper {
  paper: 'Reading' | 'Writing' | 'Listening' | 'Speaking' | 'Diagnostic'
  maxScore: number
  links: ExternalLink[]
  instructionsEs: string
}

export interface TimelineBlock {
  id: string
  start: string
  end: string
  title: string
  kind: BlockKind
  instructionsEs: string
  explanation?: string
  explanationEs?: string
  exercises?: Exercise[]
  reading?: ReadingText
  listening?: ListeningTask
  speaking?: SpeakingTask
  writing?: WritingTask
  chunks?: Array<{
    id: string
    chunk: string
    meaningEs: string
    example: string
    exampleEs: string
    functionEs: string
    examPart: string
    variants?: string
  }>
  suggestedChunks?: string[]
  vocabTask?: VocabTask
  mock?: MockPaper
  links?: ExternalLink[]
  homeworkBriefEs?: string
  stepsEs?: string[]
  translationEs?: string
  explanationTranslationEs?: string
  readingTranslationEs?: string
  listeningTranslationEs?: string
  speakingTranslationEs?: string
  writingTranslationEs?: string
  modelAnswer?: string
  writeBox?: boolean
}

export interface StudyDay {
  date: string
  kind: DayKind
  week: number
  title: string
  titleEs: string
  goalEs: string
  topicIds: string[]
  blocks: TimelineBlock[]
}

export interface VocabWord {
  id: string
  word: string
  pos: string
  meaningEs: string
  example: string
  topic: string
  hintEn: string
}

export interface PersonalWord {
  id: string
  word: string
  meaning: string
  example: string
  source: string
  createdAt: string
}

export interface PersonalChunk {
  id: string
  chunk: string
  meaning: string
  example: string
  source: string
  createdAt: string
}

export interface QuizResult {
  day: string
  dayIndex?: number
  blockId: string
  score: number
  total: number
  at: string
}

export interface MockScore {
  id: string
  date: string
  dayIndex?: number
  paper: MockPaper['paper']
  raw: number
  max: number
  scale: number
}

export interface WritingDraft {
  text: string
  checks: string[]
  updatedAt: string
}

export interface AppSettings {
  planStart: string
  examDate: string
  theme: 'light' | 'dark'
  studentName: string
}

export interface ProgressState {
  settings: AppSettings
  completedBlocks: Record<string, string[]>
  completedDays: string[]
  knownWordIds: string[]
  learnedWordIds: string[]
  personalWords: PersonalWord[]
  knownChunkIds: string[]
  learnedChunkIds: string[]
  personalChunks: PersonalChunk[]
  quizResults: QuizResult[]
  mockScores: MockScore[]
  writingDrafts: Record<string, WritingDraft>
  exerciseAnswers: Record<string, Record<string, string>>
}
