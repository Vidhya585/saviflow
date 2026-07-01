import { useState } from 'react'
import { askAI } from '../services/aiService'
import { executeGraphCommand } from '../services/aiGraphService'
import { workflowTemplates } from '../services/workflowTemplates'
import { executeTemplate } from '../services/templateExecutor'
import {
  analyzeGraph,
  explainGraph,
  explainRejection,
  explainApproval
} from '../services/graphAnalyzer'
import {
  buildContext
}
from '../services/contextBuilder'
import {
  askGemini
}
from '../services/geminiService'
import {
  askAgent
}
from '../services/agentService'
import {
  buildGraphContext
} from '../services/graphContextBuilder'
import {
  buildOneLevelManagerWorkflow,
  buildAutoApprovalWorkflow,
  buildTwoLevelManagerWorkflow
} from '../services/workflowBuilder'
export default function AIAssistant({
  nodes,
  edges,
  setNodes,
  setEdges
}) {

  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')

  const handleAsk = async () => {

  const q = question.toLowerCase()
  // TEMPLATE QUESTIONS
const templateKey = q
  .replaceAll(' ', '')
  .replace('create', '')
  .replace('workflow', '')
if (templateKey === 'onelevelmanagerapproval') {

  const workflow =
    buildOneLevelManagerWorkflow()

  setNodes(workflow.nodes)

  setEdges(workflow.edges)

  setAnswer(
    'One level manager workflow created'
  )

  return

}
if (templateKey === 'autoapproval') {

  const workflow =
    buildAutoApprovalWorkflow()

  setNodes(workflow.nodes)

  setEdges(workflow.edges)

  setAnswer(
    'Auto approval workflow created'
  )

  return

}
if (templateKey === 'twolevelmanager') {

  const workflow =
    buildTwoLevelManagerWorkflow()

  setNodes(workflow.nodes)

  setEdges(workflow.edges)

  setAnswer(
    'Two level manager workflow created'
  )

  return

}

  const agentResponse =
  await askAgent(
    question
  )

console.log(
  'Agent:',
  agentResponse
)
if (
  agentResponse.action !== 'none'
) {

  const graphResponse =
    executeGraphCommand(
      agentResponse.command,
      nodes,
      edges,
      setNodes,
      setEdges
    )

  if (graphResponse) {

    setAnswer(
      graphResponse
    )

    return

  }

}





if (
  question
    .toLowerCase()
    .includes(
      'how many approval levels'
    )
) {

  const graphInfo =
    analyzeGraph(
      nodes,
      edges
    )

  setAnswer(

`Managers: ${graphInfo.managerCount}

Resource Owners: ${graphInfo.resourceOwnerCount}`

  )

  return

}
/*if (

  question
    .toLowerCase()
    .includes(
      'explain this workflow'
    )

) {

  setAnswer(

    explainGraph(
      nodes,
      edges
    )

  )

  return

}*/
if (
  question
    .toLowerCase()
    .includes(
      'where does rejection go'
    )
) {

  setAnswer(
    explainRejection(
      nodes,
      edges
    )
  )

  return

}
if (

  question
    .toLowerCase()
    .includes(
      'where does approval go'
    )

) {

  setAnswer(

    explainApproval(
      nodes,
      edges
    )

  )

  return

}
console.log(

buildGraphContext(
  nodes,
  edges
)

)



const xml = ''
const context =
  buildContext(
    question,
    nodes,
    edges,
    xml
  )
console.log(context)
const response =
  await askGemini(
    context
  )

setAnswer(response)

}

  return (

    <div
      style={{
        width: '300px',
        padding: '15px',
        borderLeft: '1px solid #ddd',
        background: '#fff'
      }}
    >

      <h3>AI Assistant</h3>

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        rows={4}
        style={{
          width: '100%',
          marginBottom: '10px'
        }}
      />

      <button onClick={handleAsk}>
        Ask AI
      </button>

      <div
        style={{
          marginTop: '15px',
          whiteSpace: 'pre-wrap'
        }}
      >
        {answer}
      </div>

    </div>

  )

}