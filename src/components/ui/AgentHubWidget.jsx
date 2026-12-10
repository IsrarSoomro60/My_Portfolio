import { useEffect } from 'react'

const WIDGET_SRC = 'https://agenthub-gszn.onrender.com/widget.js'
const AGENT_ID = 'agt_O0Jomxu8gmvfcnPl7QYaKQGx'

export default function AgentHubWidget() {
  useEffect(() => {
    if (document.querySelector(`script[data-agent="${AGENT_ID}"]`)) return

    const script = document.createElement('script')
    script.src = WIDGET_SRC
    script.dataset.agent = AGENT_ID
    script.async = true
    document.body.appendChild(script)
  }, [])

  return null
}
