const NODE_TYPES = [
  { label: 'Start', color: '#2d9e6b' },
  { label: 'End', color: '#e24b4a' },
  { label: 'Task : Access Approval', color: '#2d7dd2' },
  { label: 'Task : Manager Approval', color: '#2d7dd2' },
  { label: 'Task : Custom Assignment', color: '#2d7dd2' },
  { label: 'Activity : Grant Access', color: '#1d9e75' },
  { label: 'Activity : Rejected Access', color: '#d85a30' },
  { label: 'Condition : If Else', color: '#ba7517', diamond: true },
  { label: 'Foreach', color: '#7f77dd' },
  { label: 'Join', color: '#ba7517' },
  { label: 'Escalation', color: '#d85a30' },
]

export default function Sidebar({ onAddNode }) {
  return (
    <div style={{
      width: '200px',
      background: '#fff',
      borderRight: '0.5px solid #e2e8f0',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      overflowY: 'auto'
    }}>
      <div style={{ padding: '12px', borderBottom: '0.5px solid #e2e8f0' }}>
        <div style={{
          fontSize: '10px', fontWeight: '600',
          color: '#94a3b8', textTransform: 'uppercase',
          letterSpacing: '0.06em', marginBottom: '10px'
        }}>
          Node Types
        </div>
        {NODE_TYPES.map((node) => (
          <div
            key={node.label}
            onClick={() => onAddNode(node.label)}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '6px 8px', borderRadius: '6px',
              marginBottom: '4px', cursor: 'pointer',
              border: '0.5px solid #e2e8f0',
              background: '#f8fafc', fontSize: '11px',
              color: '#334155',
              transition: 'all 0.15s'
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#f0f2f5'}
            onMouseLeave={e => e.currentTarget.style.background = '#f8fafc'}
          >
            <div style={{
              width: '8px', height: '8px',
              borderRadius: node.diamond ? '2px' : '50%',
              background: node.color,
              transform: node.diamond ? 'rotate(45deg)' : 'none',
              flexShrink: 0
            }} />
            {node.label}
          </div>
        ))}
      </div>
      <div style={{ padding: '12px' }}>
        <div style={{
          fontSize: '10px', fontWeight: '600',
          color: '#94a3b8', textTransform: 'uppercase',
          letterSpacing: '0.06em', marginBottom: '6px'
        }}>
          Tip
        </div>
        <p style={{ fontSize: '11px', color: '#94a3b8', lineHeight: '1.5' }}>
          Click any node type to add it to the canvas. Drag nodes to reposition. Connect nodes by dragging from the edge handles.
        </p>
      </div>
    </div>
  )
}