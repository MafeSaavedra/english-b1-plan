import { linesForScript, scriptFromLines } from './listeningDialogues'
import { translateTimelineText } from './timelineTranslate'
import type { StudyDay, TimelineBlock } from '../types'

const STEPS: Record<string, string[]> = {
  warmup: [
    'Saluda en voz alta y di cómo te sientes.',
    'Di una idea de la clase anterior.',
    'Usa una palabra de la semana en una oración.',
    'Repite tu presentación en voz alta, despacio.',
  ],
  explain: [
    'Lee la explicación en voz baja y luego en voz alta.',
    'Subraya un ejemplo.',
    'Escribe dos oraciones sobre ti usando la regla de hoy.',
    'Di esas oraciones en voz alta, despacio.',
  ],
  practice: [
    'Haz los ejercicios sin mirar la explicación.',
    'Pulsa Corregir solo cuando hayas terminado.',
    'Lee el feedback de cada respuesta.',
    'Reescribe una oración correcta para cada error.',
  ],
  listening: [
    'Escucha una vez para la idea general, sin abrir la transcripción.',
    'Escucha otra vez y responde las preguntas.',
    'Corrige y revisa lo que no entendiste.',
    'Abre la transcripción o Ver traducción solo si lo necesitas.',
  ],
  reading: [
    'Lee el texto una vez para la idea general.',
    'Lee otra vez para los detalles.',
    'Responde las preguntas sin mirar el texto primero.',
    'Abre Ver traducción solo si una frase no quedó clara.',
  ],
  speaking: [
    'Lee las preguntas y elige con qué vas a empezar.',
    'Pulsa Empezar y habla sin leer un texto escrito.',
    'Responde con oraciones completas y una razón.',
    'Si puedes, grábate y escúchate una vez.',
  ],
  writing: [
    'Lee la tarea y las notas.',
    'Escribe el texto en el recuadro.',
    'Revisa que respondiste cada punto de la tarea.',
    'Revisa la lista de criterios antes de terminar.',
  ],
  quiz: [
    'Haz el quiz sin ayuda.',
    'Responde todas las preguntas.',
    'Pulsa Corregir al final.',
    'Anota un error para repasarlo mañana.',
  ],
  vocab: [
    'Abre la búsqueda y elige la canción o el video.',
    'Escucha dos veces.',
    'Extrae 8 palabras nuevas.',
    'Escribe el significado y una oración con cada una en el recuadro.',
  ],
  mock: [
    'Prepara cronómetro, papel y los enlaces.',
    'Haz la prueba con el tiempo indicado.',
    'Corrige con la clave cuando exista.',
    'Registra el puntaje en este bloque.',
  ],
  review: [
    'Revisa los errores de hoy.',
    'Elige tres palabras para reutilizar mañana.',
    'Escribe esas tres oraciones en el recuadro.',
    'Marca el día como hecho y para a las 10 p. m.',
  ],
}

function translationFor(block: TimelineBlock): string | undefined {
  const parts: string[] = []
  if (block.explanation) parts.push(translateTimelineText(block.explanation))
  if (block.reading?.text) parts.push(translateTimelineText(block.reading.text))
  if (block.listening?.lines.length) {
    parts.push(block.listening.lines.map((item) => `${item.speaker}: ${item.translationEs}`).join('\n\n'))
  }
  if (block.speaking?.prompts.length) {
    parts.push(block.speaking.prompts.map((prompt) => translateTimelineText(prompt)).join('\n\n'))
  }
  if (block.writing?.prompt) parts.push(translateTimelineText(block.writing.prompt))
  return parts.length ? parts.join('\n\n') : undefined
}

function modelFor(block: TimelineBlock): string | undefined {
  if (block.kind === 'explain' && block.explanation?.includes('My name is Mafe')) {
    return 'My name is Mafe. I live in Medellín. I am learning English because I want to pass B1 Preliminary. I study in the evening.'
  }
  if (block.kind === 'explain') {
    return 'I usually study English at 8 p.m. I don’t study in the morning. Tonight I am going to write two sentences and say them aloud.'
  }
  if (block.kind === 'speaking') {
    return 'In my opinion, this topic is useful. For example, I practise it every evening. It depends on the day, but I try to speak for one minute.'
  }
  if (block.kind === 'writing') {
    return 'Hi Laura, thanks for your email. I’m writing to tell you about my week. I study English from 8 to 10, and I’m looking forward to your reply. Best wishes, Mafe'
  }
  if (block.kind === 'warmup') {
    return 'I feel ready. Last class I learned to introduce myself. This week I can say: I’m looking forward to the next class.'
  }
  return undefined
}

function needsWriteBox(block: TimelineBlock): boolean {
  return (
    block.kind === 'explain' ||
    block.kind === 'vocab' ||
    block.kind === 'review' ||
    (block.kind === 'listening' && Boolean(block.listening?.externalUrl))
  )
}

export function guideBlock(block: TimelineBlock, includeTranslation = false): TimelineBlock {
  const listening = block.listening
    ? {
        ...block.listening,
        lines: block.listening.lines?.length ? block.listening.lines : linesForScript(block.listening.script),
        script: block.listening.lines?.length ? scriptFromLines(block.listening.lines) : block.listening.script,
      }
    : undefined
  const next = { ...block, listening }
  const explanationTranslationEs = includeTranslation && next.explanation ? translateTimelineText(next.explanation) : undefined
  const readingTranslationEs = includeTranslation && next.reading?.text ? translateTimelineText(next.reading.text) : undefined
  const listeningTranslationEs =
    includeTranslation && next.listening?.lines.length
      ? next.listening.lines.map((item) => `${item.speaker}: ${item.translationEs}`).join('\n\n')
      : undefined
  const speakingTranslationEs =
    includeTranslation && next.speaking?.prompts.length
      ? next.speaking.prompts.map((prompt) => translateTimelineText(prompt)).join('\n\n')
      : undefined
  const writingTranslationEs = includeTranslation && next.writing?.prompt ? translateTimelineText(next.writing.prompt) : undefined
  const steps = [...(STEPS[block.kind] ?? [
    'Lee la tarea con calma.',
    'Haz la actividad en inglés primero.',
    'Revisa lo que no quedó claro.',
  ])]
  if (!includeTranslation && block.kind === 'listening') {
    steps[3] = 'Abre la transcripción solo después de responder.'
  }
  if (!includeTranslation && block.kind === 'reading') {
    steps[3] = 'Vuelve al texto solo para revisar una respuesta.'
  }
  return {
    ...next,
    stepsEs: steps,
    translationEs: includeTranslation ? translationFor(next) : undefined,
    explanationTranslationEs,
    readingTranslationEs,
    listeningTranslationEs,
    speakingTranslationEs,
    writingTranslationEs,
    modelAnswer: modelFor(next),
    writeBox: needsWriteBox(next),
  }
}

export function guideDay(day: StudyDay, includeTranslation = false): StudyDay {
  return { ...day, blocks: day.blocks.map((block) => guideBlock(block, includeTranslation)) }
}
