import { eachDay, isClassDay, weekNumber } from '../lib/dates'
import { LISTENING_ROTATION, READING_ROTATION, RESOURCES } from './resources'
import { mockSchedule } from './mocks'
import { weekPlan } from './syllabus'
import { youtubeSearch } from './vocabPlan'
import { gap, mcq, tf } from './helpers'
import { AUTHORED_CLASSES } from './authoredWeeks'
import { weeklyChunks } from './chunkPlan'
import type { Exercise, StudyDay, TimelineBlock } from '../types'

const AUTHORED_CLASS_LIST = Object.values(AUTHORED_CLASSES)

const SONGS = [
  'Count on Me Bruno Mars lyrics',
  'Three Little Birds Bob Marley lyrics',
  'What a Wonderful World Louis Armstrong lyrics',
  'Here Comes the Sun Beatles lyrics',
  'Let It Be Beatles lyrics',
  'A Thousand Years Christina Perri lyrics',
  'Perfect Ed Sheeran lyrics',
  'Viva la Vida Coldplay lyrics',
  'Hall of Fame The Script lyrics',
  'Brave Sara Bareilles lyrics',
  'Fight Song Rachel Platten lyrics',
  'Somewhere Over the Rainbow lyrics',
  'Stand by Me Ben E King lyrics',
  'Don\'t Stop Believin Journey lyrics',
  'Happy Pharrell Williams lyrics',
  'Roar Katy Perry lyrics',
  'Firework Katy Perry lyrics',
  'Count on Me Jason Mraz lyrics',
  'Banana Pancakes Jack Johnson lyrics',
  'Better Together Jack Johnson lyrics',
  'Budapest George Ezra lyrics',
  'Shotgun George Ezra lyrics',
  'Riptide Vance Joy lyrics',
  'Ho Hey Lumineers lyrics',
]

interface LessonSeed {
  title: string
  titleEs: string
  goalEs: string
  explanation: string
  explanationEs: string
  exercises: Exercise[]
  readingTitle: string
  reading: string
  readingQs: Exercise[]
  listeningTitle: string
  listening: string
  listeningQs: Exercise[]
  speaking: string[]
  writingTitle: string
  writing: string
  writingNotes: string[]
}

