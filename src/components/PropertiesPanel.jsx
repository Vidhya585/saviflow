import { useState } from 'react'
import axios from 'axios'

export default function PropertiesPanel({ node, onUpdate }) {
  const [explaining, setExplaining] = useState(false)
  const [explanation, setExplanation] = useState('')
  const [apiKey, setApiKey] = useState('')

  if (!node) {
    return (
      <div style={{
        width: '260px', background: '#fff',
        borderLeft: '0.5px solid #e2e8f0',
        display: 'flex', alignItems: 'center',
        justifyContent: 'center', flexShrink: 0
      }}>
        <p style={{ fontSize: '12px', color: '#94a3b8', textAlign: 'center', padding: '20px' }}>
          Click any node to view and edit its properties
        </p>
      </div>
    )
  }

  const d = node.data
  const type = d.nodeType

  const handleExplain = async () => {
    if (!apiKey) { alert('Enter your Anthropic API key first'); return }
    setExplaining(true)
    try {
      const response = await axios.post(
        'https://api.anthropic.com/v1/messages',
        {
          model: 'claude-sonnet-4-6',
          max_tokens: 300,
          messages: [{
            role: 'user',
            content: `You are a Saviynt IAM expert. Explain this workflow node in simple plain English for a client in 2-3 sentences. Node type: ${type}. Node name: ${d.name}. Notification template: ${d.notificationTemplate || 'none'}. Reminder: ${d.reminderDueDate || 'none'}.`
          }]
        },
        {
          headers: {
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
            'anthropic-dangerous-client-side-api-key-flag': 'true'
          }
        }
      )
      setExplanation(response.data.content[0].text)
    } catch (e) {
      setExplanation('Could not fetch explanation. Check your API key.')
    }
    setExplaining(false)
  }

  return (
    <div style={{
      width: '260px', background: '#fff',
      borderLeft: '0.5px solid #e2e8f0',
      display: 'flex', flexDirection: 'column',
      flexShrink: 0, overflowY: 'auto'
    }}>
      <div style={{
        padding: '10px 12px',
        borderBottom: '0.5px solid #e2e8f0',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <span style={{ fontSize: '12px', fontWeight: '500', color: '#1e293b' }}>Properties</span>
        <span style={{
          fontSize: '10px', padding: '2px 7px',
          borderRadius: '3px', background: '#e6f1fb', color: '#0c447c'
        }}>
          {type}
        </span>
      </div>

      <div style={{ padding: '12px' }}>

        <Field label="Name" value={d.name || ''} onChange={v => onUpdate(node.id, { name: v, label: type })} />

        {(type === 'TASK : Manager Approval' || type === 'TASK : Managers Manager Approval') && <>
          <Field label="MC required for risk" value={d.mcRisk || '[]'} onChange={v => onUpdate(node.id, { mcRisk: v })} />
          <Field label="Notification Email Template" value={d.notificationTemplate || ''} onChange={v => onUpdate(node.id, { notificationTemplate: v })} />
          <Field label="Notification Email Template (Requestor)" value={d.notificationTemplateRequestor || ''} onChange={v => onUpdate(node.id, { notificationTemplateRequestor: v })} />
          <Field label="1st Reminder Email Template" value={d.reminderTemplate || ''} onChange={v => onUpdate(node.id, { reminderTemplate: v })} />
          <Field label="1st Reminder Due Date" value={d.reminderDueDate || ''} onChange={v => onUpdate(node.id, { reminderDueDate: v })} />
          <Checkbox label="Include Remove Access" checked={d.includeRemoveAccess} onChange={v => onUpdate(node.id, { includeRemoveAccess: v })} />
        </>}

        {type === 'TASK : Resource Owner Approval' && <>
          <Field label="Type Of Approval" value={d.typeOfApproval || 'Any Owner Approval Required'} onChange={v => onUpdate(node.id, { typeOfApproval: v })} />
          <Field label="MC required for risk" value={d.mcRisk || '[]'} onChange={v => onUpdate(node.id, { mcRisk: v })} />
          <Field label="Notification Email Template" value={d.notificationTemplate || ''} onChange={v => onUpdate(node.id, { notificationTemplate: v })} />
          <Field label="Notification Email Template (Requestor)" value={d.notificationTemplateRequestor || ''} onChange={v => onUpdate(node.id, { notificationTemplateRequestor: v })} />
          <Field label="1st Reminder Email Template" value={d.reminderTemplate || ''} onChange={v => onUpdate(node.id, { reminderTemplate: v })} />
          <Field label="1st Reminder Due Date" value={d.reminderDueDate || ''} onChange={v => onUpdate(node.id, { reminderDueDate: v })} />
          <Checkbox label="Include Remove Access" checked={d.includeRemoveAccess} onChange={v => onUpdate(node.id, { includeRemoveAccess: v })} />
        </>}

        {type === 'TASK : Access Approval' && <>
          <Field label="Whom To Send Request" value={d.whomToSend || 'All Owner'} onChange={v => onUpdate(node.id, { whomToSend: v })} />
          <Field label="Type Of Approval" value={d.typeOfApproval || 'All Owner Approval Required'} onChange={v => onUpdate(node.id, { typeOfApproval: v })} />
          <Field label="MC required for risk" value={d.mcRisk || '[]'} onChange={v => onUpdate(node.id, { mcRisk: v })} />
          <Field label="Notification Email Template" value={d.notificationTemplate || ''} onChange={v => onUpdate(node.id, { notificationTemplate: v })} />
          <Field label="Notification Email Template (Requestor)" value={d.notificationTemplateRequestor || ''} onChange={v => onUpdate(node.id, { notificationTemplateRequestor: v })} />
          <Field label="1st Reminder Email Template" value={d.reminderTemplate || ''} onChange={v => onUpdate(node.id, { reminderTemplate: v })} />
          <Field label="1st Reminder Due Date" value={d.reminderDueDate || ''} onChange={v => onUpdate(node.id, { reminderDueDate: v })} />
        </>}

        {type === 'TASK : Custom Assignment' && <>
          <Field label="Custom Query" value={d.customQuery || ''} onChange={v => onUpdate(node.id, { customQuery: v })} textarea />
          <Field label="Type Of Approval" value={d.typeOfApproval || 'Any Owner Approval Required'} onChange={v => onUpdate(node.id, { typeOfApproval: v })} />
          <Field label="MC required for risk" value={d.mcRisk || '[]'} onChange={v => onUpdate(node.id, { mcRisk: v })} />
          <Field label="Notification Email Template" value={d.notificationTemplate || ''} onChange={v => onUpdate(node.id, { notificationTemplate: v })} />
          <Field label="Notification Email Template (Requestor)" value={d.notificationTemplateRequestor || ''} onChange={v => onUpdate(node.id, { notificationTemplateRequestor: v })} />
          <Field label="1st Reminder Email Template" value={d.reminderTemplate || ''} onChange={v => onUpdate(node.id, { reminderTemplate: v })} />
          <Field label="1st Reminder Due Date" value={d.reminderDueDate || ''} onChange={v => onUpdate(node.id, { reminderDueDate: v })} />
        </>}

        {(type === 'Activity : Grant Access' || type === 'Activity : Rejected Access') && <>
          <Field label="Task Complete Email Template" value={d.taskCompleteTemplate || ''} onChange={v => onUpdate(node.id, { taskCompleteTemplate: v })} />
        </>}

        {type === 'CONDITION : If Else' && <>
          <Field label="Condition" value={d.condition || ''} onChange={v => onUpdate(node.id, { condition: v })} textarea />
          <Field label="Expression" value={d.expression || ''} onChange={v => onUpdate(node.id, { expression: v })} />
          <Field label="Language" value={d.language || ''} onChange={v => onUpdate(node.id, { language: v })} />
        </>}

        {type === 'Escalation' && <>
          <Field label="Unit" value={d.escalatedTimer || ''} onChange={v => onUpdate(node.id, { escalatedTimer: v })} />
          <Field label="Type" value="days" onChange={() => {}} />
        </>}

        <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '0.5px solid #e2e8f0' }}>
          <div style={{ fontSize: '10px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
            AI explanation
          </div>
          <input
            type="password"
            placeholder="Anthropic API key"
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
            style={{ width: '100%', padding: '5px 8px', border: '0.5px solid #e2e8f0', borderRadius: '4px', fontSize: '11px', marginBottom: '6px', outline: 'none' }}
          />
          <button onClick={handleExplain} disabled={explaining} style={{
            width: '100%', padding: '6px', background: '#eef4ff',
            border: '0.5px solid #2d7dd2', color: '#1a4f8a',
            borderRadius: '4px', cursor: 'pointer', fontSize: '11px', fontWeight: '500'
          }}>
            {explaining ? 'Explaining...' : '✦ Explain this node'}
          </button>
          {explanation && (
            <div style={{ marginTop: '8px', background: '#f0f7ff', border: '0.5px solid #b5d4f4', borderRadius: '4px', padding: '8px', fontSize: '11px', color: '#0c447c', lineHeight: '1.6' }}>
              {explanation}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, textarea }) {
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ fontSize: '10px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '3px' }}>{label}</div>
      {textarea
        ? <textarea value={value} onChange={e => onChange(e.target.value)} rows={3} style={{ width: '100%', padding: '5px 8px', border: '0.5px solid #e2e8f0', borderRadius: '4px', fontSize: '11px', fontFamily: 'monospace', color: '#1e293b', outline: 'none', background: '#f8fafc', resize: 'vertical' }} />
        : <input value={value} onChange={e => onChange(e.target.value)} style={{ width: '100%', padding: '5px 8px', border: '0.5px solid #e2e8f0', borderRadius: '4px', fontSize: '12px', color: '#1e293b', outline: 'none', background: '#f8fafc' }} />
      }
    </div>
  )
}

function Checkbox({ label, checked, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
      <input type="checkbox" checked={!!checked} onChange={e => onChange(e.target.checked)} style={{ cursor: 'pointer' }} />
      <span style={{ fontSize: '12px', color: '#1e293b' }}>{label}</span>
    </div>
  )
}