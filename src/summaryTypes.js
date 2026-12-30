// Pașii în care înveți un curs și tipurile de rezumat din fiecare.
export const STEPS = [
  {
    name: 'Înțelege',
    hint: 'Pe scurt și cu exemple',
    types: [
      { value: 'simple', label: 'Simplu' },
      { value: 'concise', label: 'Concis' },
    ],
  },
  {
    name: 'Aprofundează',
    hint: 'Toate detaliile și termenii',
    types: [
      { value: 'detailed', label: 'Detaliat' },
      { value: 'glossary', label: 'Definiții' },
    ],
  },
  {
    name: 'Verifică-te',
    hint: 'Întrebări și fișa de examen',
    types: [
      { value: 'flashcards', label: 'Flashcards' },
      { value: 'exam_questions', label: 'Examen' },
    ],
  },
]

export const SUMMARY_TYPES = STEPS.flatMap((step) => step.types)

export function getSummaryTypeLabel(value) {
  const type = SUMMARY_TYPES.find((item) => item.value === value)
  return type ? type.label : value
}
