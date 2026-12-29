import { Languages } from 'lucide-react'
import { useState } from 'react'
import { translationParagraphs } from '../content/timelineTranslate'

export function TranslationToggle({ text }: { text: string }) {
  const [open, setOpen] = useState(false)
  const paragraphs = translationParagraphs(text)

  return (
    <div className="translation-wrap">
      <button className="text-toggle" type="button" onClick={() => setOpen((value) => !value)}>
        <Languages size={15} />
        {open ? 'Ocultar traducción' : 'Ver traducción'}
      </button>
      {open && (
        <div className="translation-panel">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}
    </div>
  )
}
