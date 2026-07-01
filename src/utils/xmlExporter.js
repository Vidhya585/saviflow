export function flowToXML(nodes, edges, workflowName, originalXml) {
    const parser = new DOMParser()
const doc = parser.parseFromString(originalXml, 'text/xml')
nodes.forEach(node => {

  

  const task = Array.from(
    doc.getElementsByTagName('task')
  ).find(
    t => t.getAttribute('name') === node.data.name
  )

  
if (node.data.nodeType === 'Escalation') {

  const transition = Array.from(
    doc.getElementsByTagName('transition')
  ).find(
    t => t.getAttribute('to') === node.data.name
  )

  const timer = transition?.querySelector('timer')

  if (timer) {

    timer.setAttribute(
      'duedate',
      `${node.data.escalationUnit} ${node.data.escalationType}`
    )

  }

}
if (node.data.nodeType === 'CONDITION : If Else') {

  const decisionNode = Array.from(
    doc.getElementsByTagName('decision')
  ).find(
    d => d.getAttribute('name') === node.data.name
  )

  if (decisionNode) {

    const conditions = node.data.condition.split('\n')

    const transitions =
      decisionNode.getElementsByTagName('transition')

    Array.from(transitions).forEach((t, i) => {

      const condNode = t.querySelector('condition')

      if (condNode && conditions[i]) {

        condNode.setAttribute(
          'expr',
          conditions[i]
        )

      }

    })

  }

}
if (task) {

  const msgField = task.querySelector(
    'on[event="start"] field[name="msg"] string'
  )

  if (msgField) {

    msgField.setAttribute(
      'value',
      node.data.notificationTemplate
    )

  }
  const requestorField = task.querySelector(
  'on[event="start"] field[name="nottemplate2"] string'
)
const reminder = task.querySelector('reminder')
const escalationTransition = Array.from(
  task.getElementsByTagName('transition')
).find(t =>
  t.getAttribute('name')?.toLowerCase().includes('esclated')
)
const timerNode = escalationTransition?.querySelector('timer')
if (timerNode) {

  timerNode.setAttribute(
    'duedate',
    `${node.data.escalationUnit || ''} ${node.data.escalationType || ''}`
  )

}

if (reminder) {

  reminder.setAttribute(
    'duedate',
    node.data.reminderDueDate || ''
  )
const textNode = reminder.querySelector('text')

if (textNode) {

  textNode.textContent =
    `#{requestaccesskey}__${node.data.reminderTemplate || ''}__${node.data.name}`

}
}
const removeField = task.querySelector(
  'field[name="removeitemcf"] string'
)

if (removeField) {

  removeField.setAttribute(
    'value',
    node.data.includeRemoveAccess ? 'true' : 'false'
  )

}
if (requestorField) {

  requestorField.setAttribute(
    'value',
    node.data.notificationTemplateRequestor || ''
  )

}
}
if (
  node.data.nodeType === 'Activity : Grant Access' ||
  node.data.nodeType === 'Activity : Rejected Access'
) {

  const javaNode = Array.from(
    doc.getElementsByTagName('java')
  ).find(
    j => j.getAttribute('name') === node.data.name
  )

  if (javaNode) {

    const objects = javaNode.querySelectorAll('arg object')

    if (objects.length > 1) {

  objects[1].setAttribute(
    'expr',
    node.data.taskCompleteTemplate || ''
  )

} else if (node.data.taskCompleteTemplate) {

  const arg = doc.createElement('arg')

  const object = doc.createElement('object')

  object.setAttribute(
    'expr',
    node.data.taskCompleteTemplate
  )

  arg.appendChild(object)

  javaNode.appendChild(arg)

}

  }

}

})
const serializer = new XMLSerializer()

return serializer.serializeToString(doc)
console.log(doc)
  const name = workflowName || 'Workflow'
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`
  xml += `<process key="${name}" name="${name}" xmlns="http://jbpm.org/4.4/jpdl">\n`

  nodes.forEach((node) => {
    const d = node.data
    const tagName = getTagName(d.nodeType)
    const outgoingEdge = edges.find((e) => e.source === node.id)
    const transition = outgoingEdge ? outgoingEdge.target : d.transition || ''

    if (tagName === 'start') {
      xml += `  <start name="${d.name}">\n`
      if (transition) xml += `    <transition to="${transition}"/>\n`
      xml += `  </start>\n`

    } else if (tagName === 'end') {
      xml += `  <end name="${d.name}"/>\n`

    } else if (tagName === 'foreach') {
      xml += `  <foreach in="${d.in || '#{RequestAccessKeys}'}" name="${d.name}" var="requestaccesskey">\n`
      if (transition) xml += `    <transition to="${transition}"/>\n`
      xml += `  </foreach>\n`

    } else if (tagName === 'java') {
      xml += `  <java class="${d.class || ''}" method="${d.method || ''}" name="${d.name}">\n`
      if (d.expr) {
        xml += `    <arg><object expr="${d.expr}"/></arg>\n`
      }
      if (transition) xml += `    <transition to="${transition}"/>\n`
      xml += `  </java>\n`

    } else if (tagName === 'join') {
      xml += `  <join multiplicity="${d.multiplicity || '#{quorum}'}" name="${d.name}">\n`
      if (transition) xml += `    <transition to="${transition}"/>\n`
      xml += `  </join>\n`

    } else if (tagName === 'task') {
      xml += `  <task name="${d.name}">\n`
      if (transition) xml += `    <transition to="${transition}"/>\n`
      xml += `  </task>\n`

    } else {
      xml += `  <${tagName} name="${d.name}">\n`
      if (transition) xml += `    <transition to="${transition}"/>\n`
      xml += `  </${tagName}>\n`
    }
  })

  xml += `</process>`
  return xml
}

function getTagName(nodeType) {
  const map = {
    'Start': 'start',
    'End': 'end',
    'Java Task': 'java',
    'Foreach': 'foreach',
    'Join': 'join',
    'Task': 'task',
    'Condition': 'if-else',
    'Task : Access Approval': 'task',
    'Task : Manager Approval': 'task',
    'Task : Custom Assignment': 'task',
    'Activity : Grant Access': 'java',
    'Activity : Rejected Access': 'java',
    'Escalation': 'task',
  }
  return map[nodeType] || nodeType.toLowerCase()
}