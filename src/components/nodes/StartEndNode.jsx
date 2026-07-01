import { Handle, Position } from 'reactflow'

export default function StartEndNode({ id, data }) {
  const isStart = data.nodeType === 'Start'
  const headerColor = isStart ? '#6b7fc4' : '#6b7fc4'

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #a0a8c0',
      borderRadius: '3px',
      width: '220px',
      boxShadow: '1px 1px 3px rgba(0,0,0,0.15)',
      fontFamily: 'Arial, sans-serif'
    }}>
      {!isStart && (
        <Handle type="target" position={Position.Top} style={{ background: headerColor }} />
      )}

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
  {data.name}
</div>
<div style={{
  padding: '6px 10px',
  fontSize: '11px',
  color: '#888',
  fontStyle: 'italic'
}}>
  {data.nodeType}
</div>
        <span style={{ cursor: 'pointer', opacity: 0.7 }}>✕</span>
      </div>

      <div style={{ padding: '6px 10px', fontSize: '11px', color: '#888', fontStyle: 'italic' }}>
        {isStart ? 'Workflow entry point' : 'Workflow end point'}
      </div>

      {isStart && (
        <Handle type="source" position={Position.Bottom} style={{ background: headerColor }} />
      )}
    </div>
  )
}