import ReactMarkdown from 'react-markdown'
import rehypeKatex from 'rehype-katex'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import 'katex/dist/katex.min.css'

// Formulele se scriu între $$. Un singur $ rămâne text: „costă 5$”.
const remarkPlugins = [remarkGfm, [remarkMath, { singleDollarTextMath: false }]]
const rehypePlugins = [[rehypeKatex, { strict: false }]]

// O formulă singură pe rând se afișează mare și centrată,
// dar pentru asta $$ trebuie să stea pe rânduri separate.
function putFormulasOnOwnLines(text) {
  return text.replace(
    /^([ \t]*)\$\$([^$\n]+)\$\$[ \t]*$/gm,
    (_, indent, formula) => `${indent}$$\n${indent}${formula}\n${indent}$$`,
  )
}

function Markdown({ children }) {
  return (
    <div className="markdown">
      <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins}>
        {putFormulasOnOwnLines(children)}
      </ReactMarkdown>
    </div>
  )
}

export default Markdown
