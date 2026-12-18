import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { hrApi } from "../../api/hrApi.js";
import { Heading } from '../../components/Heading.jsx';
export function Ask({
  action,
  busy
}) {
  const [q, setQ] = useState(''),
    [messages, setMessages] = useState([]);
  return <>
    <Heading title="Ask HR" subtitle="Get answers grounded in the sample company policies." />
    <div className="card chat">
      <div className="bubble assistant">Hi! Ask me a question about leave, working hours, compensation, grievances or career growth.</div>
      {messages.map((m, i) => <div key={i} className={'bubble ' + m.role}>
        {m.text}
        {m.source && <small>
          {m.source}
        </small>}
      </div>)}
      <div className="tags">
        {['How much annual leave do I get?', 'What are standard working hours?', 'How do I report a concern?'].map(x => <button key={x} className="secondary" onClick={() => setQ(x)}>
          {x}
        </button>)}
      </div>
      <form className="formrow" onSubmit={async e => {
        e.preventDefault();
        if (!q.trim()) return;
        const text = q;
        setQ('');
        setMessages(m => [...m, {
          role: 'user',
          text
        }]);
        const r = await action(() => hrApi.askPolicy({
          question: text
        }), null, false);
        if (r) setMessages(m => [...m, {
          role: 'assistant',
          text: r.answer,
          source: r.source
        }]);
      }}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Type your HR question…" />
        <button disabled={busy || !q.trim()}><Send size={18} /> Send</button>
      </form>
    </div>
  </>;
}
