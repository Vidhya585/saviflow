import AIAssistant from './AIAssistant'
import Sidebar from './Sidebar'
import { useState, useCallback, useEffect } from 'react'
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { parseXMLToFlow } from '../utils/xmlParser'
import { flowToXML } from '../utils/xmlExporter'
import TaskNode from './nodes/TaskNode'
import ActivityNode from './nodes/ActivityNode'
import ConditionNode from './nodes/ConditionNode'
import StartEndNode from './nodes/StartEndNode'
import EscalationNode from './nodes/EscalationNode'

const nodeTypes = {
  taskNode: TaskNode,
  activityNode: ActivityNode,
  conditionNode: ConditionNode,
  startEndNode: StartEndNode,
  escalationNode: EscalationNode,
}

const SAMPLE_XML = `<?xml version="1.0" encoding="UTF-8"?>
<process key="Sav_Standard_Two-Level-Approval-Workflow" name="Sav_Standard_Two-Level-Approval-Workflow" xmlns="http://jbpm.org/4.4/jpdl">
  <start name="Start"><transition to="foreachAccessRequest"/></start>
  <foreach in="#{RequestAccessKeys}" name="foreachAccessRequest" var="requestaccesskey"><transition to="Manager Approval"/></foreach>
  <task name="Manager Approval">
    <assignment-handler class="com.saviynt.workflowmgt.managerAssignmentHandler">
      <field name="removeitemcf"><string value="true"/></field>
      <field name="mitigatingControlRisk"><string value="[]"/></field>
    </assignment-handler>
    <transition name="Approved By Manager Approval" to="Application Owner"/>
    <transition name="Rejected By Manager Approval" to="Rejected"/>
    <on event="start">
      <event-listener class="com.saviynt.workflowmgt.JBPMTaskEventListner">
        <field name="msg"><string value="Sav_Standard_Notification for request approval"/></field>
        <field name="nottemplate2"><string value="Sav_Standard_Requestor Notification Email"/></field>
      </event-listener>
    </on>
    <reminder duedate="10 days"><text>#{requestaccesskey}__Sav_Standard_Reminder Notification Email__Manager Approval</text></reminder>
  </task>
  <task name="Application Owner">
    <assignment-handler class="com.saviynt.workflowmgt.resourceownerAssignmentHandler">
      <field name="removeitemcf"><string value="true"/></field>
      <field name="mitigatingControlRisk"><string value="[]"/></field>
    </assignment-handler>
    <transition name="Approved By Application Owner" to="Granted"/>
    <transition name="Rejected By Application Owner" to="Rejected"/>
  </task>
  <java class="com.saviynt.workflowmgt.grantaccess" method="createAccess" name="Granted">
    <arg><object expr="#{requestaccesskey}"/></arg>
    <arg><object expr="Sav_Standard_Notification for request approved___Granted"/></arg>
    <transition to="All Approvals Complete Check"/>
  </java>
  <java class="com.saviynt.workflowmgt.rejectaccess" method="denyAccess" name="Rejected">
    <arg><object expr="#{requestaccesskey}"/></arg>
    <arg><object expr="Sav_Standard_Notification for request rejected___Rejected"/></arg>
    <transition to="All Approvals Complete Check"/>
  </java>
  <join multiplicity="#{quorum}" name="All Approvals Complete Check"><transition to="End Request"/></join>
  <java class="com.saviynt.workflowmgt.endrequest" method="arsendrequest" name="End Request"><arg><object expr="#{reqid}"/></arg><transition to="endRequest"/></java>
  <end name="endRequest"/>
</process>`

export default function WorkflowStudio() {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const [xmlInput, setXmlInput] = useState('')
  const [showXmlInput, setShowXmlInput] = useState(true)
  const [workflowName, setWorkflowName] = useState('')
  const [originalXml, setOriginalXml] = useState('')
  const [history, setHistory] = useState([])
const [historyIndex, setHistoryIndex] = useState(-1)
const [isUndoRedo, setIsUndoRedo] = useState(false)
useEffect(() => {

  if (isUndoRedo) {
    setIsUndoRedo(false)
    return
  }

  if (nodes.length === 0 && edges.length === 0) return

  setHistory(prev => [
    ...prev.slice(0, historyIndex + 1),
    {
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges))
    }
  ])

  setHistoryIndex(prev => prev + 1)

}, [nodes, edges])
useEffect(() => {

  const handleKeyDown = (e) => {

    if (e.ctrlKey && e.key === 'z') {

      e.preventDefault()

      undo()

    }

    if (e.ctrlKey && e.key === 'y') {

      e.preventDefault()

      redo()

    }

  }

  window.addEventListener('keydown', handleKeyDown)

  return () => {

    window.removeEventListener(
      'keydown',
      handleKeyDown
    )

  }

}, [history, historyIndex])
const undo = () => {

  if (historyIndex <= 0) return

  setIsUndoRedo(true)

  const prevState = history[historyIndex - 1]

  setNodes(prevState.nodes)

  setEdges(prevState.edges)

  setHistoryIndex(historyIndex - 1)

}

