import { Handle, Position } from 'reactflow'

const inputStyle = {
  flex: 1, padding: '2px 5px', border: '1px solid #a0a8c0',
  borderRadius: '2px', fontSize: '11px', fontFamily: 'inherit',
  background: '#fff', color: '#000'
}
const textareaStyle = {
  ...inputStyle, resize: 'vertical', minHeight: '60px'
}

export default function ConditionNode({ id, data }) {
    console.log(data)
  const update = (field, value) => data.onUpdate && data.onUpdate({ [field]: value })

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #a0a8c0',
      borderRadius: '3px',
      width: '300px',
      boxShadow: '1px 1px 3px rgba(0,0,0,0.15)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <Handle type="target" position={Position.Top} style={{ background: '#c4a020' }} />

      <div style={{
        background: '#c4a020',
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
          CONDITION : If Else
        </div>
        <span style={{ cursor: 'pointer', opacity: 0.7 }}>✕</span>
      </div>

      <div style={{ padding: '8px 10px' }}>
        <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#5a6abf', marginBottom: '6px' }}>Detail</div>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px', fontSize: '11px' }}>
          <span style={{ color: '#555', minWidth: '80px', textAlign: 'right', marginRight: '6px', flexShrink: 0 }}>Name</span>
          <input style={inputStyle} value={data.name || ''} onChange={e => update('name', e.target.value)} />
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '5px', fontSize: '11px' }}>
          <span style={{ color: '#555', minWidth: '80px', textAlign: 'right', marginRight: '6px', flexShrink: 0, paddingTop: '3px' }}>condition</span>
          <textarea style={textareaStyle} value={data.condition || ''} onChange={e => update('condition', e.target.value)} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px', fontSize: '11px' }}>
          <span style={{ color: '#555', minWidth: '80px', textAlign: 'right', marginRight: '6px', flexShrink: 0 }}>Expression</span>
          <input style={inputStyle} value={data.expression || ''} onChange={e => update('expression', e.target.value)} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px', fontSize: '11px' }}>
          <span style={{ color: '#555', minWidth: '80px', textAlign: 'right', marginRight: '6px', flexShrink: 0 }}>Language</span>
          <input style={inputStyle} value={data.language || ''} onChange={e => update('language', e.target.value)} />
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} id="true" style={{ background: '#2d9e6b', left: '35%' }} />
      <Handle type="source" position={Position.Bottom} id="false" style={{ background: '#e24b4a', left: '65%' }} />
    </div>
  )
}