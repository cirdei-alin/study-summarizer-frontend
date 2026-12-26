import ReactMarkdown from 'react-markdown'
import rehypeKatex from 'rehype-katex'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import 'katex/dist/katex.min.css'

// Formulele se scriu între $$. Un singur $ rămâne text: „costă 5$”.
const remarkPlugins = [remarkGfm, [remarkMath, { singleDollarTextMath: false }]]
const rehypePlugins = [[rehypeKatex, { strict: false }]]

function Markdown({ children }) {
  return (
    <div className="markdown">
      <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins}>
        {children}
      </ReactMarkdown>
    </div>
  )
}

export default Markdown