const redo = () => {

  if (historyIndex >= history.length - 1) return

  setIsUndoRedo(true)

  const nextState = history[historyIndex + 1]

  setNodes(nextState.nodes)

  setEdges(nextState.edges)

  setHistoryIndex(historyIndex + 1)

}

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const handleUpdateNode = useCallback((id, newData) => {
    setNodes((nds) =>
      nds.map((n) => n.id === id ? { ...n, data: { ...n.data, ...newData } } : n)
    )
  }, [setNodes])

  const handleLoadXML = (xml) => {
  try {

    setOriginalXml(xml)

    const { nodes: parsedNodes, edges: parsedEdges, name } = parseXMLToFlow(xml)
      const nodesWithUpdate = parsedNodes.map(n => ({
        ...n,
        data: {
          ...n.data,
          onUpdate: (newData) => handleUpdateNode(n.id, newData)
        }
      }))
      setNodes(nodesWithUpdate)
      setEdges(parsedEdges)
      setWorkflowName(name)
      setShowXmlInput(false)
    } catch (e) {
      console.error(e)
      alert('Invalid XML. Please check your input.')
    }
  }

  const handleExportXML = () => {
  const xml = flowToXML(
    nodes,
    edges,
    workflowName,
    originalXml
  )
    const blob = new Blob([xml], { type: 'text/xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${workflowName || 'workflow'}.xml`
    a.click()
  }

  const handleAddNode = (type) => {
    const id = `node_${Date.now()}`
    const newNode = {
      id,
      type: getReactFlowType(type),
      position: { x: 300, y: 300 },
      data: {
        name: type,
        nodeType: type,
        onUpdate: (newData) => handleUpdateNode(id, newData)
      }
    }
    setNodes((nds) => [...nds, newNode])
  }

  if (showXmlInput) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: '#f0f2f5' }}>
        <div style={{ background: '#fff', borderRadius: '12px', padding: '32px', width: '600px', border: '0.5px solid #e2e8f0' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '8px', color: '#1a4f8a' }}>
            Workflow Studio
          </h2>
          <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>
            Paste your Saviynt jBPM XML below to visualize and edit it
          </p>
          <textarea
            value={xmlInput}
            onChange={(e) => setXmlInput(e.target.value)}
            placeholder="Paste your XML here..."
            style={{ width: '100%', height: '200px', padding: '12px', border: '0.5px solid #e2e8f0', borderRadius: '8px', fontFamily: 'monospace', fontSize: '12px', resize: 'vertical', marginBottom: '12px', outline: 'none' }}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => handleLoadXML(xmlInput)}
              style={{ background: '#1a4f8a', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>
              Load XML
            </button>
            <button onClick={() => handleLoadXML(SAMPLE_XML)}
              style={{ background: '#f0f2f5', color: '#1a4f8a', border: '0.5px solid #1a4f8a', padding: '8px 20px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>
              Load Sample XML
            </button>
          </div>
        </div>
      </div>
    )
  }
console.log(nodes)
  return (
    <div style={{ display: 'flex', height: '100%' }}>
      <Sidebar onAddNode={handleAddNode} />
      <div style={{ flex: 1, position: 'relative' }}>
        <div style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 10, display: 'flex', gap: '8px' }}>
          <button onClick={() => setShowXmlInput(true)}
            style={{ background: '#fff', border: '0.5px solid #e2e8f0', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', color: '#475569' }}>
            Import XML
          </button>
          <button onClick={handleExportXML}
            style={{ background: '#1a4f8a', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>
            Export XML
          </button>
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          minZoom={0.3}
          deleteKeyCode={['Backspace', 'Delete']}
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>
      <AIAssistant
  nodes={nodes}
  edges={edges}
  setNodes={setNodes}
  setEdges={setEdges}
/>
    </div>
  )
}

function getReactFlowType(type) {
  if (type === 'Start' || type === 'End') return 'startEndNode'
  if (type === 'CONDITION : If Else') return 'conditionNode'
  if (type === 'Escalation') return 'escalationNode'
  if (type === 'Activity : Grant Access' ||
      type === 'Activity : Rejected Access' ||
      type === 'Activity : Invite Action') return 'activityNode'
  return 'taskNode'
}