import { useState } from 'react'
import WorkflowStudio from './components/WorkflowStudio'
import UpgradeAnalyzer from './components/UpgradeAnalyzer'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('workflow')

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        background: '#1a4f8a',
        padding: '0 20px',
        height: '48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ color: '#fff', fontSize: '16px', fontWeight: '600' }}>
            Savi<span style={{ color: '#7eb8f7' }}>Flow</span>
          </div>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button
              onClick={() => setActiveTab('workflow')}
              style={{
                background: activeTab === 'workflow' ? 'rgba(255,255,255,0.15)' : 'transparent',
                border: '0.5px solid',
                borderColor: activeTab === 'workflow' ? 'rgba(255,255,255,0.3)' : 'transparent',
                color: '#fff',
                padding: '5px 14px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '13px'
              }}
            >
              Workflow Studio
            </button>
            <button
              onClick={() => setActiveTab('upgrade')}
              style={{
                background: activeTab === 'upgrade' ? 'rgba(255,255,255,0.15)' : 'transparent',
                border: '0.5px solid',
                borderColor: activeTab === 'upgrade' ? 'rgba(255,255,255,0.3)' : 'transparent',
                color: '#fff',
                padding: '5px 14px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '13px'
              }}
            >
              Upgrade Analyzer
            </button>
          </div>
        </div>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>
          Saviynt Workflow Intelligence
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'hidden' }}>
        {activeTab === 'workflow' ? <WorkflowStudio /> : <UpgradeAnalyzer />}
      </div>
    </div>
  )
}

export default App