function classBlocks(_date: string, seed: LessonSeed, homeworkEs: string, week: number): TimelineBlock[] {
  const chunks = weeklyChunks(week, [], 5)
  const suggested = chunks.slice(0, 3).map((chunk) => chunk.chunk)
  return [
    {
      id: 'warmup',
      start: '20:00',
      end: '20:10',
      title: 'Warm-up and review',
      kind: 'warmup',
      instructionsEs:
        'Saluda en voz alta. Repasa 5 palabras de la semana y una idea de la clase anterior. Habla 60 segundos sin leer.',
      explanation:
        'Start in English. Say how you feel, what you remember from last class, and one weekly word in a sentence.',
      explanationEs: 'Empieza en inglés. Di cómo te sientes, qué recuerdas y usa una palabra de la semana.',
      chunks: chunks.slice(0, 3),
    },
    {
      id: 'explain',
      start: '20:10',
      end: '20:40',
      title: seed.title,
      kind: 'explain',
      instructionsEs: 'Lee la explicación en voz baja, luego en voz alta. Subraya un ejemplo y crea dos oraciones tuyas.',
      explanation: seed.explanation,
      explanationEs: seed.explanationEs,
    },
    {
      id: 'practice',
      start: '20:40',
      end: '20:55',
      title: 'Practice exercises',
      kind: 'practice',
      instructionsEs: 'Haz los ejercicios sin mirar la explicación. Luego corrige y lee el feedback.',
      exercises: seed.exercises,
    },
    {
      id: 'listening',
      start: '20:55',
      end: '21:15',
      title: seed.listeningTitle,
      kind: 'listening',
      instructionsEs: 'Escucha con el botón de audio dos veces, como en el examen. Luego responde.',
      listening: {
        title: seed.listeningTitle,
        script: seed.listening,
        tipEs: 'Primera escucha: idea general. Segunda escucha: detalles. El audio usa la voz del navegador.',
        questions: seed.listeningQs,
      },
    },
    {
      id: 'reading',
      start: '21:15',
      end: '21:35',
      title: seed.readingTitle,
      kind: 'reading',
      instructionsEs: 'Lee el texto una vez para la idea general y otra para los detalles. Luego responde.',
      reading: { title: seed.readingTitle, text: seed.reading, questions: seed.readingQs },
    },
    {
      id: 'speaking',
      start: '21:35',
      end: '21:50',
      title: 'Speaking',
      kind: 'speaking',
      instructionsEs: 'Usa el temporizador. Habla sin leer. Si puedes, grábate y escúchate.',
      speaking: {
        part: 'B1 Speaking practice',
        prompts: seed.speaking,
        seconds: 90,
        tipEs: 'Responde con oraciones completas. Si te falta una palabra, reformula.',
      },
      suggestedChunks: suggested,
    },
    {
      id: 'writing',
      start: '21:50',
      end: '22:00',
      title: seed.writingTitle,
      kind: 'writing',
      instructionsEs: 'Empieza el writing y lee la tarea. Termínalo en el siguiente día de homework si hace falta.',
      writing: {
        title: seed.writingTitle,
        prompt: seed.writing,
        notes: [...seed.writingNotes, `Usa estos chunks: ${suggested.join(', ')}`],
        minWords: 60,
        targetWords: 100,
        checklist: [
          'Content: respondí todo lo que pide la tarea.',
          'Communicative Achievement: el tono es adecuado.',
          'Organisation: hay orden y conectores.',
          'Language: revisé gramática, vocabulario y ortografía.',
        ],
      },
      homeworkBriefEs: homeworkEs,
      links: [RESOURCES.writeImprove],
    },
  ]
}

function homeworkBlocks(
  date: string,
  week: number,
  quiz: Exercise[],
  readingTitle: string,
  reading: string,
  readingQs: Exercise[],
  dayIndex: number,
): TimelineBlock[] {
  const listen = LISTENING_ROTATION[dayIndex % LISTENING_ROTATION.length]
  const extraRead = READING_ROTATION[dayIndex % READING_ROTATION.length]
  const song = SONGS[(week + dayIndex) % SONGS.length]
  return [
    {
      id: 'quiz',
      start: '20:00',
      end: '20:30',
      title: 'Cumulative quiz',
      kind: 'quiz',
      instructionsEs: 'Haz el quiz sin ayuda. Mezcla el tema actual con lo de clases anteriores. Corrige al final.',
      exercises: quiz,
    },
    {
      id: 'listen',
      start: '20:30',
      end: '21:00',
      title: 'Listening practice',
      kind: 'listening',
      instructionsEs: `Abre el recurso, escucha una pieza completa y anota 5 ideas. Recurso: ${listen.label}.`,
      links: [listen],
      listening: {
        title: listen.label,
        script: 'Use the external listening page. After listening, write five key points in English.',
        tipEs: listen.noteEs,
        externalUrl: listen.url,
        externalLabel: listen.label,
        questions: [
          mcq(`${date}-lq1`, 'What should you do first?', ['Read the transcript immediately', 'Listen for the main idea', 'Translate every word'], 'Listen for the main idea', 'Start with gist, then details.', 'Primero la idea general, luego los detalles.'),
          tf(`${date}-lq2`, 'You should write five key points after listening.', 'True', 'The task asks for five key points.', 'La tarea pide cinco ideas clave.'),
        ],
      },
    },
    {
      id: 'song',
      start: '21:00',
      end: '21:30',
      title: 'Vocabulary from a song or video',
      kind: 'vocab',
      instructionsEs: 'Busca la canción o el video, escucha y extrae palabras nuevas. Guárdalas en tu lista personal.',
      vocabTask: {
        title: song,
        searchQuery: song,
        searchUrl: youtubeSearch(song),
        instructionsEs: `Busca “${song}”. Escucha dos veces. Extrae 8 palabras nuevas, escribe el significado y una oración con cada una.`,
        extractCount: 8,
      },
    },
    {
      id: 'read',
      start: '21:30',
      end: '21:50',
      title: readingTitle,
      kind: 'reading',
      instructionsEs: 'Esta lectura es acumulativa: usa gramática y vocabulario de clases anteriores.',
      reading: { title: readingTitle, text: reading, questions: readingQs },
      links: [extraRead],
    },
    {
      id: 'close',
      start: '21:50',
      end: '22:00',
      title: 'Close the day',
      kind: 'review',
      instructionsEs: 'Guarda las palabras nuevas, marca el día como hecho y deja lista la próxima clase.',
      explanation: 'Review today’s mistakes. Choose three words to reuse tomorrow. Stop at 10 p.m.',
      explanationEs: 'Revisa los errores de hoy. Elige tres palabras para reutilizar mañana.',
    },
  ]
}

