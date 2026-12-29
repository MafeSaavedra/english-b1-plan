export const EXAM_OVERVIEW = {
  name: 'Cambridge B1 Preliminary',
  alsoKnownAs: 'PET',
  targetScale: 170,
  papers: [
    {
      name: 'Reading',
      time: '45 minutos',
      parts: '6 partes · 32 preguntas',
      detail:
        'Part 1: cinco textos cortos. Part 2: emparejar personas con textos. Part 3: texto largo con opción múltiple. Part 4: texto con oraciones faltantes. Part 5: cloze de vocabulario. Part 6: open cloze, una palabra por espacio.',
    },
    {
      name: 'Writing',
      time: '45 minutos',
      parts: '2 partes · unas 100 palabras cada una',
      detail:
        'Part 1: un email obligatorio. Part 2: eliges un article o un story. Cada parte vale 20 puntos.',
    },
    {
      name: 'Listening',
      time: 'unos 30 minutos',
      parts: '4 partes · 25 preguntas',
      detail:
        'Oyes cada grabación dos veces. Part 1: 7 grabaciones cortas. Part 2: 6 diálogos. Part 3: completar huecos. Part 4: entrevista con opción múltiple.',
    },
    {
      name: 'Speaking',
      time: '12–17 minutos',
      parts: '4 partes',
      detail:
        'Part 1: entrevista. Part 2: describir una foto durante un minuto. Part 3: conversación para llegar a un acuerdo. Part 4: conversación general sobre el mismo tema.',
    },
  ],
}

export const WRITING_CRITERIA = [
  {
    name: 'Content',
    es: 'Contenido',
    detail: '¿Respondiste todo lo que pide la tarea? El lector debe quedar bien informado.',
  },
  {
    name: 'Communicative Achievement',
    es: 'Logro comunicativo',
    detail: '¿El tono encaja con un email, un article o un story? ¿Mantienes la atención del lector?',
  },
  {
    name: 'Organisation',
    es: 'Organización',
    detail: '¿Hay párrafos, conectores y un orden claro de las ideas?',
  },
  {
    name: 'Language',
    es: 'Lenguaje',
    detail: '¿Usas gramática y vocabulario B1 con control, aunque haya errores que no impiden entender?',
  },
]

export const SPEAKING_CRITERIA = [
  'Grammar and Vocabulary',
  'Discourse Management',
  'Pronunciation',
  'Interactive Communication',
  'Global Achievement',
]

export const SCALE_NOTES = [
  '120–139: Certificado A2',
  '140–159: Pass, Grades B y C, nivel B1',
  '160–170: Grade A, Pass with Distinction, a veces con desempeño B2',
  'La meta de este plan es 170, el tope de la escala de B1 Preliminary.',
]
