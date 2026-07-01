import dagre from 'dagre'
import { MarkerType } from 'reactflow'
export function parseXMLToFlow(xmlString) {
  const parser = new DOMParser()
  const doc = parser.parseFromString(xmlString, 'text/xml')
  const process = doc.querySelector('process')
  const name = process?.getAttribute('name') || 'Workflow'
  const nodes = []
  const edges = []
  const escalationNodes = []

  const SKIP_CLASSES = ['endrequest', 'arsendrequest']

  const getField = (el, fieldName) => {
    const fields = el.querySelectorAll('field')
    for (const f of fields) {
      if (f.getAttribute('name') === fieldName) {
        return f.querySelector('string')?.getAttribute('value') || ''
      }
    }
    return ''
  }

  const getAssignmentClass = (el) =>
    el.querySelector('assignment-handler')?.getAttribute('class') || ''

  const getTaskType = (assignClass) => {
    if (assignClass.includes('ManagersManager')) return 'TASK : Managers Manager Approval'
    if (assignClass.includes('managerAssignment')) return 'TASK : Manager Approval'
    if (assignClass.includes('resourceowner') || assignClass.includes('ResourceOwner')) return 'TASK : Resource Owner Approval'
    if (assignClass.includes('RoleOwner') || assignClass.includes('roleowner')) return 'TASK : Access Approval'
    if (assignClass.includes('ArsCustom') || assignClass.includes('CustomAssignment')) return 'TASK : Custom Assignment'
    if (assignClass.includes('OwnersManager') || assignClass.includes('ownersmanager')) return 'TASK : Owners Manager Approval'
    if (assignClass.includes('SOD') || assignClass.includes('sod')) return 'TASK : SOD Owner Approval'
    return 'TASK : Access Approval'
  }

  const getNotificationTemplate = (el, event) => {
    const ons = el.querySelectorAll('on')
    for (const on of ons) {
      if (on.getAttribute('event') === event) {
        const listeners = on.querySelectorAll('event-listener')
        for (const listener of listeners) {
          const msg = listener.querySelector('field[name="msg"] string')?.getAttribute('value') || ''
          const nottemplate2 = listener.querySelector('field[name="nottemplate2"] string')?.getAttribute('value') || ''
          return { msg: msg === 'null' ? '' : msg, nottemplate2 }
        }
      }
    }
    return { msg: '', nottemplate2: '' }
  }

  const getReminderData = (el) => {
    const reminder = el.querySelector('reminder')
    if (!reminder) return { duedate: '', template: '' }
    const duedate = reminder.getAttribute('duedate') || ''
    const text = reminder.querySelector('text')?.textContent || ''
    const parts = text.split('__')
    return { duedate, template: parts[1] || '' }
  }

  
    const getTransitions = (el) => {
  const result = {
    approved: '',
    rejected: '',
    escalated: '',
    escalatedTimer: '',
    default: ''
  }

  el.querySelectorAll('transition').forEach(t => {

    const tname = (t.getAttribute('name') || '').toLowerCase()
    const to = t.getAttribute('to') || ''
    const timer = t.querySelector('timer')?.getAttribute('duedate') || ''

    console.log(
      'TRANSITION NAME =',
      tname
    )

    if (
    tname.includes('escal') ||
    tname.includes('esclat') ||
    tname.includes('escl')
) {
    result.escalated = to
    result.escalatedTimer = timer
}
    else if (tname.includes('approv')) {
      result.approved = to
    }
    else if (tname.includes('reject')) {
      result.rejected = to
    }
    else {
      result.default = to
    }

  })

  console.log(result)

  return result
}

  const children = Array.from(process?.children || [])

  const visibleNodeMap = {}
  children.forEach((el) => {
    const tag = el.tagName.toLowerCase()
    const elName = el.getAttribute('name') || ''
    const cls = el.getAttribute('class') || ''
    if (SKIP_CLASSES.some(s => cls.toLowerCase().includes(s))) return
    if (['start', 'end', 'foreach', 'join', 'task', 'decision'].includes(tag)) {
      visibleNodeMap[elName] = { tag, el }
      return
    }
    if (tag === 'java') {
      const javaCls = cls.toLowerCase()
      if (javaCls.includes('grantaccess') || javaCls.includes('rejectaccess')) {
        visibleNodeMap[elName] = { tag, el }
      }
    }
  })

  const resolveTarget = (to) => {
    if (!to) return null
    const entry = visibleNodeMap[to]
    if (!entry) {
      const directEl = children.find(el => el.getAttribute('name') === to)
      if (directEl && directEl.tagName.toLowerCase() === 'end') return to
      return null
    }
    if (entry.tag === 'foreach' || entry.tag === 'join') {
      const nextTo = entry.el.querySelector('transition')?.getAttribute('to')
      return resolveTarget(nextTo)
    }
    if (SKIP_CLASSES.some(s => (entry.el.getAttribute('class') || '').toLowerCase().includes(s))) {
      const nextTo = entry.el.querySelector('transition')?.getAttribute('to')
      return resolveTarget(nextTo)
    }
    return to
  }

  const startEl = children.find(el => el.tagName.toLowerCase() === 'start')
  const startName = startEl?.getAttribute('name') || 'Start'

  // Collect nodes in XML document order
  const taskIds = []
  const activityIds = []
  const endIds = []
  const conditionIds = []

  children.forEach(el => {
    const tag = el.tagName.toLowerCase()
    const elName = el.getAttribute('name') || ''
    const cls = el.getAttribute('class') || ''
    if (SKIP_CLASSES.some(s => cls.toLowerCase().includes(s))) return
    if (tag === 'task') taskIds.push(elName)
    if (tag === 'decision') conditionIds.push(elName)
    if (tag === 'end') endIds.push(elName)
    if (tag === 'java') {
      const javaCls = cls.toLowerCase()
      if (javaCls.includes('grantaccess')) activityIds.push(elName)
      else if (javaCls.includes('rejectaccess')) activityIds.push(elName)
    }
  })

  const grantIds = activityIds.filter(id =>
    (visibleNodeMap[id]?.el.getAttribute('class') || '').toLowerCase().includes('grantaccess')
  )
  const rejectIds = activityIds.filter(id =>
    (visibleNodeMap[id]?.el.getAttribute('class') || '').toLowerCase().includes('rejectaccess')
  )

  // Layout
  const START_X = 300
  const TASK_H = 340
  const ACT_W = 300
  const ACT_H = 160
  const V_GAP = 80
  const H_GAP = 80

  const positionMap = {}
  let y = 0

  positionMap[startName] = { x: START_X, y }
  y += 80 + V_GAP

  conditionIds.forEach(id => {
    positionMap[id] = { x: START_X, y }
    y += 280 + V_GAP
  })

  taskIds.forEach(id => {
    positionMap[id] = { x: START_X, y }
    y += TASK_H + V_GAP
  })

  const actY = y
  const grantX = START_X - ACT_W - H_GAP
  const rejectX = START_X + H_GAP + 80

  grantIds.forEach(id => { positionMap[id] = { x: grantX, y: actY } })
  rejectIds.forEach(id => { positionMap[id] = { x: rejectX, y: actY } })
  if (activityIds.length > 0) y += ACT_H + V_GAP

  const endX = (grantX + rejectX + ACT_W) / 2 - 80
  endIds.forEach(id => { positionMap[id] = { x: endX, y } })

  // Build nodes
  children.forEach((el) => {
    const tag = el.tagName.toLowerCase()
    const elName = el.getAttribute('name') || ''
    const cls = el.getAttribute('class') || ''

    if (SKIP_CLASSES.some(s => cls.toLowerCase().includes(s))) return
    if (['foreach', 'join'].includes(tag)) return

    let nodeType = ''
    let data = { name: elName }

    if (tag === 'start') {
      nodeType = 'Start'
    } else if (tag === 'end') {
      nodeType = 'End'
    } else if (tag === 'decision') {
      nodeType = 'CONDITION : If Else'
      const condTexts = []
      el.querySelectorAll('transition').forEach(t => {
        const expr = t.querySelector('condition')?.getAttribute('expr') || ''
        if (expr) condTexts.push(expr)
      })
      data.condition = condTexts.join('\n')
      data.expression = ''
      data.language = ''
      data.decisionTransitions = Array.from(el.querySelectorAll('transition')).map(t => ({
        to: t.getAttribute('to'),
        condition: t.querySelector('condition')?.getAttribute('expr') || ''
      }))
    } else if (tag === 'task') {
      const assignClass = getAssignmentClass(el)
      nodeType = getTaskType(assignClass)
      const mc = getField(el, 'mitigatingControlRisk')
      const removeitem = getField(el, 'removeitemcf')
      const startNotif = getNotificationTemplate(el, 'start')
      const reminder = getReminderData(el)
      const transitions = getTransitions(el)
      const fieldname = getField(el, 'fieldname')
      data = {
        ...data,
        mcRisk: mc === '[]' ? 'NONE' : (mc || 'NONE'),
        notificationTemplate: startNotif.msg,
        notificationTemplateRequestor: startNotif.nottemplate2,
        reminderTemplate: reminder.template,
        reminderDueDate: reminder.duedate,
        includeRemoveAccess: removeitem === 'true',
        approvedTo: transitions.approved,
        rejectedTo: transitions.rejected,
        escalatedTo: transitions.escalated,
        escalatedTimer: transitions.escalatedTimer,
        customQuery: fieldname,
      }
      if (transitions.escalated) {
  const parts = transitions.escalatedTimer.split(' ')

  escalationNodes.push({
    id: `esc_${elName}`,
    type: 'escalationNode',
    position: { x: 0, y: 0 },
    data: {
      nodeType: 'Escalation',
      label: 'Escalation',
      name: transitions.escalated,
      escalationUnit: parts[0] || '',
      escalationType: parts[1] || 'days'
    }
  })
}
      if (nodeType === 'TASK : Access Approval') {
        const whomClass = assignClass.toLowerCase()
        data.whomToSend = whomClass.includes('rank1') ? 'Owner Having Rank1' : 'All Owner'
        data.typeOfApproval = 'All Owner Approval Required'
      }
      if (nodeType === 'TASK : Resource Owner Approval') {
        data.typeOfApproval = 'Any Owner Approval Required'
      }
      if (nodeType === 'TASK : Custom Assignment') {
        data.selectUserField = 'CustomQuery'
        data.typeOfApproval = 'Any Owner Approval Required'
      }
    } else if (tag === 'java') {
      const javaCls = cls.toLowerCase()
      if (javaCls.includes('grantaccess')) {
        nodeType = 'Activity : Grant Access'
        const args = el.querySelectorAll('arg object')
        const emailArg = Array.from(args).find(a => !a.getAttribute('expr')?.startsWith('#'))
        data.taskCompleteTemplate = emailArg?.getAttribute('expr') || ''
      } else if (javaCls.includes('rejectaccess')) {
        nodeType = 'Activity : Rejected Access'
        const args = el.querySelectorAll('arg object')
        const emailArg = Array.from(args).find(a => !a.getAttribute('expr')?.startsWith('#'))
        data.taskCompleteTemplate = emailArg?.getAttribute('expr') || ''
      } else {
        return
      }
    } else {
      return
    }

    const position = { x: 0, y: 0 }

    nodes.push({
      id: elName,
      type: getNodeComponentType(nodeType),
      position,
      data: { ...data, nodeType, label: nodeType },
    })
  })

console.log('ESCALATION NODES:', escalationNodes)
nodes.push(...escalationNodes)
console.log('ALL NODES:', nodes)
  // Build edges
  const visibleIds = new Set(nodes.map(n => n.id))

  const addEdge = (sourceId, to, label, color) => {
    if (!to) return
    const targetId = resolveTarget(to)
    if (!targetId || !visibleIds.has(targetId)) return
    console.log(
  sourceId,
  '----',
  label,
  '---->',
  targetId
)
    edges.push({
  id: `e-${sourceId}-${targetId}-${label || Math.random()}`,
  source: sourceId,
  target: targetId,

  sourceHandle:
    label === 'Approved'
      ? 'approved'
      : label === 'Rejected'
      ? 'rejected'
      : label === 'Escalated'
      ? 'escalated'
      : undefined,

  type: 'smoothstep',

  label: label || '',

  labelStyle: {
    fontSize: '10px',
    fill: color || '#64748b',
    fontWeight: '500'
  },

  labelBgStyle: {
    fill: '#fff',
    fillOpacity: 0.9
  },

  style: {
    stroke: color || '#94a3b8',
    strokeWidth: 1.5
  },

  markerEnd: {
    type: 'ArrowClosed',
    color: color || '#94a3b8'
  }

})
  }

  nodes.forEach((node) => {
    const entry = visibleNodeMap[node.id]
    if (!entry) return
    const { tag, el } = entry

    if (tag === 'start') {
      const firstTo = el.querySelector('transition')?.getAttribute('to')
      const resolved = resolveTarget(firstTo)
      if (resolved && visibleIds.has(resolved)) {
        addEdge(node.id, resolved, '', '#94a3b8')
      }
      return
    }

    if (tag === 'task') {
      el.querySelectorAll('transition').forEach(t => {
        const tname = (t.getAttribute('name') || '').toLowerCase()
const to = t.getAttribute('to') || ''
const resolved = resolveTarget(to)

console.log(
  'NODE:',
  node.id,
  'TRANSITION:',
  tname,
  'TO:',
  to
)

if (
    tname.includes('escal') ||
    tname.includes('esclat') ||
    tname.includes('escl')
) {

    const escId = `esc_${node.id}`

    console.log('ESC ID =', escId)
    console.log('HAS ESC?', visibleIds.has(escId))

    if (visibleIds.has(escId)) {

        console.log('ADDING ESCALATION EDGES')

        edges.push({
  id: `e-${node.id}-${escId}`,
  source: node.id,
  target: escId,
  sourceHandle: 'escalated',
  type: 'smoothstep',
  style: {
    stroke: '#d4537e',
    strokeWidth: 1.5
  }
})

addEdge(escId, resolved, '', '#d4537e')
    }

    return
}

if (tname.includes('approved'))
    addEdge(node.id, resolved, 'Approved', '#2d9e6b')

else if (tname.includes('rejected'))
    addEdge(node.id, resolved, 'Rejected', '#e24b4a')

else
    addEdge(node.id, resolved, '', '#94a3b8')
      })
      return
    }

    if (tag === 'java') {
      const javaCls = (el.getAttribute('class') || '').toLowerCase()
      if (javaCls.includes('grantaccess') || javaCls.includes('rejectaccess')) {
        const endId = endIds[0]
        if (endId && visibleIds.has(endId)) {
          addEdge(node.id, endId, '', '#94a3b8')
        }
      }
      return
    }

    if (tag === 'decision') {

  el.querySelectorAll('transition').forEach((t, i) => {

    const resolved = resolveTarget(t.getAttribute('to'))

    if (resolved && visibleIds.has(resolved)) {

      edges.push({

        id: `e-${node.id}-${resolved}-${i}`,

        source: node.id,

        target: resolved,

        sourceHandle: i === 0 ? 'true' : 'false',

        type: 'smoothstep',

        style: {
          stroke: i === 0 ? '#2d9e6b' : '#e24b4a',
          strokeWidth: 1.5
        },

        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: i === 0 ? '#2d9e6b' : '#e24b4a'
        }

      })

    }

  })

}
  })

  const layouted = getLayoutedElements(nodes, edges)

