export async function askGemini(
  prompt
) {

  const apiKey =
    'AQ.Ab8RN6LDmFUZcaB4MvuqDy1eoDvsy_WHPX2D1tJR5NSfCt3ngw'

  const response =
    await fetch(

`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`,

{
  method: 'POST',

  headers: {

    'Content-Type':
      'application/json'

  },

  body: JSON.stringify({

    contents: [

      {

        parts: [

          {

            text: prompt

          }

        ]

      }

    ]

  })

}

)

 const data =
  await response.json()

console.log(data)

if (!response.ok) {
  console.log(data)
  return data.error?.message
}

return data
  .candidates[0]
  .content.parts[0]
  .text

}