import React, { useState, useRef, useEffect } from 'react'
import Button from '../components/Button'

interface Message {
  id: string
  sender: 'user' | 'ai'
  text: string
  timestamp: Date
}

// 100 Q&A knowledge base — keyword → answer
const responseMap: [string[], string][] = [
  // General / Concept
  [['what is climate autopilot', 'climate autopilot'], "Climate Autopilot is an AI-powered platform that optimizes energy, water, and waste systems to reduce cost and environmental impact."],
  [['what problem', 'problem does it solve'], "It solves inefficient resource usage and the lack of real-time sustainability insights across facilities."],
  [['target users', 'who are the users', 'who uses'], "Target users include industries, smart cities, campuses, and commercial buildings."],
  [['unique', 'what makes it', 'usp', 'differenti'], "Its uniqueness lies in the integration of Digital Twin simulation with AI-driven recommendations — no other platform combines both seamlessly."],
  [['real product', 'prototype', 'is this real'], "It is a prototype with scalable real-world potential, designed to be production-ready."],
  [['why sustainability', 'sustainability important'], "Sustainability reduces operational costs and environmental footprint — it's both a business and ethical imperative."],
  [['industries', 'which industry', 'sectors'], "It can be used in manufacturing, real estate, healthcare, education, and logistics."],
  [['scalable', 'can it scale', 'scale'], "Yes, it can scale across multiple facilities, campuses, and cities with cloud-based architecture."],
  [['technologies', 'tech stack', 'what tech'], "It uses AI/ML, cloud computing, IoT integrations, React for the frontend, and real-time data pipelines."],
  [['main goal', 'goal', 'objective'], "The main goal is to automate sustainability decisions and reduce resource waste through AI."],
  [['user-friendly', 'easy to use', 'usability'], "Yes, it is designed with simple controls, visual dashboards, and intuitive navigation."],
  [['training', 'require training', 'onboarding'], "Minimal training is required — the interface is self-explanatory with guided tooltips."],
  [['web-based', 'browser', 'web app'], "Yes, it is fully web-based and accessible via any modern browser."],
  [['what data', 'kind of data', 'data does it use'], "It uses energy consumption, water usage, waste metrics, CO₂ levels, and environmental sensor data."],
  [['beginners', 'non-technical', 'easy for'], "Yes, beginners can use it — the interface is intuitive with no technical expertise required."],

  // Digital Twin
  [['digital twin', 'what is digital twin'], "A Digital Twin is a virtual model of a real-world system that mirrors its behavior for simulation and prediction."],
  [['why digital twin', 'why use digital twin'], "It allows you to simulate and predict system performance before making real-world changes, reducing risk."],
  [['how accurate', 'accuracy', 'simulation accuracy'], "Accuracy depends on input data quality — with real IoT data, simulations can be highly precise."],
  [['sliders', 'what do sliders', 'slider represent'], "Sliders represent optimization levels for energy and water systems, from 0% (no optimization) to 100% (maximum)."],
  [['customize simulation', 'custom simulation'], "Yes, you can customize simulations by adjusting sliders and selecting quick scenario presets."],
  [['real-time', 'predictive', 'real time or predictive'], "Both — it supports real-time monitoring when connected to IoT and predictive simulation via the Digital Twin."],
  [['outputs', 'simulation output', 'what does it generate'], "It generates projected energy savings (kWh), water savings (liters), and CO₂ reduction (kg)."],
  [['worst case', 'worst-case scenario'], "Yes, you can simulate worst-case scenarios by setting sliders to maximum stress levels."],
  [['compare scenarios', 'multiple scenarios'], "Comparing multiple scenarios side-by-side is a planned future feature."],
  [['historical data', 'uses history'], "Yes, historical data is used to train AI models and improve simulation accuracy."],
  [['how often update', 'update frequency'], "Updates can be real-time (with IoT) or periodic depending on the integration setup."],
  [['automatic simulation', 'is simulation automatic'], "Yes, the AI can trigger simulations automatically based on threshold alerts."],
  [['reset values', 'can i reset'], "Yes, you can reset slider values or use quick scenario presets to restore defaults."],
  [['store results', 'save simulation'], "Yes, simulation results can be exported and stored via the Download/Export feature."],
  [['customizable per industry', 'industry specific'], "Yes, parameters and thresholds can be customized per industry vertical."],

  // Energy & Water
  [['energy saved calculated', 'how is energy saved'], "Energy savings are calculated through AI models analyzing consumption patterns against baseline usage."],
  [['affects energy', 'energy optimization factors'], "HVAC systems, lighting schedules, and equipment usage are the primary factors affecting energy optimization."],
  [['water optimization', 'what is water optimization'], "Water optimization means reducing unnecessary consumption through smart irrigation, leak detection, and usage scheduling."],
  [['detect leaks', 'leak detection'], "Yes, with IoT sensor integration, the system can detect micro-leaks and alert maintenance teams automatically."],
  [['electricity bills', 'reduce bills', 'cost savings'], "Yes, optimizing energy usage directly reduces electricity bills — typically 15–25% savings."],
  [['units', 'what units'], "Energy is measured in kWh, water in liters, CO₂ in kg, and waste in kg."],
  [['daily usage', 'track daily'], "Yes, daily usage is tracked and visualized in the Energy and Water pages with weekly graphs."],
  [['set limits', 'usage limits', 'thresholds'], "Yes, you can set consumption limits and receive alerts when thresholds are exceeded."],
  [['suggest improvements', 'recommendations'], "Yes, the AI Decision Engine continuously suggests improvements based on real-time data analysis."],
  [['automation', 'is automation possible'], "Yes, automation is possible — the AI can automatically apply optimizations when enabled."],
  [['solar', 'solar system', 'solar panels'], "Yes, it integrates with solar systems. Current output: 4.2 kW with 78% battery storage capacity."],
  [['peak load', 'peak demand', 'load management'], "Yes, it handles peak load management by redistributing energy across zones during high-demand periods."],
  [['water recycling', 'recycling water'], "Water recycling can be integrated as an additional module with smart plumbing sensors."],
  [['predict shortages', 'shortage prediction'], "Yes, AI models can predict water and energy shortages based on usage trends and weather data."],
  [['smart meters', 'meter integration'], "Yes, it supports smart meter integration for real-time consumption data ingestion."],

  // Waste Management
  [['waste composition', 'what is waste composition'], "Waste composition is the breakdown of waste types: organic (38%), paper (22%), plastic (18%), metal (10%), glass (7%), other (5%)."],
  [['waste tracking important', 'why track waste'], "Waste tracking is important for sustainability compliance, cost reduction, and identifying recycling opportunities."],
  [['types of waste', 'waste types tracked'], "Tracked waste types include organic, plastic, paper, metal, glass, and general waste."],
  [['recycling methods', 'suggest recycling'], "Yes, the system suggests recycling methods like organic bin expansion, compostable packaging, and e-waste drives."],
  [['applied mean', 'what does applied mean'], "Applied means the recommendation has been implemented and is actively being executed."],
  [['reduce landfill', 'landfill waste'], "Yes, by improving recycling rates and waste segregation, landfill waste is significantly reduced."],
  [['segregation automated', 'automated segregation'], "With smart bin sensors and IoT integration, waste segregation can be automated."],
  [['waste trends', 'track trends'], "Yes, weekly and monthly waste generation trends are visualized in the Waste Management page."],
  [['compliance', 'regulatory compliance'], "Yes, the system supports sustainability compliance reporting for ESG and environmental regulations."],
  [['generate reports', 'waste reports'], "Yes, detailed waste reports can be generated and downloaded in text/CSV format."],
  [['custom waste types', 'add waste types'], "Yes, custom waste categories can be added to match specific facility requirements."],
  [['show impact', 'waste impact'], "Yes, the Impact page shows real-world equivalencies like trees planted and cars removed from roads."],
  [['reduce costs', 'cost reduction'], "Yes, optimizing waste management reduces disposal costs and can generate revenue from recyclables."],
  [['suitable for cities', 'city scale'], "Yes, the platform is designed to scale to city-level waste management systems."],
  [['recycling companies', 'support recycling'], "Yes, it can integrate with recycling companies for automated pickup scheduling and tracking."],

  // AI Decision Engine
  [['ai decision engine', 'what is ai decision'], "The AI Decision Engine is a system that analyzes real-time data and suggests optimizations across energy, water, and waste systems."],
  [['how does ai work', 'how does it work'], "It analyzes consumption patterns, detects anomalies, and generates ranked recommendations based on impact level."],
  [['suggestions automatic', 'are suggestions automatic'], "Yes, suggestions are generated automatically and continuously updated as new data arrives."],
  [['override suggestions', 'can i override'], "Yes, all AI suggestions can be reviewed and overridden by the user before being applied."],
  [['impact level', 'what is impact level'], "Impact level (High/Medium/Low) indicates the effectiveness and urgency of a recommendation."],
  [['learn over time', 'does ai learn'], "Yes, the AI improves over time through machine learning as more operational data is collected."],
  [['automate actions', 'can it automate'], "Yes, with autopilot mode enabled, the AI can automatically apply approved recommendations."],
  [['explainable ai', 'is ai explainable'], "Yes, each recommendation includes a description explaining why it was suggested and its expected impact."],
  [['detect anomalies', 'anomaly detection'], "Yes, the AI monitors for anomalies like unusual spikes in energy or water usage and alerts users."],
  [['customizable ai', 'is it customizable'], "Yes, AI thresholds, priorities, and recommendation categories can be customized per facility."],
  [['reduce manual work', 'manual work'], "Yes, the AI automates routine monitoring and decision-making, significantly reducing manual effort."],
  [['integrate with systems', 'system integration'], "Yes, it integrates with BMS, SCADA, ERP, and other enterprise systems via APIs."],
  [['is it safe', 'safety', 'safe to use'], "Yes, all AI actions are logged, auditable, and can be paused or reversed at any time."],
  [['improve efficiency', 'efficiency'], "Yes, facilities typically see 15–30% efficiency improvements within the first 3 months of deployment."],

  // Data & Reporting
  [['download reports', 'can i download'], "Yes, reports can be downloaded directly from the top navbar or individual pages using the Download/Export buttons."],
  [['formats available', 'report formats'], "Reports are available in TXT and CSV formats. PDF export is on the roadmap."],
  [['data included', 'what data in report'], "Reports include energy usage, water consumption, CO₂ savings, recycling rates, and AI recommendations."],
  [['share reports', 'can i share'], "Yes, downloaded reports can be shared via email or uploaded to collaboration platforms."],
  [['dashboards', 'support dashboards'], "Yes, the Command Center dashboard provides a real-time overview of all sustainability metrics."],
  [['is data real-time', 'real time data'], "Yes, data is real-time when connected to IoT sensors. Mock data is used in demo mode."],
  [['visualize trends', 'trend visualization'], "Yes, the Analytics page shows 6-month trends for energy, water, and CO₂ with interactive bar charts."],
  [['data secure', 'is data secure', 'security'], "Yes, data is encrypted in transit and at rest, with role-based access control."],
  [['filter data', 'can i filter'], "Yes, data can be filtered by date range, zone, and resource type across all pages."],
  [['analytics', 'support analytics'], "Yes, the Analytics page provides performance vs. target tracking, AI insights, and trend analysis."],

  // Business / Jury
  [['business model', 'how do you make money'], "The business model is SaaS subscription — tiered pricing based on facility size and feature access."],
  [['competitors', 'who are competitors'], "Competitors include energy management platforms like Schneider EcoStruxure, Siemens Desigo, and IBM Maximo."],
  [['roi', 'return on investment'], "ROI comes from reduced operational costs — typically 20–35% savings on energy and water bills within 12 months."],
  [['profitable', 'is it profitable'], "Yes, with scaling across multiple facilities, the SaaS model becomes highly profitable."],
  [['market size', 'how big is market'], "The global ESG and energy management market is valued at over $50 billion and growing at 12% annually."],
  [['acquire users', 'user acquisition', 'go to market'], "User acquisition strategy focuses on B2B partnerships with facility managers, smart city programs, and sustainability consultants."],
  [['future features', 'roadmap', 'what is next'], "Future features include full automation, predictive analytics, mobile app, multi-language support, and carbon credit tracking."],
  [['risks', 'what are risks'], "Key risks include data dependency, IoT integration complexity, and regulatory changes in sustainability standards."],
  [['deployment time', 'how fast to deploy'], "Cloud-based deployment can be completed in days. Full IoT integration typically takes 2–4 weeks."],
  [['legacy systems', 'integrate with legacy'], "Yes, it supports legacy system integration via REST APIs and standard industrial protocols like Modbus and BACnet."],
  [['vision', 'what is your vision'], "Our vision is fully autonomous sustainability systems that require zero manual intervention to operate optimally."],
  [['why invest', 'should we invest'], "High environmental impact, scalable SaaS model, growing ESG market, and proven cost savings make it a strong investment."],
  [['problem at scale', 'global problem', 'solving at scale'], "We are solving global resource inefficiency — buildings and industries waste 30–40% of energy and water, contributing significantly to climate change."],

  // Live system queries
  [['energy usage', 'energy today', 'current energy'], "Current energy usage: 4,820 kWh — 23% below the 6,000 kWh baseline. AI is actively redistributing load across 6 zones."],
  [['water leaks', 'any leaks', 'leak detected'], "Leak sensor data shows Zone B pipe 3 has a micro-leak. Estimated loss: 800 L/day. Repair order has been dispatched."],
  [['co2', 'carbon', 'co2 savings'], "CO₂ reduction this month: 1,240 kg — equivalent to planting 59 trees. On track to meet the 15,000 kg annual target."],
  [['recycling', 'recycling stats', 'waste stats'], "Recycling rate is at 67%, up from 52% last quarter. Organic bin expansion is scheduled for next week."],
  [['temperature', 'hvac', 'heating'], "HVAC autopilot is maintaining 22°C across all zones. Heating load reduced by 18% this week."],
  [['optimize', 'run optimization'], "Running optimization across all systems — energy load redistributed, irrigation rescheduled, HVAC adjusted. Estimated savings: 18%."],
  [['leaderboard', 'top performers', 'behavioral'], "Current leaderboard leader: Dr. Sarah Chen (Engineering) with 2,840 points. 342 active participants in sustainability challenges."],
  [['hello', 'hi', 'hey'], "Hello! I'm Climate Autopilot AI — your intelligent sustainability assistant. Ask me anything about energy, water, waste, CO₂, Digital Twin, AI decisions, or business questions."],
  [['help', 'what can you do', 'capabilities'], "I can answer questions about: Energy & Water optimization, Waste Management, Digital Twin simulation, AI Decision Engine, Data & Reporting, and Business/Investment topics. Try asking any of the 100 questions I know!"],
]

