import { Handle, Position } from 'reactflow'

const inputStyle = {
  flex: 1, padding: '2px 5px', border: '1px solid #a0a8c0',
  borderRadius: '2px', fontSize: '11px', fontFamily: 'inherit',
  background: '#fff', color: '#000', minWidth: 0, width: '100%'
}

export default function ActivityNode({ id, data }) {
  const update = (field, value) => data.onUpdate && data.onUpdate({ [field]: value })

  const isGrant = data.nodeType === 'Activity : Grant Access'
  const headerColor = isGrant ? '#5a9e7a' : '#c06060'

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #a0a8c0',
      borderRadius: '3px',
      width: '340px',
      boxShadow: '1px 1px 3px rgba(0,0,0,0.15)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <Handle type="target" position={Position.Top} style={{ background: headerColor }} />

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
          <span>⚙</span>
          {data.nodeType}
        </div>
        <span style={{ cursor: 'pointer', opacity: 0.7 }}>✕</span>
      </div>

      <div style={{ padding: '8px 10px' }}>
        <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#5a6abf', marginBottom: '6px' }}>Detail</div>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px', fontSize: '11px' }}>
          <span style={{ color: '#555', minWidth: '130px', textAlign: 'right', marginRight: '6px', flexShrink: 0 }}>Name</span>
          <input style={inputStyle} value={data.name || ''} onChange={e => update('name', e.target.value)} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px', fontSize: '11px' }}>
          <span style={{ color: '#555', minWidth: '130px', textAlign: 'right', marginRight: '6px', flexShrink: 0 }}>
            Task Complete Email Template
          </span>
          <input style={inputStyle} value={data.taskCompleteTemplate || ''} onChange={e => update('taskCompleteTemplate', e.target.value)} />
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} style={{ background: headerColor }} />
    </div>
  )
}