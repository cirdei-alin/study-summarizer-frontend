import { isPhoto } from '../fileTypes'

const LABELS = { pdf: 'PDF', docx: 'Word', txt: 'TXT' }

function FileTag({ fileType }) {
  if (isPhoto(fileType)) {
    return <span className="tag tag-photo">Poză</span>
  }
  return (
    <span className={`tag tag-${fileType}`}>{LABELS[fileType] ?? fileType}</span>
  )
}

export default FileTag
