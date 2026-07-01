import {
  askGemini
}
from './geminiService'
export async function askAgent(
  prompt
) {

  const q =
    prompt.toLowerCase()
if (

  !q.includes('replace') &&

  !q.includes('change') &&

  !q.includes('instead') &&

  !q.includes('use') &&

  !q.includes('delete') &&

  !q.includes('add')

) {

  return {

    action:
      'none'

  }

}
if (

  q.includes('change') ||

  q.includes('instead') ||

  q.includes('use')

) {

const geminiPrompt = `

You are a planner.

Convert the user request into one of these commands:

replace manager with resourceowner
replace resourceowner with manager

Rules:

- Return ONLY the command.
- No explanations.
- No markdown.
- No XML.
- No extra words.

Examples:

Instead of manager approval use application owner approval
replace manager with resourceowner

Change manager approval to resource owner approval
replace manager with resourceowner

Use manager approval instead of resource owner approval
replace resourceowner with manager

User request:

${prompt}

`

  const command =
    await askGemini(
      geminiPrompt
    )
console.log(
  'Planner command:',
  command
)
  return {

    action:
      'replaceNode',

    command

  }

}

  if (

    q.includes(
      'delete'
    )

  ) {

    return {

      action:
        'deleteNode',

      command:
        prompt

    }

  }

if (

  q.includes(
    'add'
  )

) {

  return {

    action:
      'addNode',

    command:
      prompt

  }

}

  return {

    action:
      'none'

  }

}