function mockBlocks(_date: string, titleEs: string, papers: ReturnType<typeof mockSchedule>[number]['papers']): TimelineBlock[] {
  const blocks: TimelineBlock[] = [
    {
      id: 'brief',
      start: '20:00',
      end: '20:10',
      title: titleEs,
      kind: 'mock',
      instructionsEs: 'Prepara cronómetro, papel y los enlaces. Hoy el objetivo es medir, no estudiar teoría nueva.',
      explanation: 'Treat this evening like exam practice. Follow the official timing as closely as you can.',
      explanationEs: 'Trata esta noche como práctica de examen. Sigue el tiempo oficial lo más posible.',
    },
  ]
  const slots = [
    ['20:10', '20:55'],
    ['20:55', '21:25'],
    ['21:25', '21:45'],
    ['21:45', '22:00'],
  ]
  papers.forEach((paper, index) => {
    const slot = slots[Math.min(index, slots.length - 1)]
    blocks.push({
      id: `mock-${paper.paper}`,
      start: slot[0],
      end: slot[1],
      title: `${paper.paper} mock`,
      kind: 'mock',
      instructionsEs: paper.instructionsEs,
      mock: paper,
      links: paper.links,
    })
  })
  if (blocks[blocks.length - 1].end !== '22:00') {
    blocks.push({
      id: 'log',
      start: blocks[blocks.length - 1].end,
      end: '22:00',
      title: 'Log your scores',
      kind: 'review',
      instructionsEs: 'Registra el puntaje de cada paper. La app estima la Cambridge English Scale.',
    })
  }
  return blocks
}

function seedFor(topic: string, week: number, classIndex: number, rich: boolean): LessonSeed {
  const plan = weekPlan(week)
  const title = topic.replace(/-/g, ' ')
  const extra = rich
    ? ' Work slowly and say every example aloud. Then cover the explanation and rebuild the rule from memory.'
    : ' Keep the rule short, then use it in one spoken sentence and one written sentence.'
  const explanation = `${plan.titleEs}. Today’s focus is ${title}. ${topicExplanation(topic)}${extra}`
  const explanationEs = `${plan.titleEs}. Hoy el foco es ${title}. ${topicExplanationEs(topic)}`
  const n = `${week}-${classIndex}`
  return {
    title: title.replace(/\b\w/g, (c) => c.toUpperCase()),
    titleEs: plan.titleEs,
    goalEs: `Practicar ${title} en speaking, reading, writing, listening y ejercicios.`,
    explanation,
    explanationEs,
    exercises: topicExercises(topic, n),
    readingTitle: `Reading · ${title}`,
    reading: topicReading(topic, week, rich),
    readingQs: topicReadingQs(topic, n),
    listeningTitle: `Listening · ${title}`,
    listening: topicListening(topic, week),
    listeningQs: topicListeningQs(topic, n),
    speaking: topicSpeaking(topic),
    writingTitle: `Writing · ${title}`,
    writing: topicWriting(topic, rich),
    writingNotes: ['Answer every point', 'Use today’s language', 'Aim for about 100 words'],
  }
}

