import assert from 'node:assert/strict'
import test from 'node:test'
import { splitCards, splitSections } from './studyParts.js'

test('a long summary is split at its headings, without the main title', () => {
  const text = '# Rezumat\n## 1. Idee\nText\n### Detaliu\nmai mult\n## 2. Cod\n```\n# comentariu\n```'

  assert.deepEqual(splitSections(text), [
    '## 1. Idee\nText\n### Detaliu\nmai mult',
    '## 2. Cod\n```\n# comentariu\n```',
  ])
})

test('the text before the first heading is kept', () => {
  assert.deepEqual(splitSections('Introducere\n## A\nunu\n## B\ndoi'), [
    'Introducere',
    '## A\nunu',
    '## B\ndoi',
  ])
})

test('a text without several headings is not split', () => {
  assert.equal(splitSections('- unu\n- doi'), null)
  assert.equal(splitSections('# Titlu\ntext'), null)
})

test('questions and answers become cards', () => {
  const text =
    '# Flashcards\n\n**Întrebare:** Ce e **un foton**?\n\n**Răspuns:** O cuantă: $$E = h\\nu$$\n\n---\n\n2. **Întrebare 2**: De ce?\n\n**Răspuns:** Pentru că.'

  assert.deepEqual(splitCards(text), [
    { question: 'Ce e **un foton**?', answer: 'O cuantă: $$E = h\\nu$$' },
    { question: 'De ce?', answer: 'Pentru că.' },
  ])
})

test('incomplete or different text does not become cards', () => {
  assert.equal(splitCards('Text obișnuit'), null)
  assert.equal(splitCards('**Întrebare:** Ce?\n\n**Răspuns:** Da.\n\n**Întrebare:** Și?'), null)
  assert.equal(splitCards('**Întrebare:** Ce?\n\n**Răspuns:**'), null)
})
