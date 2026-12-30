import katex from 'katex'
import 'katex/dist/katex.min.css'

// Arată textul exact ca în fișier („2*3*4”, „__init__”) și desenează doar
// formulele dintre $$. O formulă singură pe rând apare mare și centrată.
function PlainText({ children }) {
  const parts = children.split(/\$\$([\s\S]+?)\$\$/)

  function drawFormula(formula, index) {
    const isAlone =
      /(^|\n)[ \t]*$/.test(parts[index - 1]) &&
      /^[ \t]*(\n|$)/.test(parts[index + 1])

    return katex.renderToString(formula, {
      displayMode: isAlone,
      throwOnError: false,
      strict: false,
    })
  }

  // După split, pozițiile pare sunt text, iar cele impare sunt formule.
  return (
    <div className="plain-text">
      {parts.map((part, index) =>
        index % 2 === 0 ? (
          part
        ) : (
          <span
            key={index}
            dangerouslySetInnerHTML={{ __html: drawFormula(part, index) }}
          />
        ),
      )}
    </div>
  )
}

export default PlainText