function topicExplanation(topic: string): string {
  const map: Record<string, string> = {
    introduce: 'Introduce yourself with complete sentences: My name is… I live in… I am learning English because… Add one personal detail and speak slowly.',
    sentence: 'Use Subject + Verb + Object. Make negatives with don’t/doesn’t. Put frequency adverbs before the main verb, but after be.',
    questions: 'Invert be in questions. Use Do/Does with other verbs. Start Wh- questions with What, Where, When, Why, Who or How, and give short answers plus extra information.',
    'present-simple': 'Use the present simple for routines and facts. Add -s/-es with he/she/it. Questions and negatives use do/does.',
    'present-continuous': 'Use am/is/are + verb-ing for actions happening now or temporary situations. Do not use it for permanent facts.',
    routines: 'Describe a typical day with time expressions: get up, have breakfast, commute, study. Use sequencers: first, then, after that, finally.',
    'past-simple': 'Use the past simple for finished actions. Regular verbs take -ed. Learn common irregulars: went, saw, had, made, took.',
    'past-continuous': 'Use was/were + verb-ing for an action in progress in the past. Often a past simple action interrupts it: I was cooking when she called.',
    stories: 'Tell a short story with past simple, time markers and a clear ending. Use first, then, suddenly, in the end.',
    'present-perfect': 'Use have/has + past participle for life experience or a past action with a present result. Compare with past simple when the time is finished.',
    'ever-never': 'Use Have you ever…? and I have never… for experiences. Use been to for places you visited and returned from.',
    experiences: 'Talk about travel, food, films and first times. Give one detail: where, when, and how you felt.',
    'going-to': 'Use be going to for plans and intentions you already have. Example: I’m going to revise tonight.',
    will: 'Use will for decisions now, offers and predictions. Example: I’ll help you. I think it will rain.',
    'future-plans': 'Use present continuous for arrangements: I’m meeting Ana on Saturday. Contrast plans, predictions and timetables.',
    comparatives: 'Short adjectives take -er/than: cheaper than. Long adjectives take more: more interesting than. Irregulars: better, worse, further.',
    descriptions: 'Describe people and places with adjectives, there is/are, and prepositions of place. Give opinion + reason.',
    places: 'Describe your city: neighbourhood, transport, places to visit, and one advantage and one disadvantage.',
    'can-could': 'Can/can’t for ability and permission. Could for past ability and polite requests: Could you repeat that?',
    'must-have-to': 'Must/have to for obligation. Mustn’t means prohibition. Don’t have to means it is not necessary.',
    should: 'Should/shouldn’t for advice. In speaking and writing, give advice with a reason: You should rest because you look tired.',
    articles: 'Use a/an for one non-specific thing, the for something known, and zero article for general plurals and most cities.',
    quantifiers: 'Use some/any, much/many, a lot of, a few/a little. Much and little go with uncountable nouns; many and few with countable nouns.',
    countable: 'Countable nouns can be plural. Uncountable nouns, like information or advice, do not take a/an or a plural -s.',
    'first-conditional': 'If + present simple, will + verb: If I study every day, I will improve. Use unless for if not.',
    unless: 'Unless means if not: I won’t go unless you come. Do not use will in the unless clause.',
    advice: 'Give advice with should, If I were you, and Why don’t you…? Add a reason and a friendly tone.',
    'second-conditional': 'If + past simple, would + verb for imaginary present situations: If I had more time, I would read more.',
    wishes: 'I wish + past simple for present regrets: I wish I spoke more fluently. This is close to the second conditional.',
    imagination: 'Talk about imaginary choices: travel, jobs, cities. Use would, could and because.',
    'passive-present': 'Present passive: am/is/are + past participle. The object becomes the subject: English is spoken here.',
    'passive-past': 'Past passive: was/were + past participle: The window was broken yesterday.',
    notices: 'Notices often use passive or short instructions: Tickets must be shown. Bags must not be left here.',
    'who-which': 'Who for people, which/that for things. The relative clause adds essential information.',
    'where-whose': 'Where for places, whose for possession: the café where we met; the woman whose bag is red.',
    defining: 'Defining relative clauses identify the noun. Do not put commas around them.',
    'reported-statements': 'When we report speech, tenses often move back: “I am tired” → She said she was tired.',
    'reported-questions': 'Reported questions use statement order: She asked where I lived. Do not keep the question mark.',
    messages: 'Write short messages that report information clearly: Ana said she would arrive at eight.',
    gerunds: 'Use -ing after enjoy, finish, avoid, don’t mind, and after prepositions: interested in learning.',
    infinitives: 'Use to + verb after want, decide, hope, need, and after adjectives: happy to help.',
    'verb-patterns': 'Some verbs change meaning: stop doing vs stop to do; remember doing vs remember to do.',
    'phrasal-daily': 'Learn phrasal verbs in sentences: wake up, get up, look for, turn off. The particle changes the meaning.',
    'phrasal-travel': 'Travel phrasal verbs: check in, take off, get on/off, set off, look around.',
    'phrasal-study': 'Study phrasal verbs: look up, find out, hand in, go over, carry on.',
    linkers: 'Use and, but, so, because, although, however, therefore. One linker can raise your Organisation mark.',
    paragraphs: 'A B1 paragraph has a topic sentence, two supporting sentences and a closing idea.',
    'email-tone': 'An informal email starts with Hi + name, answers every note, and ends with Best wishes or See you soon.',
    'reading-1-2': 'Reading Part 1: find the main message of short notices. Part 2: match people to texts; one text is not used.',
    'reading-3-4': 'Part 3: read a longer text for detail and opinion. Part 4: choose the sentence that fits each gap by meaning and grammar.',
    'reading-5-6': 'Part 5: choose the correct word. Part 6: write one grammar word in each gap, often a preposition, article or auxiliary.',
    'listening-1-2': 'Listening Parts 1 and 2: listen for gist and key words. Distractors often mention a word from the wrong option.',
    'listening-3': 'Part 3: complete notes with one or two words, a number, a date or a time. Spelling counts.',
    'listening-4': 'Part 4: follow an interview. Listen for opinion, attitude and contrast words like but or actually.',
    'speaking-1-2': 'Part 1: short personal answers. Part 2: describe a photo for about a minute: people, place, action, opinion.',
    'speaking-3': 'Part 3: discuss options, make suggestions, agree or disagree politely, and try to reach a decision.',
    'speaking-4': 'Part 4: answer more general questions about the same topic. Give reasons and examples.',
    'writing-email': 'Writing Part 1 is an email of about 100 words. Answer all the notes and add one extra detail.',
    'writing-article': 'An article needs a title, a clear opinion and examples. Write for a reader, not for yourself.',
    'writing-story': 'A story must start with the given sentence. Use past tenses, sequence and a short ending.',
    'weak-grammar': 'Review the grammar that still causes mistakes: tenses, articles, prepositions and word order.',
    'weak-reading': 'Practise the reading part where you lose most marks. Underline keywords and check distractors.',
    'weak-listening': 'Practise the listening part that feels hardest. Predict answers before the audio starts.',
    'review-language': 'Mix tenses, linkers and vocabulary from the whole course. Accuracy and range both matter for 170.',
    'review-skills': 'Do a timed mini-task for each skill. Note one strength and one next step.',
    'exam-day': 'On exam day: sleep, arrive early, read every instruction, manage time, and keep going after a hard question.',
    'final-speaking': 'Practise all four speaking parts in one sitting. Record yourself and check pronunciation and length.',
    'final-writing': 'Write one email and one article or story under 45 minutes. Then check the four writing criteria.',
    'final-calm': 'Light review only. Revise key phrases, pack documents, and rest. Confidence is part of the score.',
  }
  return map[topic] ?? `Study ${topic} with clear examples, then use it in speaking and writing.`
}

