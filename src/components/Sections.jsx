import { useRef, useState } from 'react'
import Markdown from './Markdown'
import Progress from './Progress'

function Sections({ sections, onFinish }) {
  const [position, setPosition] = useState(0)
  const top = useRef(null)
  const isLast = position === sections.length - 1

  function goTo(newPosition) {
    setPosition(newPosition)
    top.current.scrollIntoView({ block: 'nearest' })
  }

  return (
    <>
      <div ref={top}>
        <Progress name="Partea" position={position + 1} total={sections.length} />
      </div>

      <Markdown>{sections[position]}</Markdown>

      <div className="actions">
        <button
          type="button"
          onClick={() => goTo(position - 1)}
          disabled={position === 0}
        >
          Înapoi
        </button>
        <button
          type="button"
          className="primary"
          onClick={() => (isLast ? onFinish() : goTo(position + 1))}
        >
          {isLast ? 'Gata, verifică-te' : 'Am înțeles, mai departe'}
        </button>
      </div>
    </>
  )
}

export default Sections
