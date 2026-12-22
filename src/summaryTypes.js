export const SUMMARY_TYPES = [
  { value: 'concise', label: 'Rezumat concis' },
  { value: 'detailed', label: 'Rezumat detaliat' },
  { value: 'exam_questions', label: 'Întrebări de examen' },
  { value: 'flashcards', label: 'Flashcards' },
  { value: 'simple', label: 'Explicat simplu' },
  { value: 'glossary', label: 'Glosar de termeni' },
]

export function getSummaryTypeLabel(value) {
  const type = SUMMARY_TYPES.find((item) => item.value === value)
  return type ? type.label : value
}
