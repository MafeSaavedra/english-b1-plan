import type { ExternalLink } from '../types'

export const RESOURCES = {
  format: {
    label: 'Formato oficial B1 Preliminary',
    url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/',
    noteEs: 'Página oficial con las cuatro pruebas, tiempos y partes.',
  },
  preparation: {
    label: 'Preparación oficial B1 Preliminary',
    url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/preparation/',
    noteEs: 'Muestras digitales, papers, handbook y lista de vocabulario.',
  },
  handbook: {
    label: 'Handbook for teachers (PDF)',
    url: 'https://www.cambridgeenglish.org/Images/168150-b1-preliminary-teachers-handbook.pdf',
    noteEs: 'Formato, consejos por tarea y criterios de evaluación.',
  },
  candidates: {
    label: 'Information for candidates (PDF)',
    url: 'https://www.cambridgeenglish.org/images/557770-b1-preliminary-information-for-candidates.pdf',
    noteEs: 'Guía breve para el día del examen.',
  },
  vocabList: {
    label: 'B1 Preliminary vocabulary list (PDF)',
    url: 'https://www.cambridgeenglish.org/Images/506887-b1-preliminary-vocabulary-list.pdf',
    noteEs: 'Lista oficial de vocabulario B1 Preliminary, agosto 2025.',
  },
  samplePapers: {
    label: 'Sample papers B1 Preliminary (ZIP)',
    url: 'https://www.cambridgeenglish.org/Images/504344-b1-preliminary-sample-papers.zip',
    noteEs: 'Papers oficiales en papel, con speaking de muestra.',
  },
  digitalListening: {
    label: 'Digital Listening Sample Test',
    url: 'https://ceq.inspera.com/player/?assessmentRunId=539335544&context=exam',
    noteEs: 'Muestra digital oficial de Listening, unos 30 minutos.',
  },
  digitalReading: {
    label: 'Digital Reading Sample Test',
    url: 'https://ceq.inspera.com/player/?assessmentRunId=539335400&context=exam',
    noteEs: 'Muestra digital oficial de Reading, 45 minutos.',
  },
  digitalWriting: {
    label: 'Digital Writing Sample Test',
    url: 'https://ceq.inspera.com/player/?assessmentRunId=539335617&context=exam',
    noteEs: 'Muestra digital oficial de Writing, 45 minutos.',
  },
  listeningKey: {
    label: 'Listening sample answer key',
    url: 'https://www.cambridgeenglish.org/Images/697387-b1-preliminary-listening-sample-1-answer-key.pdf',
    noteEs: 'Clave de respuestas de la muestra de Listening.',
  },
  listeningTape: {
    label: 'Listening sample tapescript',
    url: 'https://www.cambridgeenglish.org/Images/697386-b1-preliminary-listening-sample-test-1-tapescript.pdf',
    noteEs: 'Transcripción de la muestra de Listening.',
  },
  readingKey: {
    label: 'Reading sample answer key',
    url: 'https://www.cambridgeenglish.org/Images/697388-b1-preliminary-reading-sample-test-1-answer-key.pdf',
    noteEs: 'Clave de respuestas de la muestra de Reading.',
  },
  handbookAudio: {
    label: 'Audio del handbook (Listening)',
    url: 'https://www.cambridgeenglish.org/Images/505234-b1-preliminary-handbook-for-teachers-listening-audio-files.mp3',
    noteEs: 'Audio oficial del sample paper del handbook.',
  },
  speakingComments: {
    label: 'Speaking sample: Kenza and Mohammed',
    url: 'https://www.cambridgeenglish.org/Images/603213-kenza-and-mohammed-b1-preliminary.pdf',
    noteEs: 'Comentarios de examinadores sobre una prueba oral de muestra.',
  },
  scale: {
    label: 'Cambridge English Scale',
    url: 'https://www.cambridgeenglish.org/exams-and-tests/cambridge-english-scale/',
    noteEs: 'Cómo se informan los resultados y las notas.',
  },
  scalePdf: {
    label: 'Convertir puntajes de práctica',
    url: 'https://www.cambridgeenglish.org/images/210434-converting-practice-test-scores-to-cambridge-english-scale-scores.pdf',
    noteEs: 'Tablas orientativas de papers de práctica a la escala Cambridge.',
  },
  writeImprove: {
    label: 'Write & Improve',
    url: 'https://writeandimprove.com/',
    noteEs: 'Herramienta gratuita de Cambridge para recibir feedback de writing.',
  },
  writeImproveHelp: {
    label: 'Cómo usar Write & Improve',
    url: 'https://help.writeandimprove.com/en/articles/1431965-how-can-i-start-to-write-improve',
    noteEs: 'Guía corta para enviar un texto y leer el feedback.',
  },
  testYourEnglish: {
    label: 'Test Your English',
    url: 'https://www.cambridgeenglish.org/test-your-english/',
    noteEs: 'Test corto oficial para ubicar tu nivel general.',
  },
  learners: {
    label: 'Cambridge English learners',
    url: 'https://www.cambridgeenglish.org/learners/',
    noteEs: 'Actividades gratuitas para estudiantes.',
  },
  dictionary: {
    label: 'Cambridge Dictionary',
    url: 'https://dictionary.cambridge.org/dictionary/english/',
    noteEs: 'Diccionario con pronunciación y ejemplos.',
  },
  bbcSix: {
    label: 'BBC 6 Minute English',
    url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
    noteEs: 'Audios cortos con transcripción, ideales para B1.',
  },
  bbcListening: {
    label: 'BBC The Listening Room',
    url: 'https://www.bbc.co.uk/learningenglish/english/features/the_listening_room',
    noteEs: 'Noticias intermedias con glosario y preguntas.',
  },
  bbcReading: {
    label: 'BBC The Reading Room',
    url: 'https://www.bbc.co.uk/learningenglish/english/features/the_reading_room',
    noteEs: 'Lecturas intermedias con vocabulario y preguntas.',
  },
  bbcLower: {
    label: 'BBC Lower Intermediate course',
    url: 'https://www.bbc.com/learningenglish/english/course/lower-intermediate',
    noteEs: 'Curso B1 con listening, reading y gramática.',
  },
  britishListening: {
    label: 'British Council B1 listening',
    url: 'https://learnenglish.britishcouncil.org/free-resources/listening/b1',
    noteEs: 'Lecciones B1 con audio y tareas de comprensión.',
  },
  britishReading: {
    label: 'British Council B1 reading',
    url: 'https://learnenglish.britishcouncil.org/free-resources/reading/b1',
    noteEs: 'Lecturas B1 con ejercicios.',
  },
  examEnglish: {
    label: 'Exam English PET practice',
    url: 'https://www.examenglish.com/PET/index.php',
    noteEs: 'Práctica gratuita por partes del Preliminary.',
  },
  floJoe: {
    label: 'Flo-Joe Preliminary',
    url: 'https://www.flo-joe.co.uk/preliminaryenglish/',
    noteEs: 'Ejercicios extra de estilo Preliminary.',
  },
  b2: {
    label: 'B2 First preparation',
    url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/preparation/',
    noteEs: 'Cuando termines PET, aquí empieza B2 First.',
  },
} as const satisfies Record<string, ExternalLink>

export const LISTENING_ROTATION: ExternalLink[] = [
  RESOURCES.bbcSix,
  RESOURCES.britishListening,
  RESOURCES.bbcListening,
  RESOURCES.bbcLower,
  RESOURCES.examEnglish,
  RESOURCES.floJoe,
  RESOURCES.digitalListening,
  RESOURCES.learners,
]

export const READING_ROTATION: ExternalLink[] = [
  RESOURCES.bbcReading,
  RESOURCES.britishReading,
  RESOURCES.examEnglish,
  RESOURCES.digitalReading,
]
