import { useState } from 'react'
import { summarizeDocument } from '../api'
import { splitCards, splitSections } from '../studyParts'
import { STEPS, SUMMARY_TYPES, getSummaryTypeLabel } from '../summaryTypes'
import ExamSheet from './ExamSheet'
import Flashcards from './Flashcards'
import Markdown from './Markdown'
import Sections from './Sections'
import TypeButton from './TypeButton'

function SummaryPanel({ doc, onChanged }) {
  // Pagina pornește de la rezumatul care se face acum sau de la primul gata făcut.
  const [summaryType, setSummaryType] = useState(
    () =>
      doc.generating[0] ??
      (SUMMARY_TYPES.find((type) => getSummary(type.value)) ?? SUMMARY_TYPES[0]).value,
  )
  const [showAll, setShowAll] = useState(false)
  const [requested, setRequested] = useState([])
  const [error, setError] = useState(null)
  const [copied, setCopied] = useState(false)

  const summary = getSummary(summaryType)
  const outdatedSummaries = doc.summaries.filter((item) => item.isOutdated)
  const isExam = summaryType === 'exam_questions'
  const cards = summary && !isExam && splitCards(summary.content)
  const sections = summary && !cards && splitSections(summary.content)
  const summarizing = isSummarizing(summaryType)

  function getSummary(type) {
    return doc.summaries.find((item) => item.summaryType === type)
  }

  // „requested” ține cererile de pe pagina asta, „generating” vine de la server.
  function isSummarizing(type) {
    return requested.includes(type) || doc.generating.includes(type)
  }

  function getState(type) {
    if (isSummarizing(type)) {
      return 'generating'
    }
    const saved = getSummary(type)
    if (!saved) {
      return 'new'
    }
    return saved.isOutdated ? 'outdated' : 'ready'
  }

  function chooseType(type) {
    setSummaryType(type)
    setShowAll(false)
    setError(null)
  }

  async function handleSummarize() {
    setRequested((types) => [...types, summaryType])
    setError(null)

    try {
      await summarizeDocument(doc.id, summaryType)
    } catch (err) {
      setError(`${getSummaryTypeLabel(summaryType)}: ${err.message}`)
    } finally {
      await onChanged()
      setRequested((types) => types.filter((type) => type !== summaryType))
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summary.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Nu am putut copia rezumatul.')
    }
  }

  function renderSummary() {
    // Un rezumat nou sau alt tip pornește din nou de la prima parte.
    const key = `${summaryType} ${summary.createdAt}`

    if (cards && !showAll) {
      return <Flashcards key={key} cards={cards} />
    }
    if (sections && isExam) {
      return <ExamSheet sections={sections} />
    }
    if (sections && !showAll) {
      return (
        <Sections
          key={key}
          sections={sections}
          onFinish={() => chooseType('flashcards')}
        />
      )
    }
    return <Markdown>{summary.content}</Markdown>
  }

  return (
    <section>
      <div className="steps">
        {STEPS.map((step) => (
          <div className="step" key={step.name}>
            <h2>{step.name}</h2>
            <p>{step.hint}</p>
            {step.types.map((type) => (
              <TypeButton
                key={type.value}
                label={type.label}
                state={getState(type.value)}
                selected={type.value === summaryType}
                onClick={() => chooseType(type.value)}
              />
            ))}
          </div>
        ))}
      </div>

      {outdatedSummaries.length > 0 && (
        <p className="notice">
          Ai corectat textul. Refă și:{' '}
          {outdatedSummaries
            .map((item) => getSummaryTypeLabel(item.summaryType))
            .join(', ')}
          .
        </p>
      )}

      {summary && !summarizing && (
        <div className="panel-tools">
          <h2>{getSummaryTypeLabel(summaryType)}</h2>
          {(cards || (sections && !isExam)) && (
            <button type="button" onClick={() => setShowAll(!showAll)}>
              {showAll ? 'Arată pe rând' : 'Arată tot'}
            </button>
          )}
          <button type="button" onClick={handleCopy}>
            {copied ? 'Copiat ✓' : 'Copiază'}
          </button>
          <button
            type="button"
            className={summary.isOutdated ? 'primary' : ''}
            onClick={handleSummarize}
          >
            Regenerează
          </button>
        </div>
      )}

      <div className="panel">
        {summarizing ? (
          <p className="working" role="status">
            AI-ul citește cursul și scrie. Poate dura până la un minut, timp în care
            poți ieși din pagină.
          </p>
        ) : summary ? (
          renderSummary()
        ) : (
          <div className="empty">
            <p>Nu ai încă „{getSummaryTypeLabel(summaryType)}” pentru acest curs.</p>
            <button type="button" className="primary" onClick={handleSummarize}>
              Fă-l acum
            </button>
          </div>
        )}

        {error && <p className="error">{error}</p>}
      </div>
    </section>
  )
}

export default SummaryPanel
