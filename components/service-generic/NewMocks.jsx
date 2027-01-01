'use client';
import React from 'react';

/* Illustrations for the AI, office and 3D service pages. Sample content only. */
const box = { background: '#fff', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 20, width: '100%', minWidth: 280, maxWidth: 380, boxShadow: '0 30px 60px rgba(0,0,0,0.1)', overflow: 'hidden', fontSize: 14, color: '#141414' };
const Head = ({ children, accent }) => (
  <div style={{ background: accent, color: '#fff', fontWeight: 700, padding: '14px 18px', fontSize: 15 }}>{children}</div>
);

function Chat({ accent }) {
  const msgs = [
    ['in', 'Hi, is the hall free on 14 February?'],
    ['out', 'Hello! Yes, the evening slot is open. How many guests are you expecting?'],
    ['in', 'Around 200'],
    ['out', 'Thank you. May I have your name, so our manager can confirm the price?'],
  ];
  return (
    <div style={box} role="img" aria-label="Sample chat: the agent answers a booking question">
      <Head accent={accent}>Your business · Assistant</Head>
      <div style={{ padding: 16, background: '#f4f6f5', display: 'grid', gap: 10 }}>
        {msgs.map(([who, t]) => (
          <div key={t} style={{ justifySelf: who === 'in' ? 'start' : 'end', maxWidth: '82%', background: who === 'in' ? '#fff' : `${accent}1f`, padding: '10px 14px', borderRadius: 14, lineHeight: 1.45 }}>{t}</div>
        ))}
      </div>
    </div>
  );
}

