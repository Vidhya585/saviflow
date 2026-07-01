export function buildGraphContext(
  nodes,
  edges
) {

  const nodeTypes = nodes.map(
    node => node.data.nodeType
  )

  return `
Workflow contains:

${nodeTypes.join('\n')}
`

}