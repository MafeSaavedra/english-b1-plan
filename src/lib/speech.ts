import type { ListeningLine, SpeakerGender } from '../types'

const FEMALE_HINT =
  /female|woman|samantha|karen|moira|fiona|victoria|serena|kate|susan|zira|hazel|martha|tessa|veena|salli|joanna|kimberly|ivy|kendra|nicole|emma|amy|olivia|google uk english female|microsoft zira|microsoft hazel|microsoft susan/i
const MALE_HINT =
  /male|\bman\b|daniel|alex|fred|oliver|arthur|george|david|james|ryan|thomas|mark|google uk english male|microsoft david|microsoft mark|microsoft george|microsoft ryan/i

export interface SpeakerVoice {
  voice: SpeechSynthesisVoice | null
  pitch: number
  rate: number
}

let playToken = 0

function englishVoices(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  const english = voices.filter((voice) => voice.lang.toLowerCase().startsWith('en'))
  const gb = english.filter((voice) => voice.lang.toLowerCase().includes('gb'))
  const us = english.filter((voice) => voice.lang.toLowerCase().includes('us'))
  const rest = english.filter((voice) => !gb.includes(voice) && !us.includes(voice))
  return [...gb, ...us, ...rest]
}

function guessGender(voice: SpeechSynthesisVoice): SpeakerGender | 'unknown' {
  const label = `${voice.name} ${voice.voiceURI}`
  if (FEMALE_HINT.test(label) && !MALE_HINT.test(label)) return 'female'
  if (MALE_HINT.test(label) && !FEMALE_HINT.test(label)) return 'male'
  if (FEMALE_HINT.test(label)) return 'female'
  if (MALE_HINT.test(label)) return 'male'
  return 'unknown'
}

export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!('speechSynthesis' in window)) return Promise.resolve([])
  const current = window.speechSynthesis.getVoices()
  if (current.length) return Promise.resolve(current)
  return new Promise((resolve) => {
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      window.speechSynthesis.removeEventListener('voiceschanged', finish)
      resolve(window.speechSynthesis.getVoices())
    }
    window.speechSynthesis.addEventListener('voiceschanged', finish)
    window.setTimeout(finish, 900)
  })
}

function pickVoice(
  pool: SpeechSynthesisVoice[],
  used: Set<string>,
  gender: SpeakerGender,
): SpeechSynthesisVoice | null {
  const unused = pool.filter((voice) => !used.has(voice.voiceURI || voice.name))
  const gendered = unused.filter((voice) => guessGender(voice) === gender)
  const chosen = gendered[0] ?? unused[0] ?? pool.find((voice) => guessGender(voice) === gender) ?? pool[0] ?? null
  if (chosen) used.add(chosen.voiceURI || chosen.name)
  return chosen
}

export function assignSpeakerVoices(
  lines: Array<Pick<ListeningLine, 'speaker' | 'gender'>>,
  voices: SpeechSynthesisVoice[],
): Record<string, SpeakerVoice> {
  const pool = englishVoices(voices)
  const speakers: Array<{ speaker: string; gender: SpeakerGender }> = []
  for (const line of lines) {
    if (!speakers.some((item) => item.speaker === line.speaker)) {
      speakers.push({ speaker: line.speaker, gender: line.gender })
    }
  }
  const used = new Set<string>()
  const assignment: Record<string, SpeakerVoice> = {}
  speakers.forEach((speaker) => {
    assignment[speaker.speaker] = {
      voice: pickVoice(pool, used, speaker.gender),
      pitch: 1,
      rate: 0.92,
    }
  })
  const assigned = speakers.map((speaker) => assignment[speaker.speaker]?.voice?.voiceURI || assignment[speaker.speaker]?.voice?.name || '')
  const uniqueVoices = new Set(assigned.filter(Boolean)).size
  if (speakers.length > 1 && uniqueVoices < speakers.length) {
    speakers.forEach((speaker, index) => {
      assignment[speaker.speaker] = {
        voice: assignment[speaker.speaker]?.voice ?? pool[0] ?? null,
        pitch: index === 0 ? 1.3 : index === 1 ? 0.8 : 1.05,
        rate: index === 0 ? 1 : index === 1 ? 0.84 : 0.92,
      }
    })
  }
  return assignment
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function speakUtterance(text: string, profile: SpeakerVoice): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve()
      return
    }
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = profile.voice?.lang || 'en-GB'
    utterance.voice = profile.voice
    utterance.pitch = profile.pitch
    utterance.rate = profile.rate
    utterance.onend = () => resolve()
    utterance.onerror = () => resolve()
    window.speechSynthesis.speak(utterance)
  })
}

export function stopSpeech(): void {
  playToken += 1
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

export function speak(text: string): void {
  stopSpeech()
  if (!('speechSynthesis' in window)) return
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-GB'
  utterance.rate = 0.92
  window.speechSynthesis.speak(utterance)
}

export async function speakDialogue(lines: ListeningLine[]): Promise<void> {
  stopSpeech()
  const token = playToken
  const voices = await loadVoices()
  if (token !== playToken) return
  const assignment = assignSpeakerVoices(lines, voices)
  for (const line of lines) {
    if (token !== playToken) return
    await speakUtterance(line.text, assignment[line.speaker] ?? { voice: null, pitch: 1, rate: 0.92 })
    if (token !== playToken) return
    await wait(480)
  }
}

export async function speakListeningLine(line: ListeningLine, lines: ListeningLine[]): Promise<void> {
  stopSpeech()
  const token = playToken
  const voices = await loadVoices()
  if (token !== playToken) return
  const assignment = assignSpeakerVoices(lines, voices)
  await speakUtterance(line.text, assignment[line.speaker] ?? { voice: null, pitch: 1, rate: 0.92 })
}
