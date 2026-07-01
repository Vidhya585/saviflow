import { buildGraphContext }
from './graphContextBuilder'
import { findChunks }
from './aiService'
import {
  buildXMLContext
}
from './xmlContextBuilder'

export function buildContext(
  question,
  nodes,
  edges,
  xml
) {

  const graphContext =
    buildGraphContext(
      nodes,
      edges
    )

  const xmlContext =
    buildXMLContext(
      xml
    )
const knowledgeContext =
  findChunks(
    question.toLowerCase()
  )
    .map(
      item => item.chunk.text
    )
    .join('\n\n')
  return `

You are an expert Saviynt workflow assistant.

Answer only based on the workflow and XML provided.

If the question is a greeting, answer naturally.

If the question asks to explain the workflow, explain approval flow, rejection flow and final outcome.

If the user asks about conditions, provide example expressions and explain them.

Knowledge:

${knowledgeContext}

Question:

${question}

Workflow:

${graphContext}

XML:

${xmlContext}


`

}