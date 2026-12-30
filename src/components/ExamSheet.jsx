import Markdown from './Markdown'

// Toate subiectele pe ecran, pe culori, de la cele mai importante în jos.
function ExamSheet({ sections }) {
  return (
    <div className="exam-sheet">
      <p>
        AI-ul a ales subiectele după cât insistă cursul pe ele, nu știe ce va da
        profesorul.
      </p>
      {sections.map((section) => (
        <section key={section}>
          <Markdown>{section}</Markdown>
        </section>
      ))}
    </div>
  )
}

export default ExamSheet
