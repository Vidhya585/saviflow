const componentMap = {

  manager: {
    name: 'Manager Approval',
    nodeType: 'Task : Manager Approval',
    type: 'taskNode'
  },

  condition: {
    name: 'Condition',
    nodeType: 'CONDITION : If Else',
    type: 'conditionNode'
  },

  resourceowner: {
    name: 'Application Owner',
    nodeType: 'TASK : Resource Owner Approval',
    type: 'taskNode'
  },

  grant: {
    name: 'Granted',
    nodeType: 'Activity : Grant Access',
    type: 'activityNode'
  },

  reject: {
    name: 'Rejected',
    nodeType: 'Activity : Rejected Access',
    type: 'activityNode'
  }

}
export function executeGraphCommand(
  command,
  nodes,
  edges,
  setNodes,
  setEdges
) {

  const q = command.toLowerCase()
  const replaceMatch = q.match(
  /replace (.+) with (.+)/
)
const addMatch = q.match(
  /add (.+) after (.+)/
)
const deleteMatch = q.match(
  /delete (.+)/
)
if (replaceMatch) {

  const oldType = replaceMatch[1]
    .replaceAll(' ', '')
    .toLowerCase()

  const newType = replaceMatch[2]
    .replaceAll(' ', '')
    .toLowerCase()

  console.log(
    'Old:',
    oldType,
    'New:',
    newType
  )


  const oldComponent = componentMap[oldType]

  const newComponent = componentMap[newType]
  if (!oldComponent || !newComponent) {

  return 'Unknown component'

}
const oldNode = nodes.find(
  n =>
    n.data.nodeType
      ?.toLowerCase()
      .includes(
        oldComponent.nodeType.toLowerCase()
      )
)
if (!oldNode) {

  return `${oldComponent.name} node not found`

}

console.log(oldNode)
const incomingEdge = edges.find(
  e => e.target === oldNode.id
)

const outgoingEdge = edges.find(
  e => e.source === oldNode.id
)

console.log(
  incomingEdge,
  outgoingEdge
)
  console.log(
    oldComponent,
    newComponent
  )
  const newNode = {

  id: `node_${Date.now()}`,

  type: newComponent.type,

  position: oldNode.position,

  data: {

    name: newComponent.name,

    nodeType: newComponent.nodeType

  }

}

console.log(newNode)
const newEdges = edges.filter(
  e =>
    e.source !== oldNode.id &&
    e.target !== oldNode.id
)

if (incomingEdge) {

  newEdges.push({

    id: `${incomingEdge.source}-${newNode.id}`,

    source: incomingEdge.source,

    target: newNode.id

  })

}

if (outgoingEdge) {

  newEdges.push({

    id: `${newNode.id}-${outgoingEdge.target}`,

    source: newNode.id,

    target: outgoingEdge.target

  })

}

console.log(newEdges)
setNodes([

  ...nodes.filter(
    n => n.id !== oldNode.id
  ),

  newNode

])

setEdges(newEdges)

return `${oldComponent.name} replaced with ${newComponent.name}`
}
if (addMatch) {

  const newType = addMatch[1]
    .replaceAll(' ', '')
    .toLowerCase()

  const afterType = addMatch[2]
    .replaceAll(' ', '')
    .toLowerCase()

  console.log(
    'Add:',
    newType,
    'After:',
    afterType
  )
  const newComponent = componentMap[newType]

const afterComponent = componentMap[afterType]

if (!newComponent || !afterComponent) {

  return 'Unknown component'

}

console.log(
  newComponent,
  afterComponent
)
const afterNode = nodes.find(
  n =>
    n.data.nodeType
      ?.toLowerCase()
      .includes(
        afterComponent.nodeType.toLowerCase()
      )
)
console.log(
  'Searching for:',
  afterComponent.name
)

console.log(
  nodes.map(
    n => n.data.name
  )
)

console.log(
  'Found:',
  afterNode
)
if (!afterNode) {

  return `${afterComponent.name} node not found`

}

console.log(afterNode)
const outgoingEdge = edges.find(
  e => e.source === afterNode.id
)

console.log(outgoingEdge)
const newNode = {

  id: `node_${Date.now()}`,

  type: newComponent.type,

  position: {

    x: afterNode.position.x,

    y: afterNode.position.y + 150

  },

  data: {

    name: newComponent.name,

    nodeType: newComponent.nodeType

  }

}

console.log(newNode)
const newEdges = [...edges]

if (outgoingEdge) {

  const index = newEdges.findIndex(
    e => e.id === outgoingEdge.id
  )

  if (index !== -1) {

    newEdges.splice(index, 1)

  }

  newEdges.push({

    id: `${afterNode.id}-${newNode.id}`,

    source: afterNode.id,

    target: newNode.id

  })

  newEdges.push({

    id: `${newNode.id}-${outgoingEdge.target}`,

    source: newNode.id,

    target: outgoingEdge.target

  })

}

console.log(newEdges)
setNodes([

  ...nodes,

  newNode

])

setEdges(newEdges)

return `${newComponent.name} added after ${afterComponent.name}`
}
if (deleteMatch) {

  const type = deleteMatch[1]
    .replaceAll(' ', '')
    .toLowerCase()

  console.log(
    'Delete:',
    type
  )
const component = componentMap[type]

if (!component) {

  return 'Unknown component'

}

console.log(component)
const nodeToDelete = nodes.find(
  n =>
    n.data.nodeType
      ?.toLowerCase()
      .includes(
        component.nodeType.toLowerCase()
      )
)

if (!nodeToDelete) {

  return `${component.name} node not found`

}

console.log(nodeToDelete)
const incomingEdge = edges.find(
  e => e.target === nodeToDelete.id
)

const outgoingEdge = edges.find(
  e => e.source === nodeToDelete.id
)

console.log(
  incomingEdge,
  outgoingEdge
)
const newEdges = edges.filter(
  e =>
    e.source !== nodeToDelete.id &&
    e.target !== nodeToDelete.id
)

if (
  incomingEdge &&
  outgoingEdge
) {

  newEdges.push({

    id: `${incomingEdge.source}-${outgoingEdge.target}`,

    source: incomingEdge.source,

    target: outgoingEdge.target

  })

}

console.log(newEdges)
setNodes(

  nodes.filter(
    n => n.id !== nodeToDelete.id
  )

)

setEdges(newEdges)

return `${component.name} deleted`
}
/*if (q.includes('replace manager with condition')) {

  const managerNode = nodes.find(
    n =>
      n.data.name?.toLowerCase().includes('manager')
  )

  if (!managerNode) {
    return 'Manager node not found'
  }

  const incomingEdge = edges.find(
    e => e.target === managerNode.id
  )

  const outgoingEdge = edges.find(
    e => e.source === managerNode.id
  )

  const conditionId = `node_${Date.now()}`

  const conditionNode = {

    id: conditionId,

    type: 'conditionNode',

    position: managerNode.position,

    data: {

      name: 'Condition',

      nodeType: 'CONDITION : If Else'

    }

  }

  setNodes([

    ...nodes.filter(
      n => n.id !== managerNode.id
    ),

    conditionNode

  ])

  const newEdges = edges.filter(
    e =>
      e.source !== managerNode.id &&
      e.target !== managerNode.id
  )

  if (incomingEdge) {

    newEdges.push({
      id: `${incomingEdge.source}-${conditionId}`,
      source: incomingEdge.source,
      target: conditionId
    })

  }

  if (outgoingEdge) {

    newEdges.push({
      id: `${conditionId}-${outgoingEdge.target}`,
      source: conditionId,
      target: outgoingEdge.target
    })

  }

  setEdges(newEdges)

  return 'Manager replaced with Condition'

}
if (q.includes('replace resource owner with manager')) {

  const ownerNode = nodes.find(
    n =>
      n.data.name?.toLowerCase().includes('application owner')
  )

  if (!ownerNode) {
    return 'Resource owner node not found'
  }

  const incomingEdge = edges.find(
    e => e.target === ownerNode.id
  )

  const outgoingEdge = edges.find(
    e => e.source === ownerNode.id
  )

  const managerId = `node_${Date.now()}`

  const managerNode = {

    id: managerId,

    type: 'taskNode',

    position: ownerNode.position,

    data: {

      name: 'Manager Approval',

      nodeType: 'Task : Manager Approval'

    }

  }

  setNodes([

    ...nodes.filter(
      n => n.id !== ownerNode.id
    ),

    managerNode

  ])

  const newEdges = edges.filter(
    e =>
      e.source !== ownerNode.id &&
      e.target !== ownerNode.id
  )

  if (incomingEdge) {

    newEdges.push({

      id: `${incomingEdge.source}-${managerId}`,

      source: incomingEdge.source,

      target: managerId

    })

  }

  if (outgoingEdge) {

    newEdges.push({

      id: `${managerId}-${outgoingEdge.target}`,

      source: managerId,

      target: outgoingEdge.target

    })

  }

  setEdges(newEdges)

  return 'Resource owner replaced with Manager'

}
*/
  if (q.includes('remove manager')) {

    const managerNode = nodes.find(
      n =>
        n.data.name?.toLowerCase().includes('manager')
    )

    if (!managerNode) {
      return 'Manager node not found'
    }

    setNodes(
      nodes.filter(
        n => n.id !== managerNode.id
      )
    )

    setEdges(
      edges.filter(
        e =>
          e.source !== managerNode.id &&
          e.target !== managerNode.id
      )
    )

    return 'Manager node removed'
  }

  return null

}