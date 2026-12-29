import { useState } from 'react'
import { summarizeDocument } from '../api'
import { SUMMARY_TYPES, getSummaryTypeLabel } from '../summaryTypes'
import Markdown from './Markdown'

function SummaryPanel({ doc, onChanged }) {
  const [summaryType, setSummaryType] = useState('concise')
  const [summarizing, setSummarizing] = useState(false)
  const [error, setError] = useState(null)
  const [copied, setCopied] = useState(false)

  const currentSummary = doc.summaries.find(
    (summary) => summary.summaryType === summaryType,
  )

  function hasSummary(type) {
    return doc.summaries.some((summary) => summary.summaryType === type)
  }

  async function handleSummarize() {
    setSummarizing(true)
    setError(null)

    try {
      await summarizeDocument(doc.id, summaryType)
      onChanged()
    } catch (err) {
      setError(err.message)
    } finally {
      setSummarizing(false)
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(currentSummary.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Nu am putut copia rezumatul.')
    }
  }

  return (
    <section className="summary-panel">
      <h2>Rezumate</h2>

      <div className="summary-actions">
        <select
          value={summaryType}
          onChange={(event) => setSummaryType(event.target.value)}
          disabled={summarizing}
        >
          {SUMMARY_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
              {hasSummary(type.value) ? ' ✓' : ''}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="primary"
          onClick={handleSummarize}
          disabled={summarizing}
        >
          {summarizing
            ? 'Se generează...'
            : currentSummary
              ? 'Regenerează'
              : 'Rezumă'}
        </button>
        {currentSummary && (
          <button type="button" onClick={handleCopy} disabled={summarizing}>
            {copied ? 'Copiat ✓' : 'Copiază'}
          </button>
        )}
      </div>

      {error && <p className="error">{error}</p>}

      {currentSummary ? (
        <div className="summary">
          <p className="summary-type">
            {getSummaryTypeLabel(currentSummary.summaryType)} ·{' '}
            {new Date(currentSummary.createdAt).toLocaleString('ro-RO')}
          </p>
          {currentSummary.isOutdated && (
            <p className="text-hint">
              Textul a fost corectat după acest rezumat. Apasă „Regenerează”.
            </p>
          )}
          <Markdown>{currentSummary.content}</Markdown>
        </div>
      ) : (
        <p className="summary-empty">
          Nu ai încă „{getSummaryTypeLabel(summaryType)}” pentru acest document.
          Apasă „Rezumă”.
        </p>
      )}
    </section>
  )
}

export default SummaryPanel
