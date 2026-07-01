import { executeGraphCommand } from './aiGraphService'

export function executeTemplate(
  commands,
  nodes,
  edges,
  setNodes,
  setEdges
) {

  let response = ''

  for (const cmd of commands) {

    response = executeGraphCommand(

      cmd,

      nodes,

      edges,

      setNodes,

      setEdges

    )

  }

  return response

}