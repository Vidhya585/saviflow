import { Handle, Position } from 'reactflow'

const fieldStyle = {
  display: 'flex', alignItems: 'flex-start', marginBottom: '5px', fontSize: '11px'
}
const labelStyle = {
  color: '#555', minWidth: '130px', textAlign: 'right', marginRight: '6px', paddingTop: '3px', flexShrink: 0
}
const inputStyle = {
  flex: 1, padding: '2px 5px', border: '1px solid #a0a8c0', borderRadius: '2px',
  fontSize: '11px', fontFamily: 'inherit', background: '#fff', color: '#000',
  minWidth: 0, width: '100%'
}
const textareaStyle = {
  ...inputStyle, resize: 'vertical', minHeight: '50px'
}
const checkboxRowStyle = {
  display: 'flex', alignItems: 'center', marginBottom: '5px', fontSize: '11px'
}

export default function TaskNode({ id, data }) {
  const update = (field, value) => data.onUpdate && data.onUpdate({ [field]: value })

  const headerColors = {
    'TASK : Manager Approval': '#6b7fc4',
    'TASK : Managers Manager Approval': '#6b7fc4',
    'TASK : Resource Owner Approval': '#6b7fc4',
    'TASK : Access Approval': '#6b7fc4',
    'TASK : Custom Assignment': '#6b7fc4',
    'TASK : Owners Manager Approval': '#6b7fc4',
    'TASK : SOD Owner Approval': '#6b7fc4',
    'TASK : ID Proofing': '#6b7fc4',
  }

  const headerColor = headerColors[data.nodeType] || '#6b7fc4'

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #a0a8c0',
      borderRadius: '3px',
      width: '400px',
      boxShadow: '1px 1px 3px rgba(0,0,0,0.15)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <Handle type="target" position={Position.Top} style={{ background: '#6b7fc4' }} />

      <div style={{
        background: headerColor,
        color: '#fff',
        padding: '5px 10px',
        fontSize: '12px',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: '2px 2px 0 0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '14px' }}>⚙</span>
          {data.nodeType}
        </div>
        <span style={{ cursor: 'pointer', opacity: 0.7 }}>✕</span>
      </div>

      <div style={{ padding: '8px 10px' }}>
        <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#5a6abf', marginBottom: '6px' }}>Detail</div>

        <div style={fieldStyle}>
          <span style={labelStyle}>Name</span>
          <input style={inputStyle} value={data.name || ''} onChange={e => update('name', e.target.value)} />
        </div>

        {data.nodeType === 'TASK : Custom Assignment' && (
          <>
            <div style={fieldStyle}>
              <span style={labelStyle}>Select User Field</span>
              <input style={inputStyle} value={data.selectUserField || 'CustomQuery'} onChange={e => update('selectUserField', e.target.value)} />
            </div>
            <div style={fieldStyle}>
              <span style={labelStyle}>User Group / Query</span>
              <textarea style={textareaStyle} value={data.customQuery || ''} onChange={e => update('customQuery', e.target.value)} />
            </div>
          </>
        )}

        {(data.nodeType === 'TASK : Access Approval') && (
          <>
            <div style={fieldStyle}>
              <span style={labelStyle}>Whom To Send Request</span>
              <input style={inputStyle} value={data.whomToSend || ''} onChange={e => update('whomToSend', e.target.value)} />
            </div>
            <div style={fieldStyle}>
              <span style={labelStyle}>Type Of Approval</span>
              <input style={inputStyle} value={data.typeOfApproval || ''} onChange={e => update('typeOfApproval', e.target.value)} />
            </div>
          </>
        )}

        {(data.nodeType === 'TASK : Resource Owner Approval') && (
          <div style={fieldStyle}>
            <span style={labelStyle}>Type Of Approval</span>
            <input style={inputStyle} value={data.typeOfApproval || ''} onChange={e => update('typeOfApproval', e.target.value)} />
          </div>
        )}

        <div style={fieldStyle}>
          <span style={labelStyle}>MC required for risk</span>
          <input style={inputStyle} value={data.mcRisk || 'NONE'} onChange={e => update('mcRisk', e.target.value)} />
        </div>

        <div style={fieldStyle}>
          <span style={labelStyle}>Notification Email Template</span>
          <input style={inputStyle} value={data.notificationTemplate || ''} onChange={e => update('notificationTemplate', e.target.value)} />
        </div>

        <div style={fieldStyle}>
          <span style={labelStyle}>Notification Email Template (Requestor)</span>
          <input style={inputStyle} value={data.notificationTemplateRequestor || ''} onChange={e => update('notificationTemplateRequestor', e.target.value)} />
        </div>

        <div style={fieldStyle}>
          <span style={labelStyle}>1st Reminder Email Template</span>
          <input style={inputStyle} value={data.reminderTemplate || ''} onChange={e => update('reminderTemplate', e.target.value)} />
        </div>

        <div style={fieldStyle}>
          <span style={labelStyle}>1st Reminder Due Date</span>
          <input style={inputStyle} value={data.reminderDueDate || ''} onChange={e => update('reminderDueDate', e.target.value)} />
        </div>

        {(data.nodeType === 'TASK : Manager Approval' ||
          data.nodeType === 'TASK : Managers Manager Approval' ||
          data.nodeType === 'TASK : Resource Owner Approval') && (
          <div style={checkboxRowStyle}>
            <span style={{ ...labelStyle }}>Include Remove Access</span>
            <input type="checkbox" checked={!!data.includeRemoveAccess}
              onChange={e => update('includeRemoveAccess', e.target.checked)}
              style={{ cursor: 'pointer' }} />
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} id="approved" style={{ background: '#2d9e6b', left: '30%' }} />
      <Handle type="source" position={Position.Bottom} id="rejected" style={{ background: '#e24b4a', left: '50%' }} />
      <Handle type="source" position={Position.Bottom} id="escalated" style={{ background: '#d4537e', left: '70%' }} />
    </div>
  )
}