return {
  nodes: layouted.nodes,
  edges: layouted.edges,
  name
}
}

function getNodeComponentType(nodeType) {
  if (nodeType === 'Start' || nodeType === 'End') return 'startEndNode'
  if (nodeType === 'CONDITION : If Else') return 'conditionNode'
  if (nodeType === 'Escalation') return 'escalationNode'
  if (nodeType === 'Activity : Grant Access' ||
    nodeType === 'Activity : Rejected Access' ||
    nodeType === 'Activity : Invite Action') return 'activityNode'
  return 'taskNode'
}
function getLayoutedElements(nodes, edges) {

  const dagreGraph = new dagre.graphlib.Graph()

  dagreGraph.setDefaultEdgeLabel(() => ({}))

  dagreGraph.setGraph({
    rankdir: 'TB',
    nodesep: 120,
    ranksep: 180
  })

  nodes.forEach(node => {

    let width = 320
    let height = 220

    dagreGraph.setNode(node.id, {
      width,
      height
    })

  })

  edges.forEach(edge => {

    dagreGraph.setEdge(
      edge.source,
      edge.target
    )

  })

  dagre.layout(dagreGraph)

  nodes.forEach(node => {

    const pos = dagreGraph.node(node.id)

    node.position = {

      x: pos.x - pos.width / 2,

      y: pos.y - pos.height / 2

    }

  })

  return {
    nodes,
    edges
  }

}