function topicExplanationEs(topic: string): string {
  return `Estudia la regla con ejemplos, dilo en voz alta y úsalo en una oración propia. Tema: ${topic}.`
}

function topicExercises(topic: string, n: string): Exercise[] {
  return [
    mcq(`${n}-e1`, `Which sentence best practises ${topic}?`, ['I am agree.', pickCorrect(topic), 'She go yesterday.'], pickCorrect(topic), 'Choose the sentence that follows today’s rule.', 'Elige la oración que sigue la regla de hoy.'),
    gap(`${n}-e2`, gapPrompt(topic), gapAnswer(topic), 'Check the form carefully.', 'Revisa la forma con cuidado.'),
    tf(`${n}-e3`, `Today’s topic is useful for B1 Preliminary tasks.`, 'True', 'Every class topic supports the exam.', 'Cada tema de clase apoya el examen.'),
    mcq(`${n}-e4`, 'What should you do after a mistake?', ['Ignore it', 'Read the explanation and write a correct sentence', 'Stop studying'], 'Read the explanation and write a correct sentence', 'Correction is part of learning.', 'Corregir es parte del aprendizaje.'),
    gap(`${n}-e5`, 'Complete: I usually ___ English at 8 p.m.', 'study', 'Present simple for routine.', 'Presente simple para rutina.'),
    mcq(`${n}-e6`, 'A good B1 answer is…', ['one word only', 'a complete sentence with a reason', 'only in Spanish'], 'a complete sentence with a reason', 'Complete answers score better in speaking and writing.', 'Las respuestas completas funcionan mejor.'),
  ]
}