function generateResponse(msg: string): string {
  const lower = msg.toLowerCase()
  for (const [keywords, response] of responseMap) {
    if (keywords.some(k => lower.includes(k))) return response
  }
  return "I'm analyzing your query. I have knowledge across 100 topics including energy, water, waste, Digital Twin, AI decisions, and business strategy. Try asking: 'What is Climate Autopilot?', 'How does the AI work?', 'What is the business model?', or 'What is a Digital Twin?'"
}

const quickPrompts = [
  'What is Climate Autopilot?',
  'How does the AI work?',
  'What is a Digital Twin?',
  'Energy usage today',
  'What is the business model?',
  'Why should we invest?',
  'Any water leaks?',
  'What are future features?',
]

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      sender: 'ai',
      text: 'Hello! I\'m Climate Autopilot AI — your intelligent sustainability assistant. I can answer 100+ questions across energy, water, waste, Digital Twin simulation, AI decisions, data reporting, and business strategy. What would you like to know?',
      timestamp: new Date(),
    }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMessage = (text?: string) => {
    const msg = (text ?? input).trim()
    if (!msg) return

    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: msg, timestamp: new Date() }
    setMessages((prev: Message[]) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: generateResponse(msg),
        timestamp: new Date(),
      }
      setMessages((prev: Message[]) => [...prev, aiMsg])
      setTyping(false)
    }, 800 + Math.random() * 600)
  }

  const handleClear = () => {
    setMessages([{
      id: 'reset',
      sender: 'ai',
      text: 'Conversation cleared. How can I help you with campus sustainability today?',
      timestamp: new Date(),
    }])
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 108px)', gap: 0 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '0 0 16px 0' }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #00ffcc, #00c3ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🤖</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#f0f0f0' }}>Climate Autopilot AI</div>
          <div style={{ fontSize: 11, color: '#00ffcc', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span className="status-dot active" style={{ width: 6, height: 6 }} />
            Online · Monitoring all systems
          </div>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <Button label="Clear Chat" onClick={handleClear} variant="ghost" />
        </div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: '16px',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '12px 12px 0 0',
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start', gap: 8 }}>
            {msg.sender === 'ai' && (
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #00ffcc, #00c3ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, flexShrink: 0, marginTop: 2 }}>🤖</div>
            )}
            <div style={{
              maxWidth: '72%', padding: '10px 14px', borderRadius: msg.sender === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
              background: msg.sender === 'user' ? 'rgba(0,255,204,0.12)' : 'rgba(255,255,255,0.06)',
              border: `1px solid ${msg.sender === 'user' ? 'rgba(0,255,204,0.25)' : 'rgba(255,255,255,0.08)'}`,
              fontSize: 13, color: '#d0d0d0', lineHeight: 1.5,
            }}>
              {msg.text}
              <div style={{ fontSize: 10, color: '#555566', marginTop: 4 }}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}

        {typing && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #00ffcc, #00c3ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>🤖</div>
            <div style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px 12px 12px 2px', display: 'flex', gap: 4, alignItems: 'center' }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#00ffcc', animation: `pulse-neon 1.2s ${i * 0.2}s infinite` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      <div style={{ padding: '10px 0', display: 'flex', gap: 6, flexWrap: 'wrap', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        {quickPrompts.map(p => (
          <button
            key={p}
            onClick={() => sendMessage(p)}
            style={{
              padding: '5px 10px', background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20,
              color: '#8a8a9a', fontSize: 11, cursor: 'pointer', transition: 'all 0.15s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#00ffcc'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(0,255,204,0.3)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#8a8a9a'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.08)' }}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ display: 'flex', gap: 10, padding: '12px 0 0 0' }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
          placeholder="Ask about energy, water, waste, CO₂..."
          style={{
            flex: 1, padding: '11px 16px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 10, color: '#f0f0f0', fontSize: 13, outline: 'none',
          }}
          onFocus={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(0,255,204,0.4)'}
          onBlur={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(255,255,255,0.1)'}
        />
        <button
          onClick={() => sendMessage()}
          disabled={!input.trim() || typing}
          style={{
            padding: '11px 20px', borderRadius: 10,
            background: input.trim() ? 'linear-gradient(135deg, rgba(0,255,204,0.2), rgba(0,195,255,0.2))' : 'rgba(255,255,255,0.04)',
            border: `1px solid ${input.trim() ? 'rgba(0,255,204,0.4)' : 'rgba(255,255,255,0.08)'}`,
            color: input.trim() ? '#00ffcc' : '#555566',
            fontSize: 16, cursor: input.trim() ? 'pointer' : 'not-allowed',
            transition: 'all 0.2s',
          }}
        >
          ➤
        </button>
      </div>
    </div>
  )
}
