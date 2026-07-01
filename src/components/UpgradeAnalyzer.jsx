import { useState } from 'react'
import axios from 'axios'

export default function UpgradeAnalyzer() {
  const [fromVersion, setFromVersion] = useState('Chicago')
  const [toVersion, setToVersion] = useState('Brisbane')
  const [releaseNotes, setReleaseNotes] = useState('')
  const [configText, setConfigText] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async () => {
    if (!releaseNotes) { alert('Please paste release notes first.'); return }
    if (!apiKey) { alert('Please enter your Anthropic API key.'); return }
    setLoading(true)
    try {
      const prompt = `You are a Saviynt upgrade expert. Analyze this upgrade from ${fromVersion} to ${toVersion}.

Release Notes:
${releaseNotes}

${configText ? `Current Environment Configuration:\n${configText}` : ''}

Give me a structured impact analysis in this exact format:

OVERALL RISK: [High/Medium/Low]

AFFECTED MODULES:
- [module name]: [one line impact]

DEPRECATED APIS:
- [api or feature]: [what to do instead]

BREAKING CHANGES:
- [change]: [impact and fix]

REQUIRED ACTIONS:
1. [action]
2. [action]

${configText ? 'SPECIFIC TO YOUR ENVIRONMENT:\n- [finding based on their config]' : ''}

Keep each point concise and actionable.`

      const response = await axios.post(
        'https://api.anthropic.com/v1/messages',
        {
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          messages: [{ role: 'user', content: prompt }]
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
      const text = response.data.content[0].text
      setResult(parseResult(text))
    } catch (e) {
      alert('Error calling AI. Check your API key.')
    }
    setLoading(false)
  }

  return (
    <div style={{ display: 'flex', height: '100%', background: '#f0f2f5' }}>
      <div style={{
        width: '380px', background: '#fff',
        borderRight: '0.5px solid #e2e8f0',
        padding: '20px', overflowY: 'auto', flexShrink: 0
      }}>
        <h2 style={{ fontSize: '16px', fontWeight: '500', color: '#1a4f8a', marginBottom: '4px' }}>
          Upgrade Impact Analyzer
        </h2>
        <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '20px' }}>
          Paste your release notes and optionally your config to get a personalized impact report
        </p>

        <Label>From version</Label>
        <input value={fromVersion} onChange={e => setFromVersion(e.target.value)}
          style={inputStyle} />

        <Label>To version</Label>
        <input value={toVersion} onChange={e => setToVersion(e.target.value)}
          style={inputStyle} />

        <Label>Anthropic API key</Label>
        <input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)}
          placeholder="sk-ant-..." style={inputStyle} />

        <Label>Release notes (paste text)</Label>
        <textarea value={releaseNotes} onChange={e => setReleaseNotes(e.target.value)}
          placeholder="Paste Chicago to Brisbane release notes here..."
          style={{ ...inputStyle, height: '160px', resize: 'vertical', fontFamily: 'inherit' }} />

        <Label>Your config files (optional — paste workflow XML, connector JSON etc.)</Label>
        <textarea value={configText} onChange={e => setConfigText(e.target.value)}
          placeholder="Paste your current environment configs here for personalized impact..."
          style={{ ...inputStyle, height: '120px', resize: 'vertical', fontFamily: 'inherit' }} />

        <button
          onClick={handleAnalyze}
          disabled={loading}
          style={{
            width: '100%', padding: '10px',
            background: loading ? '#94a3b8' : '#1a4f8a',
            color: '#fff', border: 'none',
            borderRadius: '6px', cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '13px', fontWeight: '500', marginTop: '4px'
          }}
        >
          {loading ? 'Analyzing...' : 'Analyze Impact'}
        </button>
      </div>

      <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
        {!result ? (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            height: '100%', flexDirection: 'column', gap: '12px'
          }}>
            <div style={{ fontSize: '32px' }}>⚡</div>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>
              Fill in the form and click Analyze Impact
            </p>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '500', color: '#1e293b' }}>
                {fromVersion} → {toVersion} Impact Report
              </h3>
              <span style={{
                fontSize: '12px', padding: '3px 10px', borderRadius: '4px', fontWeight: '500',
                background: result.risk === 'High' ? '#fcebeb' : result.risk === 'Medium' ? '#faeeda' : '#e8f5ee',
                color: result.risk === 'High' ? '#791f1f' : result.risk === 'Medium' ? '#633806' : '#0f6e56'
              }}>
                {result.risk} Risk
              </span>
            </div>

            {result.sections.map((section, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: '8px',
                border: '0.5px solid #e2e8f0',
                padding: '16px', marginBottom: '12px'
              }}>
                <div style={{
                  fontSize: '11px', fontWeight: '600', color: '#94a3b8',
                  textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px'
                }}>
                  {section.title}
                </div>
                {section.items.map((item, j) => (
                  <div key={j} style={{
                    fontSize: '13px', color: '#334155',
                    padding: '6px 0',
                    borderBottom: j < section.items.length - 1 ? '0.5px solid #f1f5f9' : 'none',
                    lineHeight: '1.5'
                  }}>
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function Label({ children }) {
  return (
    <div style={{
      fontSize: '11px', fontWeight: '500', color: '#64748b',
      textTransform: 'uppercase', letterSpacing: '0.05em',
      marginBottom: '4px', marginTop: '12px'
    }}>
      {children}
    </div>
  )
}

const inputStyle = {
  width: '100%', padding: '7px 10px',
  border: '0.5px solid #e2e8f0', borderRadius: '6px',
  fontSize: '12px', outline: 'none',
  background: '#f8fafc', color: '#1e293b'
}

function parseResult(text) {
  const riskMatch = text.match(/OVERALL RISK:\s*(High|Medium|Low)/i)
  const risk = riskMatch ? riskMatch[1] : 'Medium'

  const sectionTitles = [
    'AFFECTED MODULES',
    'DEPRECATED APIS',
    'BREAKING CHANGES',
    'REQUIRED ACTIONS',
    'SPECIFIC TO YOUR ENVIRONMENT'
  ]

  const sections = []
  sectionTitles.forEach((title) => {
    const regex = new RegExp(`${title}:\\s*\\n([\\s\\S]*?)(?=\\n[A-Z ]+:|$)`, 'i')
    const match = text.match(regex)
    if (match) {
      const items = match[1]
        .split('\n')
        .map(l => l.replace(/^[-•*\d.]\s*/, '').trim())
        .filter(l => l.length > 0)
      if (items.length > 0) {
        sections.push({ title, items })
      }
    }
  })

  return { risk, sections }
}