function pickCorrect(topic: string): string {
  if (topic.includes('past')) return 'I went to the park yesterday.'
  if (topic.includes('perfect') || topic.includes('ever')) return 'I have never been to London.'
  if (topic.includes('future') || topic.includes('going') || topic === 'will') return 'I am going to study tonight.'
  if (topic.includes('condition')) return 'If I study, I will pass.'
  if (topic.includes('passive')) return 'The letters are sent every morning.'
  if (topic.includes('relative') || topic.includes('who') || topic.includes('defining')) return 'This is the book that I bought.'
  return 'I live in Medellín and I study English every evening.'
}

function gapPrompt(topic: string): string {
  if (topic.includes('past')) return 'Yesterday I ___ (go) to the library.'
  if (topic.includes('perfect')) return 'I have ___ (finish) my homework.'
  if (topic.includes('passive')) return 'The email ___ (send) every Monday.'
  return 'She ___ (study) English three times a week.'
}

function gapAnswer(topic: string): string {
  if (topic.includes('past')) return 'went'
  if (topic.includes('perfect')) return 'finished'
  if (topic.includes('passive')) return 'is sent'
  return 'studies'
}

function topicReading(topic: string, _week: number, rich: boolean): string {
  const length = rich
    ? 'This week the class is building a strong base. '
    : 'This is a compact review class. '
  return `${length}Mafe is preparing for B1 Preliminary in June. She studies from 8 to 10 every evening. Today’s reading practises ${topic}. Last week she learned to write complete sentences and to give reasons. She still revises old vocabulary, because the exam is cumulative. In the text, notice the verbs, the linkers and the everyday words. After reading, answer the questions without looking back first, then check.`
}

function topicReadingQs(_topic: string, n: string): Exercise[] {
  return [
    tf(`${n}-r1`, 'Mafe studies only once a week.', 'False', 'She studies every evening.', 'Estudia cada noche.'),
    mcq(`${n}-r2`, 'Why does she revise old vocabulary?', ['Because the exam is cumulative', 'Because she dislikes new words', 'Because reading is optional'], 'Because the exam is cumulative', 'The exam mixes earlier language.', 'El examen mezcla lenguaje anterior.'),
    gap(`${n}-r3`, 'She studies from 8 to __.', '10', 'The text says 8 to 10.', 'El texto dice de 8 a 10.'),
  ]
}

