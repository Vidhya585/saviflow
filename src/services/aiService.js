import { saviyntKnowledge } from '../data/saviyntKnowledge'
import { pdfChunks } from '../data/pdfChunks'
const stopWords = [

  'what',
  'does',
  'is',
  'the',
  'a',
  'an',
  'to',
  'of',
  'for',
  'and',
  'in',
  'on',
  'with'

]
function normalize(text) {

  return text
    .toLowerCase()
    .replaceAll(' ', '')
    .replaceAll('(', '')
    .replaceAll(')', '')

}
function findAnswer(section, q) {

  for (const item of section) {

    if (
      item.keywords?.some(
        keyword =>
          q.includes(keyword.toLowerCase()) ||
          keyword.toLowerCase().includes(q)
      )
    ) {

      return item.answer

    }

  }

  return null

}

export function findChunks(q) {
  const results = []
const words = q
  .split(' ')
  .filter(
    word =>
      !stopWords.includes(word)
  )

  for (const chunk of pdfChunks) {

let score = 0

for (const word of words) {

  if (

    chunk.keywords?.some(

      keyword =>

        normalize(keyword)
          .includes(
            normalize(word)
          )

    )

  ) {

    score += 5

  }

  if (

    normalize(chunk.title)
      .includes(
        normalize(word)
      )

  ) {

    score += 3

  }

  if (

    normalize(chunk.text)
      .includes(
        normalize(word)
      )

  ) {

    score += 1

  }

}

if (score >= 2) {

  results.push({
    chunk,
    score
  })

}

  }
results.sort(
  (a, b) =>
    b.score - a.score
)
  return results.slice(0, 3)

}
export function askAI(question) {

  const q = question.toLowerCase()
  let answer
const chunks = findChunks(q)

if (chunks.length > 0) {

  return chunks
    .map(
      item =>

`${item.chunk.title}

${item.chunk.text}`

    )
    .join('\n\n')

}

  answer = findAnswer(
  saviyntKnowledge.bindingVariables,
  q
)

if (answer) return answer

answer = findAnswer(
  saviyntKnowledge.workflowComponents,
  q
)
if (answer) return answer

answer = findAnswer(
  saviyntKnowledge.assignmentHandlers,
  q
)

if (answer) return answer

answer = findAnswer(
  saviyntKnowledge.conditions,
  q
)




if (answer) return answer


return 'No suggestion found.'

}