function Handover({ accent }) {
  const rows = [['Name', 'Sample customer'], ['Needs', 'Hall for 200 guests'], ['Date', '14 February, evening'], ['Next step', 'Call to confirm the price']];
  return (
    <div style={box} role="img" aria-label="Sample enquiry passed to the owner">
      <Head accent={accent}>New enquiry for you</Head>
      <dl style={{ margin: 0, padding: '6px 18px 14px' }}>
        {rows.map(([k, v]) => (
          <div key={k} style={{ display: 'flex', gap: 14, padding: '12px 0', borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
            <dt style={{ color: '#666', width: 84, flexShrink: 0, fontWeight: 500 }}>{k}</dt><dd style={{ margin: 0, fontWeight: 600 }}>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Flow({ accent, steps }) {
  return (
    <div style={{ ...box, padding: 22 }} role="img" aria-label={steps.join(', then ')}>
      {steps.map((t, i) => (
        <React.Fragment key={t}>
          {i > 0 && <div aria-hidden="true" style={{ width: 2, height: 20, background: accent, margin: '0 auto' }} />}
          <div style={{ border: `2px solid ${i === 1 ? accent : 'rgba(0,0,0,0.1)'}`, background: i === 1 ? `${accent}14` : '#fff', borderRadius: 14, padding: '14px 16px', textAlign: 'center', fontWeight: 600 }}>{t}</div>
        </React.Fragment>
      ))}
    </div>
  );
}
const AiFlow = (p) => <Flow {...p} steps={['Your app, sheet or documents', 'AI reads and understands it', 'Answer, summary or action']} />;

function AskData({ accent }) {
  const bars = [['Mon', 45], ['Tue', 62], ['Wed', 54], ['Thu', 80], ['Fri', 96]];
  return (
    <div style={{ ...box, padding: 20 }} role="img" aria-label="Sample: ask a question and get a chart">
      <div style={{ background: '#f4f4f7', borderRadius: 12, padding: '12px 14px', fontWeight: 600 }}>Which day had the most orders?</div>
      <p style={{ margin: '14px 2px', lineHeight: 1.5 }}><b style={{ color: accent }}>Friday.</b> Orders rose through the week.</p>
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', height: 120 }}>
        {bars.map(([d, h]) => (
          <div key={d} style={{ flex: 1, textAlign: 'center', fontSize: 12, color: '#555' }}>
            <div style={{ height: h, background: d === 'Fri' ? accent : `${accent}44`, borderRadius: '6px 6px 0 0', marginBottom: 6 }} />{d}
          </div>
        ))}
      </div>
    </div>
  );
}

function Office({ accent }) {
  const team = [['Design team', 'Present', '#0f7a4d'], ['Accounts', 'Present', '#0f7a4d'], ['Sales', 'On site', '#a15c00'], ['Support', 'On leave', '#b3261e']];
  return (
    <div style={box} role="img" aria-label="Sample office screen with attendance">
      <Head accent={accent}>Today in the office</Head>
      <div style={{ padding: '4px 18px 14px' }}>
        {team.map(([n, s, c]) => (
          <div key={n} style={{ display: 'flex', justifyContent: 'space-between', padding: '13px 0', borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
            <span style={{ fontWeight: 600 }}>{n}</span><span style={{ color: c, fontWeight: 700 }}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Tasks({ accent }) {
  const items = [['Send quotation to client', true], ['Collect signed agreement', true], ['Prepare salary sheet', false], ['Order stationery', false]];
  return (
    <div style={box} role="img" aria-label="Sample task list">
      <Head accent={accent}>Tasks this week</Head>
      <div style={{ padding: '4px 18px 14px' }}>
        {items.map(([t, done]) => (
          <div key={t} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '13px 0', borderBottom: '1px solid rgba(0,0,0,0.07)' }}>
            <span aria-hidden="true" style={{ width: 22, height: 22, borderRadius: 7, border: `2px solid ${accent}`, background: done ? accent : '#fff', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 13, flexShrink: 0 }}>{done ? '✓' : ''}</span>
            <span style={{ color: done ? '#666' : '#141414', textDecoration: done ? 'line-through' : 'none' }}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* A vase that builds up layer by layer under the nozzle. */
function Printer({ accent }) {
  const layers = Array.from({ length: 24 }, (_, i) => 46 + 24 * Math.sin(i / 4.6 + 0.5));
  return (
    <div style={{ ...box, padding: 20 }} role="img" aria-label="A 3D printer building a vase layer by layer">
      <svg viewBox="0 0 320 300" width="100%" aria-hidden="true">
        <rect x="26" y="14" width="268" height="262" rx="14" fill="none" stroke="#d6d6dc" strokeWidth="8" />
        <rect x="60" y="250" width="200" height="12" rx="6" fill="#3a3a46" />
        {layers.map((w, i) => (
          <ellipse key={i} className="pr-layer" style={{ animationDelay: `${i * 0.2}s` }} cx="160" cy={246 - i * 7} rx={w} ry="9" fill={accent} stroke="#fff" strokeOpacity=".5" />
        ))}
        <g className="pr-head">
          <rect x="30" y="52" width="260" height="6" fill="#b9b9c4" />
          <g className="pr-nozzle"><rect x="142" y="36" width="36" height="30" rx="6" fill="#3a3a46" /><path d="M150 66h20l-7 12h-6z" fill="#77778a" /></g>
        </g>
      </svg>
      <style>{`
        .pr-layer { animation: prLayer 8s linear infinite both; }
        @keyframes prLayer { 0% { opacity: 0; } 2%, 88% { opacity: 1; } 96%, 100% { opacity: 0; } }
        .pr-nozzle { animation: prNozzle .8s ease-in-out infinite alternate; }
        @keyframes prNozzle { from { transform: translateX(-36px); } to { transform: translateX(36px); } }
        .pr-head { animation: prHead 8s linear infinite; }
        @keyframes prHead { 0% { transform: translateY(164px); } 60%, 100% { transform: translateY(2px); } }
        @media (prefers-reduced-motion: reduce) { .pr-layer, .pr-nozzle, .pr-head { animation: none; } }
      `}</style>
    </div>
  );
}

/* Wireframe and solid view of the same shape. */
function Model({ accent }) {
  const Gem = ({ x, solid }) => (
    <g transform={`translate(${x} 30)`} stroke={solid ? '#fff' : accent} strokeWidth={solid ? 1 : 2} strokeLinejoin="round">
      <path d="M60 0 120 35 60 70 0 35z" fill={solid ? `${accent}aa` : 'none'} />
      <path d="M0 35 60 70v75L0 110z" fill={solid ? accent : 'none'} />
      <path d="M120 35 60 70v75l60-35z" fill={solid ? `${accent}dd` : 'none'} />
      {!solid && <path d="M30 52v75M90 52v75M0 72l60 36 60-36M30 17l60 35M90 17 30 52" strokeWidth="1" fill="none" />}
    </g>
  );
  return (
    <div style={{ ...box, padding: 20 }} role="img" aria-label="The same object as a wireframe and as a finished 3D model">
      <svg viewBox="0 0 320 210" width="100%" aria-hidden="true">
        <Gem x={20} /><Gem x={180} solid />
        <text x="80" y="202" textAnchor="middle" fontSize="14" fill="#555">Design</text>
        <text x="240" y="202" textAnchor="middle" fontSize="14" fill="#555">Finished model</text>
      </svg>
    </div>
  );
}
const AgentFlow = (p) => <Flow {...p} steps={['Customer sends a question', 'Agent checks your answers', 'Customer gets a reply at once']} />;
const OfficeFlow = (p) => <Flow {...p} steps={['Registers, Excel and WhatsApp groups', 'One office system', 'A clear picture for the owner']} />;
const IdeaFlow = (p) => <Flow {...p} steps={['Your photo, sketch or size', 'We make the 3D model', 'You approve, then we print']} />;

export const NEW_MOCKS = { chat: Chat, handover: Handover, aiflow: AiFlow, askdata: AskData, office: Office, tasks: Tasks, printer: Printer, model: Model, ideaflow: IdeaFlow, agentflow: AgentFlow, officeflow: OfficeFlow };