function topicListening(topic: string, week: number): string {
  return `Hello. This is your listening practice for week ${week}. Today we are working on ${topic}. Listen for the main idea first. A student says she studies every evening, revises old words, and wants a high score in June. She finds listening difficult, so she listens twice, just like in the exam. At the end, she writes three new sentences.`
}

function topicListeningQs(_topic: string, n: string): Exercise[] {
  return [
    mcq(`${n}-l1`, 'When does the student study?', ['in the morning', 'every evening', 'only on Sundays'], 'every evening', 'She studies every evening.', 'Estudia cada noche.'),
    tf(`${n}-l2`, 'She listens only once.', 'False', 'She listens twice, like in the exam.', 'Escucha dos veces, como en el examen.'),
    gap(`${n}-l3`, 'She wants a high score in ___.', 'June', 'The speaker says June.', 'Dice June.'),
  ]
}

function topicSpeaking(topic: string): string[] {
  return [
    `Talk about ${topic} for one minute.`,
    'Give one personal example from your life in Medellín.',
    'What is easy and what is difficult about this topic?',
    'Ask and answer one follow-up question, as in Speaking Part 4.',
  ]
}

function topicWriting(topic: string, rich: boolean): string {
  const words = rich ? '90–110' : '80–100'
  return `Write ${words} words. Use today’s language (${topic}). Include one reason, one example and a clear ending. If this is a class day, start now and finish the draft carefully.`
}

function cumulativeQuiz(week: number, date: string): Exercise[] {
  const topics = []
  for (let w = 1; w <= week; w += 1) {
    topics.push(...weekPlan(w).classTopics)
  }
  const picked = topics.slice(-6)
  const base = picked.flatMap((topic, index) => topicExercises(topic, `${date}-q${index}`).slice(0, 1))
  const chunks = weeklyChunks(week, [], 5)
  const first = chunks[0]
  const second = chunks[1] ?? chunks[0]
  if (!first || !second) return base
  const blank = first.chunk.includes(' ') ? first.chunk.replace(first.chunk.split(' ')[0], '___') : '___'
  return [
    ...base,
    gap(
      `${date}-chunk-gap`,
      `Complete the chunk: ${blank}`,
      first.chunk.split(' ')[0],
      `The full chunk is “${first.chunk}”.`,
      `El chunk completo es “${first.chunk}”.`,
    ),
    mcq(
      `${date}-chunk-choice`,
      `Which chunk fits this idea: ${second.meaningEs}?`,
      [second.chunk, first.chunk, 'See you never'],
      second.chunk,
      `Use “${second.chunk}” for this situation.`,
      `Usa “${second.chunk}” en esta situación.`,
    ),
  ]
}

function cumulativeReading(week: number): { title: string; text: string; qs: Exercise[] } {
  const titles = []
  for (let w = 1; w <= week; w += 1) titles.push(weekPlan(w).titleEs)
  return {
    title: `Cumulative reading · weeks 1–${week}`,
    text: `This reading reviews the course so far: ${titles.join(', ')}. Mafe started with introductions and sentence structure. Then she added present, past and perfect forms, future plans, comparison, modals, conditionals, the passive, relative clauses and reported speech. She practises reading, writing, listening and speaking every week. The exam in June will mix all of these skills, so tonight she reads slowly, notices old grammar, and answers in full sentences.`,
    qs: [
      tf(`cum-${week}-1`, 'The course started with introductions.', 'True', 'Week 1 begins with introductions.', 'La semana 1 empieza con presentaciones.'),
      mcq(`cum-${week}-2`, 'Why does she review old skills?', ['The exam mixes everything', 'New skills are not useful', 'Reading is only for beginners'], 'The exam mixes everything', 'B1 Preliminary is cumulative.', 'El examen mezcla todo.'),
      gap(`cum-${week}-3`, 'The exam is in ___.', 'June', 'The plan ends in June.', 'El plan termina en junio.'),
    ],
  }
}

