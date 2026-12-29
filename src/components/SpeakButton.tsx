import { Volume2 } from 'lucide-react'
import { speak } from '../lib/speech'

export function SpeakButton({ text }: { text: string }) {
  return (
    <button className="icon-btn" type="button" aria-label="Escuchar pronunciación" onClick={() => speak(text)}>
      <Volume2 size={16} />
    </button>
  )
}
