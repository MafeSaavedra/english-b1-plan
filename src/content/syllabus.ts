export interface WeekPlan {
  week: number
  titleEs: string
  focus: string
  classTopics: [string, string, string]
}

export const SYLLABUS: WeekPlan[] = [
  { week: 1, titleEs: 'Primeros pasos', focus: 'introductions', classTopics: ['introduce', 'sentence', 'questions'] },
  { week: 2, titleEs: 'Presente y rutinas', focus: 'present', classTopics: ['present-simple', 'present-continuous', 'routines'] },
  { week: 3, titleEs: 'Pasado y historias', focus: 'past', classTopics: ['past-simple', 'past-continuous', 'stories'] },
  { week: 4, titleEs: 'Experiencias', focus: 'perfect', classTopics: ['present-perfect', 'ever-never', 'experiences'] },
  { week: 5, titleEs: 'Planes y futuro', focus: 'future', classTopics: ['going-to', 'will', 'future-plans'] },
  { week: 6, titleEs: 'Describir y comparar', focus: 'compare', classTopics: ['comparatives', 'descriptions', 'places'] },
  { week: 7, titleEs: 'Modales', focus: 'modals', classTopics: ['can-could', 'must-have-to', 'should'] },
  { week: 8, titleEs: 'Cantidad y artículos', focus: 'quantity', classTopics: ['articles', 'quantifiers', 'countable'] },
  { week: 9, titleEs: 'Primer condicional', focus: 'conditional1', classTopics: ['first-conditional', 'unless', 'advice'] },
  { week: 10, titleEs: 'Segundo condicional', focus: 'conditional2', classTopics: ['second-conditional', 'wishes', 'imagination'] },
  { week: 11, titleEs: 'Voz pasiva', focus: 'passive', classTopics: ['passive-present', 'passive-past', 'notices'] },
  { week: 12, titleEs: 'Oraciones de relativo', focus: 'relatives', classTopics: ['who-which', 'where-whose', 'defining'] },
  { week: 13, titleEs: 'Estilo indirecto', focus: 'reported', classTopics: ['reported-statements', 'reported-questions', 'messages'] },
  { week: 14, titleEs: 'Gerundios e infinitivos', focus: 'verb-patterns', classTopics: ['gerunds', 'infinitives', 'verb-patterns'] },
  { week: 15, titleEs: 'Phrasal verbs', focus: 'phrasal', classTopics: ['phrasal-daily', 'phrasal-travel', 'phrasal-study'] },
  { week: 16, titleEs: 'Conectores y writing', focus: 'linking', classTopics: ['linkers', 'paragraphs', 'email-tone'] },
  { week: 17, titleEs: 'Reading de examen', focus: 'reading-exam', classTopics: ['reading-1-2', 'reading-3-4', 'reading-5-6'] },
  { week: 18, titleEs: 'Listening de examen', focus: 'listening-exam', classTopics: ['listening-1-2', 'listening-3', 'listening-4'] },
  { week: 19, titleEs: 'Speaking de examen', focus: 'speaking-exam', classTopics: ['speaking-1-2', 'speaking-3', 'speaking-4'] },
  { week: 20, titleEs: 'Writing de examen', focus: 'writing-exam', classTopics: ['writing-email', 'writing-article', 'writing-story'] },
  { week: 21, titleEs: 'Simulacros y puntos débiles', focus: 'mocks', classTopics: ['weak-grammar', 'weak-reading', 'weak-listening'] },
  { week: 22, titleEs: 'Repaso intensivo', focus: 'review', classTopics: ['review-language', 'review-skills', 'exam-day'] },
  { week: 23, titleEs: 'Semana del examen', focus: 'final', classTopics: ['final-speaking', 'final-writing', 'final-calm'] },
]

export function weekPlan(week: number): WeekPlan {
  if (week < 1) return SYLLABUS[0]
  if (week > SYLLABUS.length) return SYLLABUS[SYLLABUS.length - 1]
  return SYLLABUS[week - 1]
}