export function buildPlan(planStart: string, examDate: string): StudyDay[] {
  const mocks = new Map(mockSchedule(planStart, examDate).map((event) => [event.date, event]))
  const days = eachDay(planStart, examDate)
  let classCount = 0
  let weekClass = 0
  let currentWeek = 0
  return days.map((date, dayIndex) => {
    const week = Math.max(1, weekNumber(date, planStart))
    if (week !== currentWeek) {
      currentWeek = week
      weekClass = 0
    }
    const plan = weekPlan(week)
    if (date === examDate) {
      return {
        date,
        kind: 'exam',
        week,
        title: 'Exam day',
        titleEs: 'Día del examen',
        goalEs: 'Llegar con calma, documentos y una estrategia clara.',
        topicIds: ['exam-day'],
        blocks: [
          {
            id: 'exam',
            start: '20:00',
            end: '22:00',
            title: 'Exam day plan',
            kind: 'review',
            instructionsEs:
              'Si el examen es de día, usa la noche anterior para un repaso ligero. Hoy: documentos, descanso y confianza. Meta: 170.',
            explanation:
              'Check your ID, arrival time and the four papers. Breathe, read each instruction, and keep going. You have trained for this.',
            explanationEs: 'Revisa documento, hora de llegada y las cuatro pruebas. Respira y sigue adelante.',
            links: [RESOURCES.candidates, RESOURCES.format],
          },
        ],
      }
    }
    const mock = mocks.get(date)
    if (mock) {
      return {
        date,
        kind: 'mock',
        week,
        title: mock.titleEs,
        titleEs: mock.titleEs,
        goalEs: 'Medir tu nivel con un recurso oficial y registrar el puntaje.',
        topicIds: ['mock'],
        blocks: mockBlocks(date, mock.titleEs, mock.papers),
      }
    }
    if (isClassDay(date)) {
      const classIndex = Math.min(weekClass, 2)
      weekClass += 1
      classCount += 1
      const topic = plan.classTopics[classIndex] ?? plan.classTopics[0]
      const rich = classCount <= 18
      const authored = AUTHORED_CLASS_LIST[classCount - 1]
      const seed = authored
        ? {
            title: authored.title,
            titleEs: authored.titleEs,
            goalEs: authored.goalEs,
            explanation: authored.explanation,
            explanationEs: authored.explanationEs,
            exercises: authored.exercises,
            readingTitle: authored.readingTitle,
            reading: authored.reading,
            readingQs: authored.readingQs,
            listeningTitle: authored.listeningTitle,
            listening: authored.listening,
            listeningQs: authored.listeningQs,
            speaking: authored.speaking,
            writingTitle: authored.writingTitle,
            writing: authored.writing,
            writingNotes: authored.writingNotes,
          }
        : seedFor(topic, week, classIndex, rich)
      const homeworkEs = `Homework: cumulative quiz, listening on an external site, 8 words from a song or video, and a reading that reviews previous classes.`
      return {
        date,
        kind: 'class',
        week,
        title: seed.title,
        titleEs: seed.titleEs,
        goalEs: seed.goalEs,
        topicIds: [topic],
        blocks: classBlocks(date, seed, homeworkEs, week),
      }
    }
    const reading = cumulativeReading(week)
    return {
      date,
      kind: 'homework',
      week,
      title: `Homework · week ${week}`,
      titleEs: `Tarea · semana ${week}`,
      goalEs: 'Quiz acumulativo, listening externo, vocabulario de canción y lectura de repaso.',
      topicIds: [...plan.classTopics],
      blocks: homeworkBlocks(date, week, cumulativeQuiz(week, date), reading.title, reading.text, reading.qs, dayIndex),
    }
  })
}

const planCache = new Map<string, StudyDay[]>()

export function getDay(planStart: string, examDate: string, date: string): StudyDay | undefined {
  const cacheKey = `${planStart}|${examDate}`
  const cached = planCache.get(cacheKey) ?? buildPlan(planStart, examDate)
  planCache.set(cacheKey, cached)
  return cached.find((day) => day.date === date)
}
