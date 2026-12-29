import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export function ModelAnswer({ text }: { text: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="translation-wrap">
      <button className="text-toggle" type="button" onClick={() => setOpen((value) => !value)}>
        <ChevronDown size={15} />
        {open ? 'Ocultar ejemplo de respuesta' : 'Ejemplo de respuesta'}
      </button>
      {open && (
        <div className="model-panel">
          <p>{text}</p>
        </div>
      )}
    </div>
  )
}
