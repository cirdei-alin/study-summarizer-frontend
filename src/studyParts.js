// Împarte textul scris de AI în bucăți ușor de învățat.
// Dacă textul nu are forma așteptată, funcțiile întorc null și se arată întreg.

export function splitSections(text) {
  const lines = text.split('\n')
  const headings = []
  let insideCode = false

  lines.forEach((line, index) => {
    if (line.trimStart().startsWith('```')) {
      insideCode = !insideCode
    }
    const match = insideCode ? null : line.match(/^(#{1,3}) /)
    if (match) {
      headings.push({ index, level: match[1].length })
    }
  })

  // Folosim cel mai mare nivel de titlu care apare de cel puțin două ori.
  const level = [1, 2, 3].find(
    (item) => headings.filter((heading) => heading.level === item).length > 1,
  )
  if (!level) {
    return null
  }

  const starts = headings
    .filter((heading) => heading.level <= level)
    .map((heading) => heading.index)

  const sections = [0, ...starts]
    .map((start, i) => lines.slice(start, starts[i]).join('\n').trim())
    .filter((section) => section.replace(/^#{1,3} .*/, '').trim() !== '')

  return sections.length > 1 ? sections : null
}

export function splitCards(text) {
  const [, ...chunks] = text.split(/\*\*[ÎI]ntrebare[^*]*\*\*:?/i)
  const cards = chunks.map((chunk) =>
    chunk
      .split(/\*\*R[ăa]spuns[^*]*\*\*:?/i)
      // Scoatem ce rămâne între carduri: linii, titluri și numere de listă.
      .map((part) => part.replace(/(\n\s*(-{3,}|#+ .*|\d+[.)]|[-*]))+\s*$/, '').trim()),
  )

  if (cards.length === 0 || cards.some((card) => card.length !== 2 || card.includes(''))) {
    return null
  }
  return cards.map(([question, answer]) => ({ question, answer }))
}
